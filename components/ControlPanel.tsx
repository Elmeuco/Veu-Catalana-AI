import React from 'react';
import { Accent, AVAILABLE_VOICES, GenerationSettings, SpeakingStyle } from '../types';

interface ControlPanelProps {
  settings: GenerationSettings;
  onUpdate: (newSettings: GenerationSettings) => void;
  disabled: boolean;
}

const ControlPanel: React.FC<ControlPanelProps> = ({ settings, onUpdate, disabled }) => {
  
  const handleChange = <K extends keyof GenerationSettings>(key: K, value: GenerationSettings[K]) => {
    onUpdate({ ...settings, [key]: value });
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 h-full flex flex-col gap-6 overflow-y-auto">
      <div>
        <h2 className="text-xl font-bold text-slate-800 mb-4 flex items-center gap-2">
          <svg className="w-5 h-5 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4"></path></svg>
          Configuració
        </h2>
      </div>

      {/* Voice Selector */}
      <div className="space-y-2">
        <label className="block text-sm font-semibold text-slate-700">Veu</label>
        <select
          disabled={disabled}
          value={settings.voiceId}
          onChange={(e) => handleChange('voiceId', e.target.value)}
          className="w-full rounded-lg border-slate-300 border bg-slate-50 px-3 py-2 text-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 disabled:opacity-50"
        >
          <optgroup label="Veus d'Home">
            {AVAILABLE_VOICES.filter(v => v.gender === 'Home').map(v => (
              <option key={v.id} value={v.id}>{v.name}</option>
            ))}
          </optgroup>
          <optgroup label="Veus de Dona">
            {AVAILABLE_VOICES.filter(v => v.gender === 'Dona').map(v => (
              <option key={v.id} value={v.id}>{v.name}</option>
            ))}
          </optgroup>
        </select>
      </div>

      {/* Accent Selector */}
      <div className="space-y-2">
        <label className="block text-sm font-semibold text-slate-700">Accent</label>
        <select
          disabled={disabled}
          value={settings.accent}
          onChange={(e) => handleChange('accent', e.target.value as Accent)}
          className="w-full rounded-lg border-slate-300 border bg-slate-50 px-3 py-2 text-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 disabled:opacity-50"
        >
          {Object.values(Accent).map((accent) => (
            <option key={accent} value={accent}>{accent}</option>
          ))}
        </select>
      </div>

      {/* Style Selector */}
      <div className="space-y-2">
        <label className="block text-sm font-semibold text-slate-700">Estil</label>
        <select
          disabled={disabled}
          value={settings.style}
          onChange={(e) => handleChange('style', e.target.value as SpeakingStyle)}
          className="w-full rounded-lg border-slate-300 border bg-slate-50 px-3 py-2 text-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 disabled:opacity-50"
        >
          {Object.values(SpeakingStyle).map((style) => (
            <option key={style} value={style}>{style}</option>
          ))}
        </select>
      </div>

      {/* Speed Slider */}
      <div className="space-y-3">
        <div className="flex justify-between items-center">
          <label className="block text-sm font-semibold text-slate-700">Velocitat</label>
          <span className="text-xs font-mono bg-slate-200 px-2 py-0.5 rounded text-slate-600">{settings.speed.toFixed(1)}x</span>
        </div>
        <input
          disabled={disabled}
          type="range"
          min="0.5"
          max="2.0"
          step="0.1"
          value={settings.speed}
          onChange={(e) => handleChange('speed', parseFloat(e.target.value))}
          className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600 disabled:opacity-50"
        />
        <div className="flex justify-between text-xs text-slate-400">
          <span>Lenta</span>
          <span>Ràpida</span>
        </div>
      </div>

      {/* Pitch Slider */}
      <div className="space-y-3">
         <div className="flex justify-between items-center">
          <label className="block text-sm font-semibold text-slate-700">To de veu</label>
          <span className="text-xs font-mono bg-slate-200 px-2 py-0.5 rounded text-slate-600">{settings.pitch > 0 ? `+${settings.pitch}` : settings.pitch}</span>
        </div>
        <input
          disabled={disabled}
          type="range"
          min="-10"
          max="10"
          step="1"
          value={settings.pitch}
          onChange={(e) => handleChange('pitch', parseInt(e.target.value))}
          className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600 disabled:opacity-50"
        />
        <div className="flex justify-between text-xs text-slate-400">
          <span>Greu</span>
          <span>Agut</span>
        </div>
      </div>
    </div>
  );
};

export default ControlPanel;