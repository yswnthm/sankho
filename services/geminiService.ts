import { GoogleGenAI } from "@google/genai";
import { SYSTEM_INSTRUCTION } from "../constants";

let ai: GoogleGenAI | null = null;

const getAIClient = (): GoogleGenAI => {
  if (!ai) {
    const apiKey = process.env.API_KEY || process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.error("API_KEY is missing from environment variables.");
      throw new Error("API Key not found");
    }
    ai = new GoogleGenAI(apiKey);
  }
  return ai;
};

export const sendMessageToGemini = async (message: string): Promise<string> => {
  try {
    const client = getAIClient();
    
    // Using gemini-1.5-flash for fast, responsive chat
    const model = client.getGenerativeModel({ 
      model: "gemini-1.5-flash",
      systemInstruction: SYSTEM_INSTRUCTION,
    });

    const result = await model.generateContent(message);
    const response = await result.response;
    const text = response.text();

    return text || "I'm reflecting on that right now. Could you ask again?";
  } catch (error) {
    console.error("Error communicating with Gemini:", error);
    return "I'm having a bit of trouble connecting to my creative brain right now. Please try again later.";
  }
};