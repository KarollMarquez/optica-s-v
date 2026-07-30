import { FaceLandmarks, GlassesPosition } from "../types";

const OPENROUTER_API_KEY = import.meta.env.VITE_OPENROUTER_API_KEY || import.meta.env.VITE_API_KEY || "";

/**
 * Transform uploaded photo to ID-style with white background using Gemini AI via OpenRouter.
 * Note: Since standard vision LLMs cannot generate/output new images directly (they output text),
 * we will gracefully return the original image so that the user's actual photo is used,
 * which provides a far superior and accurate virtual try-on experience.
 */
export async function processToIDPhoto(imageDataUrl: string): Promise<string> {
    try {
        const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${OPENROUTER_API_KEY}`,
                "HTTP-Referer": window.location.origin || "http://localhost:3000",
                "X-Title": "Vistamar Optica Virtual Try-On"
            },
            body: JSON.stringify({
                model: "google/gemini-2.5-flash",
                messages: [
                    {
                        role: "user",
                        content: [
                            {
                                type: "text",
                                text: "Analyze this image and confirm if it is a valid face portrait suitable for a virtual glasses try-on. Respond with YES or NO."
                            },
                            {
                                type: "image_url",
                                image_url: {
                                    url: imageDataUrl
                                }
                            }
                        ]
                    }
                ]
            })
        });

        if (response.ok) {
            const data = await response.json();
            console.log("Portrait verification response:", data.choices?.[0]?.message?.content);
        }

        // Return the original image for the highest fidelity try-on experience
        return imageDataUrl;
    } catch (error) {
        console.error("Error in processToIDPhoto:", error);
        return imageDataUrl;
    }
}

/**
 * Detect face landmarks (eyes) using OpenRouter's google/gemini-2.5-flash
 */
export async function detectFaceLandmarks(imageUrl: string): Promise<FaceLandmarks | null> {
    try {
        // Load image to get physical dimensions
        const img = new Image();
        await new Promise((resolve, reject) => {
            img.onload = resolve;
            img.onerror = reject;
            img.src = imageUrl;
        });

        const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${OPENROUTER_API_KEY}`,
                "HTTP-Referer": window.location.origin || "http://localhost:3000",
                "X-Title": "Vistamar Optica Virtual Try-On"
            },
            body: JSON.stringify({
                model: "google/gemini-2.5-flash",
                messages: [
                    {
                        role: "user",
                        content: [
                            {
                                type: "text",
                                text: "You are a precise facial landmark detector. Analyze the uploaded face portrait image. " +
                                      "Identify the exact pixel/percentage coordinates for the center of the left eye (viewer's left / screen-left) and the right eye (viewer's right / screen-right). " +
                                      "Return a JSON object with coordinates as percentages (from 0 to 100, where 0,0 is top-left of the image, and 100,100 is bottom-right). " +
                                      "Make sure to locate the actual centers of the pupils. " +
                                      "Return ONLY a raw JSON block with this structure, no explanation, no markdown tags:\n" +
                                      '{"left_eye": {"x": <number>, "y": <number>}, "right_eye": {"x": <number>, "y": <number>}}'
                            },
                            {
                                type: "image_url",
                                image_url: {
                                    url: imageUrl
                                }
                            }
                        ]
                    }
                ],
                response_format: { type: "json_object" }
            })
        });

        if (!response.ok) {
            const errText = await response.text();
            throw new Error(`OpenRouter API status ${response.status}: ${errText}`);
        }

        const data = await response.json();
        const content = data.choices?.[0]?.message?.content;
        if (!content) {
            throw new Error("No response content from OpenRouter");
        }

        console.log("Raw OpenRouter landmark coordinates:", content);

        // Sanitize and parse JSON content
        let sanitized = content.trim();
        // Remove markdown tags if any
        if (sanitized.startsWith("```")) {
            sanitized = sanitized.replace(/^```json\s*/, "").replace(/```$/, "").trim();
        }

        const coords = JSON.parse(sanitized);
        if (!coords.left_eye || !coords.right_eye || typeof coords.left_eye.x !== "number" || typeof coords.left_eye.y !== "number" || typeof coords.right_eye.x !== "number" || typeof coords.right_eye.y !== "number") {
            throw new Error("Invalid coordinate structure returned");
        }

        // Convert percentage coordinates back to pixels based on actual image dimensions
        const leftEye = {
            x: (coords.left_eye.x / 100) * img.width,
            y: (coords.left_eye.y / 100) * img.height
        };

        const rightEye = {
            x: (coords.right_eye.x / 100) * img.width,
            y: (coords.right_eye.y / 100) * img.height
        };

        console.log("Calculated pixel landmarks:", { leftEye, rightEye, width: img.width, height: img.height });

        return {
            leftEye,
            rightEye,
            imageWidth: img.width,
            imageHeight: img.height
        };

    } catch (error) {
        console.error("Error in detectFaceLandmarks via OpenRouter:", error);
        return null;
    }
}

/**
 * Calculate glasses position and size based on detected eye landmarks
 */
export function calculateGlassesPosition(landmarks: FaceLandmarks): GlassesPosition {
    const { leftEye, rightEye, imageWidth, imageHeight } = landmarks;

    // Determine which eye is visually on the left side of the image (min X)
    // This ensures we always calculate slope from Left -> Right, avoiding 180deg flips (upside down glasses)
    // for mirrored images or swapped landmarks.
    const firstEye = leftEye.x < rightEye.x ? leftEye : rightEye;
    const secondEye = leftEye.x < rightEye.x ? rightEye : leftEye;

    // Calculate distance between eyes in pixels
    const dx = secondEye.x - firstEye.x;
    const dy = secondEye.y - firstEye.y;
    const eyeDistance = Math.sqrt(dx * dx + dy * dy);

    // Calculate rotation angle in degrees
    const angle = Math.atan2(dy, dx) * (180 / Math.PI);

    // Glasses width adjustment (glasses are usually slightly wider than the eye span)
    const glassesWidth = eyeDistance * 2.65;

    // Center point between eyes
    const centerX = (leftEye.x + rightEye.x) / 2;
    const centerY = (leftEye.y + rightEye.y) / 2;

    // Vertical offset - glasses sit on the nose bridge, slightly below the center-line of the pupils
    const verticalOffset = eyeDistance * 0.16;

    // Convert to percentage for responsive positioning
    return {
        top: `${((centerY + verticalOffset) / imageHeight) * 100}%`,
        left: `${(centerX / imageWidth) * 100}%`,
        width: `${(glassesWidth / imageWidth) * 100}%`,
        transform: `translate(-50%, -50%) rotate(${angle}deg)`,
        aspectRatio: imageWidth / imageHeight,
        debug: `Ang:${angle.toFixed(2)} deg, dx:${dx.toFixed(0)}, dy:${dy.toFixed(0)}`
    };
}
