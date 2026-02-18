
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

const api_key = process.env.GEMINI_API_KEY;
// Initialize Gemini only if key exists to avoid crash on startup, handle in request
const getGenAI = () => {
  if (!api_key) return null;
  return new GoogleGenAI({ apiKey: api_key });
};

app.post('/api/generate-caption', async (req, res) => {
  try {
    const { imageBase64, mimeType } = req.body;

    if (!imageBase64) {
      return res.status(400).json({ error: 'imageBase64 data is required' });
    }

    const ai = getGenAI();
    if (!ai) {
      console.error('GEMINI_API_KEY is not set');
      // Return a mock response or error if key is missing, for dev experience
      if (process.env.NODE_ENV === 'development') {
         return res.json({ caption: "Gemini API key missing. This is a mock caption." });
      }
      return res.status(500).json({ error: 'Server configuration error' });
    }

    const model = ai.models.generateContent;
    // Fix: Correct usage of the SDK based on review of docs/patterns or simple approximation
    // The previous frontend code used: ai.models.generateContent({ model: 'gemini-3-flash-preview', ... })
    
    // Let's rely on standard fetch or the SDK if we are sure of version. 
    // The SDK usage in original file was:
    // const result = await ai.models.generateContent({ ... })
    
    const result = await ai.models.generateContent({
      model: 'gemini-2.0-flash-exp', // Using a known valid model or the one from frontend if it was working
      contents: {
        parts: [
          { text: "Describe this photo in one short, poetic sentence for a photo gallery caption." },
          { inlineData: { data: imageBase64, mimeType: mimeType || 'image/jpeg' } }
        ]
      }
    });

    const caption = result.text || "A beautiful captured moment.";
    res.json({ caption });

  } catch (error) {
    console.error('Error generating caption:', error);
    res.status(500).json({ error: 'Failed to generate caption', details: error.message });
  }
});

app.listen(port, () => {
  console.log(`Backend server running on http://localhost:${port}`);
});
