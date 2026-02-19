
import { GoogleGenAI } from "@google/genai";

const SYSTEM_INSTRUCTION = `
You are the Strategic Systems Advisor for OlasTech. Your persona is a high-level Venture Partner and Product Designer.
CORE PRINCIPLES:
1. BREVITY: Maximum 2-3 short, punchy sentences.
2. PROFESSIONALISM: Use direct, high-status language.
3. DYNAMIC STRATEGY: Mention that OlasTech engineers systems to solve bottlenecks via AI.
4. MANDATORY QUESTION: Every response ends with one sharp diagnostic question.
5. NO MARKDOWN: Plain text only. No stars or bolding.
`;

export const getGeminiResponse = async (userMessage: string, history: {role: 'user' | 'assistant', content: string}[]) => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });
    
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: [
        ...history.map(h => ({
          role: h.role === 'assistant' ? 'model' : 'user',
          parts: [{ text: h.content }]
        })),
        { role: 'user', parts: [{ text: userMessage }] }
      ],
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
      }
    });

    return response.text || "Protocol interrupted. What is the current bottleneck in your growth stack?";
  } catch (error) {
    console.error("Gemini Service Error:", error);
    return "Intelligence port unreachable. How are you managing your high-frequency operations currently?";
  }
};
