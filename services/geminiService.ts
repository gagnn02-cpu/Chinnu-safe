
import { GoogleGenAI, Type } from '@google/genai';
import type { Preferences, Profile, Match } from '../types';

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable is not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const matchSchema = {
    type: Type.OBJECT,
    properties: {
        matches: {
            type: Type.ARRAY,
            description: "The top 3 most compatible matches.",
            items: {
                type: Type.OBJECT,
                properties: {
                    id: {
                        type: Type.NUMBER,
                        description: "The ID of the matched profile."
                    },
                    reason: {
                        type: Type.STRING,
                        description: "A brief, thoughtful explanation for why this is a good match, written in a warm and encouraging tone."
                    }
                },
                required: ['id', 'reason']
            }
        }
    },
    required: ['matches']
};

export const findMatches = async (
  preferences: Preferences,
  candidates: Profile[]
): Promise<{ matches: Match[] }> => {

    const systemInstruction = `
        You are an expert, empathetic, and insightful matchmaker for a modern matrimonial service. 
        Your goal is to find the most compatible partners for a user based on their stated preferences and the profiles provided. 
        Analyze both explicit criteria (like age) and subtle cues in their descriptions and interests. 
        Prioritize genuine compatibility over superficial matches.
    `;

    const prompt = `
        Here are my preferences for a partner:
        - Age Range: ${preferences.ageRange.min} - ${preferences.ageRange.max}
        - Height Range: ${preferences.heightRange.min}cm - ${preferences.heightRange.max}cm
        - Desired Education Level: ${preferences.education}
        - Desired Profession Field: ${preferences.profession}
        - Key Interests I'm looking for: ${preferences.interests}
        - More about what I'm looking for in a person: ${preferences.about}

        Here is a list of available candidate profiles. Please do not consider their images, focus only on the text data:
        ${JSON.stringify(candidates.map(({imageUrl, ...rest}) => rest), null, 2)}

        Based on my preferences, please analyze the profiles and return the top 3 most compatible matches. For each match, provide a short, thoughtful reason explaining why you believe they are a good fit.
    `;
    
    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
                systemInstruction: systemInstruction,
                responseMimeType: "application/json",
                responseSchema: matchSchema,
                temperature: 0.5,
            },
        });

        const jsonText = response.text.trim();
        const result = JSON.parse(jsonText);
        
        if (result && result.matches) {
            return { matches: result.matches };
        } else {
            console.warn("Unexpected JSON structure from Gemini:", result);
            return { matches: [] };
        }
    } catch (error) {
        console.error("Error calling Gemini API:", error);
        throw new Error("Failed to get matches from AI service.");
    }
};
