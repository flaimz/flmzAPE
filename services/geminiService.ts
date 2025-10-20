
import { GoogleGenAI } from "@google/genai";
import { Student } from '../types';

const getAiClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("API_KEY environment variable is not set.");
  }
  return new GoogleGenAI({ apiKey });
};

export const getAssistantResponse = async (student: Student, query: string): Promise<string> => {
  const ai = getAiClient();

  const prompt = `You are an expert SPED (Special Education) data analyst. Your task is to answer questions about a student named ${student.name} based on the following JSON data. Be concise and helpful. 
  
  Student Data: 
  ${JSON.stringify(student, null, 2)}
  
  User Question: "${query}"`;

  try {
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt
    });
    return response.text;
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    return "Sorry, I encountered an error while processing your request. Please try again.";
  }
};
