import { GoogleGenAI } from "@google/genai";
import { FaceDetector, FilesetResolver, Detection } from "@mediapipe/tasks-vision";
import { FaceLandmarks, GlassesPosition } from "../types";

let faceDetector: FaceDetector | null = null;

/**
 * Initialize MediaPipe Face Detector
 */
async function initializeFaceDetector(): Promise<FaceDetector> {
    if (faceDetector) return faceDetector;

    const vision = await FilesetResolver.forVisionTasks(
        "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@latest/wasm"
    );

    faceDetector = await FaceDetector.createFromOptions(vision, {
        baseOptions: {
            modelAssetPath: "https://storage.googleapis.com/mediapipe-models/face_detector/blaze_face_short_range/float16/1/blaze_face_short_range.tflite",
            delegate: "GPU"
        },
        runningMode: "IMAGE"
    });

    return faceDetector;
}

/**
 * Transform uploaded photo to ID-style with white background using Gemini AI
 */
export async function processToIDPhoto(imageDataUrl: string): Promise<string> {
    try {
        const apiKey = import.meta.env.VITE_API_KEY;
        if (!apiKey) {
            console.warn("Gemini API key is missing. Skipping AI processing.");
            return imageDataUrl;
        }

        const ai = new GoogleGenAI({ apiKey });

        // Convert data URL to base64 data only
        const base64Data = imageDataUrl.split(',')[1];
        const mimeType = imageDataUrl.split(';')[0].split(':')[1];

        const response = await ai.models.generateContent({
            model: 'gemini-2.0-flash-exp',
            contents: {
                parts: [
                    {
                        text: 'Transform this portrait into a professional ID photo style: solid pure white background (RGB 255,255,255), face centered looking directly forward, shoulders visible, even lighting, high quality. Maintain the person\'s exact facial features, skin tone, and appearance. The result should look like a passport or ID card photo.',
                    },
                    {
                        inlineData: {
                            mimeType: mimeType,
                            data: base64Data
                        }
                    }
                ],
            },
        });

        // Extract generated image
        if (response.candidates?.[0]?.content?.parts) {
            for (const part of response.candidates[0].content.parts) {
                if (part.inlineData) {
                    return `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
                }
            }
        }

        // Fallback: return original if AI processing fails
        console.warn("Gemini AI processing failed, using original image");
        return imageDataUrl;
    } catch (error: any) {
        console.error("Error processing image with Gemini:", error);
        // Fallback: return original image
        return imageDataUrl;
    }
}

/**
 * Detect face landmarks (eyes) in the processed image
 */
export async function detectFaceLandmarks(imageUrl: string): Promise<FaceLandmarks | null> {
    try {
        const detector = await initializeFaceDetector();

        // Load image into HTMLImageElement
        const img = new Image();
        await new Promise((resolve, reject) => {
            img.onload = resolve;
            img.onerror = reject;
            img.src = imageUrl;
        });

        // Detect faces
        const detections = detector.detect(img);

        if (!detections.detections || detections.detections.length === 0) {
            console.warn("No face detected in image");
            return null;
        }

        // Get the first (primary) face detection
        const face = detections.detections[0];

        // MediaPipe Face Detector provides keypoints:
        // 0: right eye, 1: left eye, 2: nose tip, 3: mouth, 4: right eye tragion, 5: left eye tragion
        const keypoints = face.keypoints;

        if (!keypoints || keypoints.length < 2) {
            console.warn("Face detected but eye landmarks not found");
            return null;
        }

        // Extract eye positions (MediaPipe uses right eye at index 0, left eye at index 1)
        const rightEye = keypoints[0];
        const leftEye = keypoints[1];

        return {
            leftEye: { x: leftEye.x * img.width, y: leftEye.y * img.height },
            rightEye: { x: rightEye.x * img.width, y: rightEye.y * img.height },
            imageWidth: img.width,
            imageHeight: img.height
        };
    } catch (error: any) {
        console.error("Error detecting face landmarks:", error);
        return null;
    }
}

/**
 * Calculate glasses position and size based on detected eye landmarks
 */
export function calculateGlassesPosition(landmarks: FaceLandmarks): GlassesPosition {
    const { leftEye, rightEye, imageWidth, imageHeight } = landmarks;

    // Calculate distance between eyes in pixels
    const eyeDistance = Math.sqrt(
        Math.pow(rightEye.x - leftEye.x, 2) +
        Math.pow(rightEye.y - leftEye.y, 2)
    );

    // Glasses should be approximately 3.0x the inter-pupillary distance to cover the face
    const glassesWidth = eyeDistance * 3.0;

    // Center point between eyes
    const centerX = (leftEye.x + rightEye.x) / 2;
    const centerY = (leftEye.y + rightEye.y) / 2;

    // Convert to percentage for responsive positioning
    return {
        top: `${(centerY / imageHeight) * 100}%`,
        left: `${(centerX / imageWidth) * 100}%`,
        width: `${(glassesWidth / imageWidth) * 100}%`,
        transform: 'translate(-50%, -50%)'
    };
}
