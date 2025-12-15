import React, { useRef } from 'react';
import { CONTENT_TAGS } from '../types';

interface InputAreaProps {
  text: string;
  setText: (text: string) => void;
  disabled: boolean;
  onGenerate: () => void;
  isGenerating: boolean;
}

const InputArea: React.FC<InputAreaProps> = ({ text, setText, disabled, onGenerate, isGenerating }) => {
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const insertTag = (tagValue: string) => {
    if (textareaRef.current) {
      const start = textareaRef.current.selectionStart;
      const end = textareaRef.current.selectionEnd;
      const newText = text.substring(0, start) + tagValue + text.substring(end);
      setText(newText);
      
      // Restore focus and move cursor
      setTimeout(() => {
        if(textareaRef.current) {
            textareaRef.current.focus();
            textareaRef.current.setSelectionRange(start + tagValue.length, start + tagValue.length);
        }
      }, 0);
    }
  };

  return (
    <div className="flex flex-col h-full bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
      {/* Toolbar */}
      <div className="bg-slate-50 border-b border-slate-200 p-3 flex flex-wrap gap-2 items-center">
        <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider mr-2">Etiquetes:</span>
        {CONTENT_TAGS.map((tag) => (
          <button
            key={tag.value}
            onClick={() => insertTag(tag.value)}
            disabled={disabled}
            title={tag.desc}
            className="px-3 py-1 bg-white border border-slate-200 rounded-full text-xs font-medium text-slate-700 hover:border-indigo-400 hover:text-indigo-600 transition-colors disabled:opacity-50 shadow-sm"
          >
            {tag.label}
          </button>
        ))}
      </div>

      {/* Text Area */}
      <div className="flex-grow p-4 relative">
        <textarea
          ref={textareaRef}
          value={text}
          onChange={(e) => setText(e.target.value)}
          disabled={disabled}
          placeholder="Escriu aquí el text que vols convertir a veu..."
          className="w-full h-full resize-none outline-none text-slate-700 text-lg leading-relaxed bg-transparent placeholder-slate-300"
          spellCheck={false}
        />
        <div className="absolute bottom-4 right-4 text-xs text-slate-400 pointer-events-none">
          {text.length} caràcters
        </div>
      </div>

      {/* Action Bar */}
      <div className="p-4 border-t border-slate-200 bg-slate-50 flex justify-end">
        <button
          onClick={onGenerate}
          disabled={disabled || !text.trim()}
          className={`
            px-6 py-3 rounded-xl font-bold text-white shadow-lg transition-all flex items-center gap-2
            ${disabled || !text.trim() 
              ? 'bg-slate-400 cursor-not-allowed' 
              : 'bg-indigo-600 hover:bg-indigo-700 hover:shadow-indigo-500/30 active:scale-95'}
          `}
        >
          {isGenerating ? (
            <>
              <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Generant...
            </>
          ) : (
            <>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z"></path></svg>
              Generar Veu
            </>
          )}
        </button>
      </div>
    </div>
  );
};

export default InputArea;