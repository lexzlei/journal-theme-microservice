import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";
dotenv.config();

// The client gets the API key from the environment variable `GEMINI_API_KEY`.
const ai = new GoogleGenAI({});

async function generateThemes() {
    try {
        const prompt = `Analyze the following journal entry and extract 2 psychological or emotional themes it touches on. Make the themes concise, preferably one to two words each.`
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.OBJECT,
                    properties: {
                        theme1: { type: Type.STRING },
                        theme2: { type: Type.STRING }
                    },
                    propertyOrdering: ["theme1", "theme2"],
                }
            }
        });
        console.log("Generated themes:", response.text);
        const parsed = JSON.parse(response.text);
        return parsed;
    } catch (error) {
        console.error("Error generating themes:", error);
        throw new Error("Failed to generate themes");
    }
}

export default generateThemes;