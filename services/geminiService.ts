
import { GoogleGenAI } from "@google/genai";
import { ChatMessage, Language } from "../types";

// Always use the apiKey named parameter and obtain it directly from process.env.API_KEY.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getGeminiResponse = async (
  prompt: string, 
  history: ChatMessage[], 
  language: Language
) => {
  try {
    const modelName = 'gemini-3-flash-preview';
    const systemInstruction = `
      You are an AI Support Assistant for Saylani Welfare Trust.
      Your goal is to help users with registration, course information, and general queries.
      You must respond in ${language === Language.EN ? 'English' : 'Urdu'}.
      Be polite, helpful, and professional. 
      If you don't know something, ask the user to contact the main branch or check the FAQ section.
      Keep answers concise.
    `;

    // As per guidelines, use ai.models.generateContent for prompt-response tasks.
    // We pass the entire history to maintain context in the model interaction.
    const response = await ai.models.generateContent({
      model: modelName,
      contents: [
        ...history.map(m => ({
          role: m.role,
          parts: [{ text: m.text }]
        })),
        { role: 'user', parts: [{ text: prompt }] }
      ],
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });

    // Access the .text property directly (not a method).
    return response.text || "Sorry, I am having trouble processing your request.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Error connecting to AI service. Please try again.";
  }
};
