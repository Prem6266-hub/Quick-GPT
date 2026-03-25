import { GoogleGenAI } from "@google/genai";
import * as fs from "node:fs";
import "dotenv/config";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

// 🔥 Generate response (with optional chat history)
export const generateAIResponse = async (messages) => {
  try {
    const formattedMessages = messages.map((msg) => ({
      role: msg.role,
      parts: [{ text: msg.content }],
    }));

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: formattedMessages,
    });

    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    throw error;
  }
};



export const generateAIImage = async (prompt) => {
  try {

    const response = await ai.models.generateContent({
      // model: "gemini-3.1-flash-image-preview",
      model: "gemini-2.5-flash-image",
      contents: [
        {
          role: "user",
          parts: [{ text: prompt }],
        },
      ],
    });

    const image = response.candidates[0].content.parts[0].inlineData.data;

    return `data:image/png;base64,${image}`;

  } catch (error) {
    console.error("Gemini Error:", error);
    throw error;
  }
};