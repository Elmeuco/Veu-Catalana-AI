export enum VoiceGender {
  MALE = 'Home',
  FEMALE = 'Dona'
}

export interface VoiceOption {
  id: string;
  name: string;
  gender: VoiceGender;
  apiVoiceName: string; // Map to Gemini prebuilt voices (Puck, Charon, Kore, Fenrir, Zephyr)
}

export enum Accent {
  CENTRAL = 'Central',
  BALEAR = 'Balear',
  VALENCIA = 'Valencià',
  NORD_OCCIDENTAL = 'Nord-occidental'
}

export enum SpeakingStyle {
  ALEGRE = 'Alegre',
  TRIST = 'Trist',
  XIUXIUEJAR = 'Xiuxiuejar',
  NARRADOR = 'Narrador',
  NATURAL = 'Natural',
  APREN = 'Aprèn (No natiu)'
}

export interface GenerationSettings {
  voiceId: string;
  accent: Accent;
  style: SpeakingStyle;
  speed: number; // 0.5 to 2.0
  pitch: number; // -10 to 10 (abstract scale)
}

export interface HistoryItem {
  id: string;
  text: string;
  timestamp: number;
  settings: GenerationSettings;
  audioUrl: string;
  duration?: number;
}

export const CONTENT_TAGS = [
  { label: '[pausa]', value: '[pausa]', desc: 'Pausa de 2s' },
  { label: '[riure]', value: '[riure]', desc: 'Riure' },
  { label: '[crit]', value: '[crit]', desc: 'Crit enèrgic' },
  { label: '[plor]', value: '[plor]', desc: 'Breu plor' },
  { label: '[no_natiu]', value: '[no_natiu]', desc: 'Simulació no nativa' },
];

// Mapping 10 distinct voices to available API voices
export const AVAILABLE_VOICES: VoiceOption[] = [
  // Men
  { id: 'm1', name: 'Pau (Estàndard)', gender: VoiceGender.MALE, apiVoiceName: 'Puck' },
  { id: 'm2', name: 'Jordi (Profund)', gender: VoiceGender.MALE, apiVoiceName: 'Fenrir' },
  { id: 'm3', name: 'Marc (Suau)', gender: VoiceGender.MALE, apiVoiceName: 'Charon' },
  { id: 'm4', name: 'Pere (Enèrgic)', gender: VoiceGender.MALE, apiVoiceName: 'Puck' }, // Reusing with prompt variation intent
  { id: 'm5', name: 'Andreu (Seriós)', gender: VoiceGender.MALE, apiVoiceName: 'Fenrir' },
  // Women
  { id: 'f1', name: 'Laia (Estàndard)', gender: VoiceGender.FEMALE, apiVoiceName: 'Kore' },
  { id: 'f2', name: 'Maria (Dolça)', gender: VoiceGender.FEMALE, apiVoiceName: 'Zephyr' },
  { id: 'f3', name: 'Anna (Professional)', gender: VoiceGender.FEMALE, apiVoiceName: 'Kore' },
  { id: 'f4', name: 'Carla (Jove)', gender: VoiceGender.FEMALE, apiVoiceName: 'Zephyr' },
  { id: 'f5', name: 'Núria (Madura)', gender: VoiceGender.FEMALE, apiVoiceName: 'Kore' },
];