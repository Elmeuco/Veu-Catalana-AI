import React from 'react';
import { HistoryItem, AVAILABLE_VOICES } from '../types';
import { formatDate } from '../utils';

interface HistoryListProps {
  history: HistoryItem[];
  currentPlayingId: string | null;
  onPlay: (item: HistoryItem) => void;
  onStop: () => void;
}

const HistoryList: React.FC<HistoryListProps> = ({ history, currentPlayingId, onPlay, onStop }) => {
  if (history.length === 0) {
    return (
      <div className="text-center py-12 bg-white rounded-2xl border border-slate-200 border-dashed">
        <svg className="w-12 h-12 text-slate-300 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
        <p className="text-slate-500 text-sm">Encara no hi ha historial de generacions.</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col h-full">
      <div className="p-4 border-b border-slate-200 bg-slate-50">
         <h3 className="font-bold text-slate-700 flex items-center gap-2">
           <svg className="w-4 h-4 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
           Historial Recent
         </h3>
      </div>
      <div className="overflow-y-auto p-4 space-y-3 flex-grow">
        {history.map((item) => {
          const isPlaying = currentPlayingId === item.id;
          const voiceName = AVAILABLE_VOICES.find(v => v.id === item.settings.voiceId)?.name || 'Desconeguda';

          return (
            <div key={item.id} className="group p-4 rounded-xl border border-slate-100 bg-white hover:border-indigo-100 hover:shadow-md transition-all">
              <div className="flex justify-between items-start mb-2">
                <div>
                   <span className="inline-block px-2 py-0.5 rounded text-[10px] font-bold tracking-wide uppercase text-indigo-600 bg-indigo-50 mb-1">
                     {voiceName}
                   </span>
                   <p className="text-sm text-slate-800 line-clamp-2 font-medium leading-snug" title={item.text}>
                     "{item.text}"
                   </p>
                </div>
                <div className="text-[10px] text-slate-400 whitespace-nowrap ml-2">
                  {formatDate(item.timestamp)}
                </div>
              </div>
              
              <div className="flex items-center justify-between mt-3 pt-3 border-t border-slate-50">
                <div className="flex gap-2 text-[10px] text-slate-500">
                   <span className="bg-slate-100 px-1.5 py-0.5 rounded">{item.settings.accent}</span>
                   <span className="bg-slate-100 px-1.5 py-0.5 rounded">{item.settings.style}</span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => isPlaying ? onStop() : onPlay(item)}
                    className={`
                      w-8 h-8 rounded-full flex items-center justify-center transition-colors
                      ${isPlaying ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-indigo-100 hover:text-indigo-600'}
                    `}
                  >
                    {isPlaying ? (
                      <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24"><rect x="6" y="4" width="4" height="16"></rect><rect x="14" y="4" width="4" height="16"></rect></svg>
                    ) : (
                      <svg className="w-3 h-3 ml-0.5" fill="currentColor" viewBox="0 0 24 24"><path d="M5 3l14 9-14 9V3z"></path></svg>
                    )}
                  </button>
                  
                  <a
                    href={item.audioUrl}
                    download={`veu-catalana-${item.id}.wav`}
                    className="w-8 h-8 rounded-full flex items-center justify-center bg-slate-100 text-slate-600 hover:bg-green-100 hover:text-green-600 transition-colors"
                    title="Descarregar WAV"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path></svg>
                  </a>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default HistoryList;