
import { GoogleGenAI } from "@google/genai";

/**
 * getCreativeIdea uses gemini-3-flash-preview for basic text generation tasks.
 * It provides catchy themes for participants based on their area of interest.
 */
export const getCreativeIdea = async (eventName: string, userFocus: string) => {
  try {
    // Create a new GoogleGenAI instance right before the API call to ensure it uses the up-to-date API key
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

    // Use ai.models.generateContent to query the model directly as per guidelines
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `User is registering for '${eventName}' at a Women's Day 2026 college event. 
                 They are interested in '${userFocus}'. 
                 Suggest 3 catchy and empowering titles or themes for their participation. 
                 Keep it brief, modern, and inspiring.`,
    });
    
    // Use the .text property to extract output (it is a property, not a method)
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Could not generate ideas at this moment. Stay creative!";
  }
};
