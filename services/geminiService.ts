import { GoogleGenerativeAI } from "@google/generative-ai";
import { SYSTEM_INSTRUCTION } from "../constants";

let genAI: GoogleGenerativeAI | null = null;

const getAIClient = (): GoogleGenerativeAI => {
  if (!genAI) {
    // Try to get key from Vite's import.meta.env first, then fall back to process.env replacement
    const apiKey =
      import.meta.env?.VITE_GEMINI_API_KEY ||
      process.env.GEMINI_API_KEY ||
      process.env.API_KEY;

    console.log("Gemini Service Initializing...");
    console.log("API Key present?", !!apiKey);
    if (apiKey) console.log("API Key length:", apiKey.length);

    if (!apiKey) {
      console.error("API_KEY is missing. Please check your .env file.");
      throw new Error("API Key not found (Environment variable is empty)");
    }
    genAI = new GoogleGenerativeAI(apiKey);
  }
  return genAI;
};

export const sendMessageToGemini = async (message: string): Promise<string> => {
  try {
    const client = getAIClient();

    // Using gemini-2.0-flash-exp as the latest experimental Flash model
    const model = client.getGenerativeModel({
      model: "gemini-3-flash-preview",
      systemInstruction: SYSTEM_INSTRUCTION,
    });

    const result = await model.generateContent(message);
    const response = await result.response;
    const text = response.text();

    return text || "I'm reflecting on that right now. Could you ask again?";
  } catch (error: any) {
    console.error("Error communicating with Gemini:", error);
    return `Error: ${error.message || String(error)}`;
  }
};
