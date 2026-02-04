
import { GoogleGenAI, Type } from "@google/genai";
import { CopyrightResult } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export async function analyzeCopyright(url: string): Promise<CopyrightResult> {
  const prompt = `Analyze the music/audio at this URL: ${url}. 
  1. Identify the song name, artist, and primary copyright owners (labels/publishers). 
  2. Determine if the music is "Royalty Free" (free for content creation), in the Public Domain, or strictly Copyright Protected.
  3. Calculate a "Risk Score" from 0 to 100, where 100 is extremely high risk of a copyright strike and 0 is perfectly safe/Royalty Free.
  4. Assign a Risk Level: 'Low' (0-30), 'Medium' (31-70), or 'High' (71-100).
  5. Return a clear assessment for content creators.
  
  IMPORTANT: If it is royalty-free or safe for creation, set isCopyrighted to "NO" and riskScore below 20.`;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
    config: {
      tools: [{ googleSearch: {} }],
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          isCopyrighted: {
            type: Type.STRING,
            description: "YES, NO, or UNKNOWN based on copyright status. Use 'NO' for Royalty Free or Public Domain.",
          },
          songName: { type: Type.STRING },
          artist: { type: Type.STRING },
          owner: { type: Type.STRING, description: "Main rights holder (e.g., UMG, Sony, or 'Public Domain')" },
          labels: {
            type: Type.ARRAY,
            items: { type: Type.STRING }
          },
          licensingInfo: { type: Type.STRING, description: "Brief summary of common licensing (e.g., Creative Commons, Standard YouTube License, etc.)" },
          confidence: { type: Type.NUMBER, description: "0 to 1 confidence score." },
          analysisReasoning: { type: Type.STRING, description: "Internal logic for the decision." },
          riskScore: { type: Type.NUMBER, description: "0-100 risk score." },
          riskLevel: { type: Type.STRING, description: "Low, Medium, or High." }
        },
        required: ["isCopyrighted", "songName", "artist", "owner", "licensingInfo", "riskScore", "riskLevel"]
      },
    },
  });

  const rawText = response.text || '{}';
  let data: any = {};
  
  try {
    const cleanedText = rawText.replace(/```json/g, '').replace(/```/g, '').trim();
    data = JSON.parse(cleanedText);
  } catch (e) {
    console.error("Failed to parse AI response as JSON:", rawText);
    data = {
      isCopyrighted: 'UNKNOWN',
      songName: 'Analysis Error',
      artist: 'Unknown',
      owner: 'Unknown',
      labels: [],
      licensingInfo: 'Error processing data from AI.',
      riskScore: 50,
      riskLevel: 'Medium'
    };
  }
  
  const sources = response.candidates?.[0]?.groundingMetadata?.groundingChunks?.map((chunk: any) => {
    if (chunk.web) {
      return {
        title: chunk.web.title || 'Source',
        uri: chunk.web.uri || '#'
      };
    }
    return null;
  }).filter(Boolean) || [];

  return {
    isCopyrighted: (data.isCopyrighted || 'UNKNOWN').toUpperCase() as any,
    songName: data.songName || 'Unknown Title',
    artist: data.artist || 'Unknown Artist',
    owner: data.owner || 'Unknown Owner',
    labels: Array.isArray(data.labels) ? data.labels : [],
    licensingInfo: data.licensingInfo || 'Licensing information not available.',
    confidence: typeof data.confidence === 'number' ? data.confidence : 0,
    analysisReasoning: data.analysisReasoning || '',
    riskScore: typeof data.riskScore === 'number' ? data.riskScore : 50,
    riskLevel: data.riskLevel || 'Medium',
    sources: sources as any[]
  };
}
