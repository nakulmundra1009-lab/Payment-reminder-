
import { GoogleGenAI, Type } from "@google/genai";
import { Expense, Bill } from "../types";

export const getGeminiInsights = async (expenses: Expense[], bills: Bill[]) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  
  const prompt = `
    Analyze these financial records:
    Expenses: ${JSON.stringify(expenses)}
    Upcoming Bills: ${JSON.stringify(bills)}
    
    Provide 3 concise pieces of advice:
    1. A summary of the biggest spending category.
    2. A warning if any major bill is due soon.
    3. A practical tip for saving based on the data.
    
    Keep the tone friendly and professional.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "I'm having trouble analyzing your finances right now. Please try again later.";
  }
};

export const summarizeNote = async (content: string) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Please summarize the following note in one sentence: "${content}"`,
    });
    return response.text;
  } catch (error) {
    return "Summary unavailable.";
  }
};
