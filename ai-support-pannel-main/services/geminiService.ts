import { GoogleGenAI } from "@google/genai";

// IMPORTANT: In a real production application, the API key must be stored securely on a backend server
// and not exposed in the frontend client code. For this project, we are using an environment variable
// as per the instructions, assuming it's managed by the execution environment.
const apiKey = process.env.API_KEY;

if (!apiKey) {
    console.error("Gemini API key is not set in environment variables.");
}

const ai = new GoogleGenAI({ apiKey: apiKey! });

const model = 'gemini-2.5-flash';

export const getChatbotResponse = async (prompt: string): Promise<string> => {
  if (!apiKey) {
    return "API Key not configured. Please check the environment variables.";
  }
  
  try {
    const systemInstruction = "You are a friendly and helpful AI assistant for the Saylani Welfare International Trust, a non-profit organization focused on providing IT education. Your tone should be encouraging and supportive. Keep your answers concise and clear. Answer the user's question based on this context.";

    const response = await ai.models.generateContent({
        model: model,
        contents: prompt,
        config: {
            systemInstruction: systemInstruction,
            temperature: 0.7,
            topP: 1,
            topK: 32,
        },
    });

    return response.text;
  } catch (error) {
    console.error("Error generating content with Gemini:", error);
    throw new Error("Failed to get a response from the AI assistant.");
  }
};

export const generateProfileImage = async (prompt: string): Promise<string> => {
    if (!apiKey) {
        throw new Error("API Key not configured. Please check the environment variables.");
    }

    try {
        const response = await ai.models.generateImages({
            model: 'imagen-4.0-generate-001',
            prompt: prompt,
            config: {
              numberOfImages: 1,
              outputMimeType: 'image/jpeg',
              aspectRatio: '1:1',
            },
        });

        if (response.generatedImages && response.generatedImages.length > 0) {
            const base64ImageBytes: string = response.generatedImages[0].image.imageBytes;
            return base64ImageBytes;
        } else {
            throw new Error("No image was generated.");
        }
    } catch (error) {
        console.error("Error generating image with Imagen:", error);
        throw new Error("Failed to generate the profile image.");
    }
};
