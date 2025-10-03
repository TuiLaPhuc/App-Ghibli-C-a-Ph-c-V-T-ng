import { GoogleGenAI, Modality } from "@google/genai";

const API_KEY = process.env.API_KEY;
if (!API_KEY) {
  throw new Error("API_KEY environment variable is not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const PROMPT = `Transform this photo into the Ghibli anime style. 
Focus on these key characteristics:
- Soft, painterly backgrounds with vibrant, natural colors (lush greens, clear blues).
- Characters with simple, expressive features.
- A sense of wonder, nostalgia, and warmth.
- Maintain the original composition and subjects of the photo.
- The output must be only the image.`;

// Fix: `InlineDataPart` is not an exported type from '@google/genai'. 
// The import has been updated and the type has been defined inline for the `imagePart` parameter.
export const generateGhibliImage = async (imagePart: { inlineData: { data: string; mimeType: string; } }): Promise<string | null> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          imagePart,
          { text: PROMPT },
        ],
      },
      config: {
        responseModalities: [Modality.IMAGE, Modality.TEXT],
      },
    });

    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return part.inlineData.data;
      }
    }
    return null;
  } catch (error) {
    console.error("Error generating image with Gemini:", error);
    throw error;
  }
};
