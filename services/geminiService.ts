import { GoogleGenAI, Modality } from "@google/genai";
import { decodeAudioData, playAudioBuffer } from './audioService';

// Fallback to process.env, but allow dynamic key injection
let aiClient: GoogleGenAI | null = null;

export const initGemini = (apiKey: string) => {
  aiClient = new GoogleGenAI({ apiKey });
};

const getClient = () => {
  if (!aiClient) {
    const key = process.env.API_KEY || localStorage.getItem('lexitale_api_key');
    if (key) {
      aiClient = new GoogleGenAI({ apiKey: key });
    } else {
      throw new Error("API Key not initialized");
    }
  }
  return aiClient;
};

// Generate Speech (TTS)
export const playTTS = async (text: string) => {
  const ai = getClient();
  
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash-preview-tts",
      contents: { parts: [{ text }] },
      config: {
        responseModalities: [Modality.AUDIO],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName: 'Fenrir' }, // Deep, storytelling voice
          },
        },
      },
    });

    const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
    
    if (base64Audio) {
      const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
      const audioBuffer = await decodeAudioData(base64Audio, audioContext);
      playAudioBuffer(audioBuffer, audioContext);
    }
  } catch (error) {
    console.error("TTS Error", error);
    // Silent fail or minimal alert to not disrupt flow
  }
};
