
import { GoogleGenAI } from "@google/genai";

export const generateExtraFrames = async () => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          {
            text: 'Generate exactly 6 separate high-quality product images of eyewear frames. Each image must feature ONLY the front part of the frame (strictly frontal view, NO side arms, NO temples, NO earpieces). The frames must be floating on a solid pure white background with absolutely no shadows or reflections. Styles needed: 1. Deep red modern acetate. 2. Minimalist gold thin wire. 3. Crystal transparent trendy. 4. Matte black professional. 5. Classic tortoise shell executive. 6. Electric blue cat-eye metal. All must be highly realistic, sharp, centered, and perfectly symmetrical.',
          },
        ],
      },
      config: {
        imageConfig: {
          aspectRatio: "1:1"
        }
      },
    });

    const images: string[] = [];
    if (response.candidates?.[0]?.content?.parts) {
      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData) {
          images.push(`data:${part.inlineData.mimeType};base64,${part.inlineData.data}`);
        }
      }
    }
    return images;
  } catch (error: any) {
    console.error("Error generating frames:", error);
    return [];
  }
};
