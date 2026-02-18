
import { GoogleGenAI } from "@google/genai";

export async function generatePhotoCaption(photoUrl: string): Promise<string> {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
    
    // Fetch image data and convert to base64
    const response = await fetch(photoUrl);
    const blob = await response.blob();
    const base64Data = await new Promise<string>((resolve) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        const result = reader.result as string;
        resolve(result.split(',')[1]);
      };
      reader.readAsDataURL(blob);
    });

    const result = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: {
        parts: [
          { text: "Describe this photo in one short, poetic sentence for a photo gallery caption." },
          { inlineData: { data: base64Data, mimeType: 'image/jpeg' } }
        ]
      }
    });

    return result.text || "A beautiful captured moment.";
  } catch (error) {
    console.error("Gemini Caption Generation Error:", error);
    return "A beautiful captured moment.";
  }
}
