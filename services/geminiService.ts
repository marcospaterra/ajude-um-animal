
import { GoogleGenAI } from "@google/genai";

export const optimizeCampaignStory = async (rawStory: string, animalName: string) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Você é um especialista em redação para ONGs. Otimize a seguinte história de um animal chamado "${animalName}" para uma campanha de doação. Torne-a emocionante e urgente, mas profissional. 
      Use no máximo 300 caracteres. 
      Texto original: ${rawStory}`,
    });
    return response.text || rawStory;
  } catch (error) {
    console.error("Error optimizing story:", error);
    return rawStory;
  }
};

export const generateCampaignTitle = async (animalName: string, problem: string) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Gere um título curto e chamativo (máximo 5 palavras) para uma campanha de doação para o animal ${animalName} que está com ${problem}.`,
    });
    return response.text?.replace(/"/g, '') || `Ajude o ${animalName}`;
  } catch (error) {
    return `Ajude o ${animalName}`;
  }
};
