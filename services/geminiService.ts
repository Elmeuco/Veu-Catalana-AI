import { GoogleGenAI, Modality } from "@google/genai";
import { GenerationSettings, AVAILABLE_VOICES } from "../types";

// Initialize the API client
// Note: In a real production app, ensure this is instantiated securely.
// The instructions specify using process.env.API_KEY directly.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateSpeech = async (
  text: string,
  settings: GenerationSettings
): Promise<string> => {
  // Find the selected voice definition
  const voiceDef = AVAILABLE_VOICES.find((v) => v.id === settings.voiceId) || AVAILABLE_VOICES[0];

  // Construct a prompt that enforces the user's settings.
  // We use the prompt to control accent, style, speed, and pitch conceptually,
  // as the API handles these nuances better via context in the prompt for this specific model.
  
  let speedDesc = "normal";
  if (settings.speed < 0.8) speedDesc = "molt lenta";
  else if (settings.speed < 1.0) speedDesc = "lenta";
  else if (settings.speed > 1.2) speedDesc = "ràpida";
  else if (settings.speed > 1.5) speedDesc = "molt ràpida";

  let pitchDesc = "normal";
  if (settings.pitch < -5) pitchDesc = "profund i greu";
  else if (settings.pitch < 0) pitchDesc = "lleugerament greu";
  else if (settings.pitch > 5) pitchDesc = "agut";
  else if (settings.pitch > 0) pitchDesc = "lleugerament agut";

  const prompt = `
    Actua com un parlant natiu de català expert.
    Llegeix el següent text complint estrictament les següents instruccions de veu:
    
    ACCENT: ${settings.accent}
    ESTIL: ${settings.style}
    VELOCITAT: ${speedDesc}
    TO DE VEU: ${pitchDesc}
    
    INSTRUCCIONS ESPECIALS:
    - Interpreta les etiquetes [pausa] com un silenci de 2 segons.
    - Interpreta [riure] fent un riure natural.
    - Interpreta [crit] alçant la veu amb energia.
    - Interpreta [plor] amb un to plorós breu.
    - Si hi ha l'etiqueta [no_natiu], simula dificultats amb l'idioma.
    - El text està en Català.
    
    TEXT A LLEGIR:
    "${text}"
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash-preview-tts",
      contents: [
        {
          parts: [{ text: prompt }],
        },
      ],
      config: {
        responseModalities: [Modality.AUDIO],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: {
              voiceName: voiceDef.apiVoiceName,
            },
          },
        },
      },
    });

    const candidate = response.candidates?.[0];
    const audioPart = candidate?.content?.parts?.[0];

    if (!audioPart || !audioPart.inlineData || !audioPart.inlineData.data) {
      throw new Error("No s'ha generat àudio.");
    }

    return audioPart.inlineData.data; // This is the Base64 string
  } catch (error) {
    console.error("Error generating speech:", error);
    throw error;
  }
};