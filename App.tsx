import React, { useState, useRef, useEffect } from 'react';
import { Accent, SpeakingStyle, GenerationSettings, HistoryItem, AVAILABLE_VOICES } from './types';
import ControlPanel from './components/ControlPanel';
import InputArea from './components/InputArea';
import HistoryList from './components/HistoryList';
import { generateSpeech } from './services/geminiService';
import { decodeBase64ToFloat32, pcmToWav } from './utils';

const DEFAULT_SETTINGS: GenerationSettings = {
  voiceId: AVAILABLE_VOICES[0].id,
  accent: Accent.CENTRAL,
  style: SpeakingStyle.NATURAL,
  speed: 1.0,
  pitch: 0,
};

function App() {
  const [text, setText] = useState('');
  const [settings, setSettings] = useState<GenerationSettings>(DEFAULT_SETTINGS);
  const [isGenerating, setIsGenerating] = useState(false);
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [currentPlayingId, setCurrentPlayingId] = useState<string | null>(null);
  
  // Audio playback refs
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    // Cleanup blob URLs on unmount to prevent memory leaks
    return () => {
      history.forEach(item => URL.revokeObjectURL(item.audioUrl));
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleGenerate = async () => {
    if (!text.trim()) return;
    setIsGenerating(true);

    try {
      const base64Audio = await generateSpeech(text, settings);
      
      // Convert to WAV Blob
      const float32Data = decodeBase64ToFloat32(base64Audio);
      // Gemini usually returns 24kHz mono
      const wavBlob = pcmToWav(float32Data, 24000, 1);
      const audioUrl = URL.createObjectURL(wavBlob);

      const newItem: HistoryItem = {
        id: Date.now().toString(),
        text: text.trim(),
        timestamp: Date.now(),
        settings: { ...settings },
        audioUrl: audioUrl
      };

      setHistory(prev => [newItem, ...prev]);
      
      // Auto play the new item
      playAudio(newItem);

    } catch (error) {
      console.error("Failed to generate:", error);
      alert("Hi ha hagut un error generant l'àudio. Si us plau, comprova la teva clau API i torna-ho a provar.");
    } finally {
      setIsGenerating(false);
    }
  };

  const playAudio = (item: HistoryItem) => {
    if (audioRef.current) {
      audioRef.current.pause();
    }
    
    const audio = new Audio(item.audioUrl);
    audioRef.current = audio;
    
    audio.onended = () => {
        setCurrentPlayingId(null);
    };
    
    audio.onplay = () => {
        setCurrentPlayingId(item.id);
    };

    audio.play().catch(e => console.error("Playback failed", e));
    setCurrentPlayingId(item.id);
  };

  const stopAudio = () => {
    if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.currentTime = 0;
    }
    setCurrentPlayingId(null);
  };

  return (
    <div className="flex flex-col h-full bg-slate-100 max-w-[1920px] mx-auto">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 px-8 py-4 flex items-center justify-between shrink-0 shadow-sm z-10">
        <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center text-white shadow-md shadow-indigo-200">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z"></path></svg>
            </div>
            <div>
                <h1 className="text-xl font-bold text-slate-900 tracking-tight">VeuCatalana AI</h1>
                <p className="text-xs text-slate-500 font-medium">Generador de veu neuronal avançat</p>
            </div>
        </div>
        <div className="hidden md:flex items-center gap-2 text-sm font-medium text-slate-500 bg-slate-50 px-3 py-1.5 rounded-full border border-slate-200">
            <span className="w-2 h-2 rounded-full bg-green-500"></span>
            Model Gemini 2.5 Flash TTS
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow overflow-hidden flex flex-col md:flex-row gap-6 p-6">
        {/* Left Column: Controls (Fixed width) */}
        <aside className="w-full md:w-80 shrink-0 flex flex-col gap-6">
           <ControlPanel 
             settings={settings} 
             onUpdate={setSettings} 
             disabled={isGenerating} 
           />
        </aside>

        {/* Middle Column: Input Area */}
        <section className="flex-grow min-w-0 flex flex-col h-full">
            <InputArea 
                text={text} 
                setText={setText} 
                disabled={isGenerating} 
                onGenerate={handleGenerate}
                isGenerating={isGenerating}
            />
        </section>

        {/* Right Column: History (Fixed width) */}
        <aside className="w-full md:w-80 shrink-0 flex flex-col h-full">
             <HistoryList 
                history={history}
                currentPlayingId={currentPlayingId}
                onPlay={playAudio}
                onStop={stopAudio}
             />
        </aside>
      </main>
    </div>
  );
}

export default App;