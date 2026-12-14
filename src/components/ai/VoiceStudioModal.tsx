import React, { useState, useEffect } from 'react';
import { X, Pause, Play, Check, Mic } from 'lucide-react';

interface VoiceStudioModalProps {
  isOpen: boolean;
  onClose: () => void;
  onFinishSession: (transcript: string, durationSeconds: number) => void;
}

export const VoiceStudioModal: React.FC<VoiceStudioModalProps> = ({
  isOpen,
  onClose,
  onFinishSession,
}) => {
  const [isPaused, setIsPaused] = useState(false);
  const [seconds, setSeconds] = useState(168); // 02:48 default
  const [liveTranscript, setLiveTranscript] = useState(
    '„...és akkor Apa beindította a motort, de a hűtővíz azonnal gőzölni kezdett. Mindenki nevetett, csak a nagymama csóválta a fejét a hátsó ülésen a dinnyés kosarak mellett...”'
  );

  useEffect(() => {
    if (!isOpen || isPaused) return;
    const interval = setInterval(() => {
      setSeconds((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [isOpen, isPaused]);

  if (!isOpen) return null;

  const minutes = Math.floor(seconds / 60);
  const remainingSecs = seconds % 60;
  const formattedTime = `${String(minutes).padStart(2, '0')}:${String(remainingSecs).padStart(2, '0')}`;

  const handleFinish = () => {
    onFinishSession(liveTranscript, seconds);
  };

  return (
    <div className="fixed inset-0 z-50 flex flex-col justify-between p-6 sm:p-12 animate-fadeIn select-none" style={{ background: 'radial-gradient(ellipse at 50% 42%, #2e4a41 0%, #243D35 58%, #16261f 100%)', color: '#FFFCF5' }}>
      
      {/* Top Voice Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-3.5 h-3.5 rounded-full bg-red-500 animate-ping"></div>
          <span className="text-xs uppercase font-extrabold tracking-widest text-[#e9dfca]">
            Élő Hangalapú Mesélés • Voice Activity Detection (VAD)
          </span>
        </div>
        
        <button
          onClick={onClose}
          className="text-[#e9dfca] hover:text-[#FFFCF5] p-2 rounded-lg bg-[#FFFCF5]/10 border border-[#C4A46C]/40 transition"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Middle Waveform, Timer & Live Speech-to-Text Transcript */}
      <div className="max-w-2xl mx-auto w-full text-center my-auto flex flex-col items-center">

        {/* Nagy arany mikrofon körkörös hanghullámokkal */}
        <div className="relative w-28 h-28 my-4">
          {!isPaused && <span className="voice-ring" aria-hidden="true" />}
          {!isPaused && <span className="voice-ring delay" aria-hidden="true" />}
          <div
            className="absolute inset-0 rounded-full flex items-center justify-center shadow-2xl"
            style={{ background: 'radial-gradient(circle at 35% 30%, #dbc08a 0%, #C4A46C 55%, #a8894f 100%)', color: '#1a2e28' }}
          >
            <Mic className="w-12 h-12" />
          </div>
        </div>

        {/* Animated Waveform Bars */}
        <div className="flex items-center justify-center space-x-2.5 h-20 my-6">
          <div className={`wave-bar w-2 bg-[#C4A46C] rounded-full ${isPaused ? 'h-2 !animation-none' : ''}`}></div>
          <div className={`wave-bar w-2 bg-[#C4A46C] rounded-full ${isPaused ? 'h-2 !animation-none' : ''}`}></div>
          <div className={`wave-bar w-2 bg-[#C4A46C] rounded-full ${isPaused ? 'h-2 !animation-none' : ''}`}></div>
          <div className={`wave-bar w-2 bg-[#C4A46C] rounded-full ${isPaused ? 'h-2 !animation-none' : ''}`}></div>
          <div className={`wave-bar w-2 bg-[#C4A46C] rounded-full ${isPaused ? 'h-2 !animation-none' : ''}`}></div>
          <div className={`wave-bar w-2 bg-[#C4A46C] rounded-full ${isPaused ? 'h-2 !animation-none' : ''}`}></div>
          <div className={`wave-bar w-2 bg-[#C4A46C] rounded-full ${isPaused ? 'h-2 !animation-none' : ''}`}></div>
        </div>

        {/* Big Live Elapsed Timer */}
        <div className="text-4xl sm:text-5xl font-mono font-black text-[#FFFCF5] tracking-widest my-2">
          {formattedTime}
        </div>

        {/* Live Streaming Speech-to-Text Transcript */}
        <div className="bg-[#FFFCF5]/10 border border-[#C4A46C]/40 rounded-2xl p-6 text-[#e9dfca] text-sm sm:text-base leading-relaxed max-w-xl text-left shadow-2xl mt-4 w-full">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[#e9dfca] text-xs font-black uppercase tracking-wider">
              Élő Átirat (Speech-to-Text):
            </span>
            <span className="text-[10px] bg-emerald-950 text-emerald-300 border border-emerald-800 px-2 py-0.5 rounded font-bold">
              Hangfelismerés aktív
            </span>
          </div>
          
          <p className="font-serif italic text-[#e9dfca]">
            {liveTranscript}
            <span className="inline-block w-2 h-4 bg-rose-500 ml-1.5 animate-pulse align-middle"></span>
          </p>
        </div>

        <p className="text-xs text-[#e9dfca] mt-4 max-w-md">
          „Te csak mesélj. Az AI csendben figyel, és csak természetes, hosszabb szünetekben kérdez tovább.”
        </p>

      </div>

      {/* Bottom Voice Controls */}
      <div className="max-w-md mx-auto w-full flex items-center justify-center space-x-4">
        <button
          onClick={() => setIsPaused(!isPaused)}
          className="px-6 py-3.5 rounded-full bg-[#FFFCF5]/15 hover:bg-slate-700 text-[#FFFCF5] font-bold text-xs border border-[#C4A46C]/40 transition flex items-center space-x-2 shadow-lg active:scale-95"
        >
          {isPaused ? <Play className="w-4 h-4 text-emerald-400" /> : <Pause className="w-4 h-4 text-amber-400" />}
          <span>{isPaused ? 'Mesélés Folytatása' : 'Szüneteltetés'}</span>
        </button>

        <button
          onClick={handleFinish}
          className="px-7 py-3.5 rounded-full bg-rose-600 hover:bg-rose-500 text-[#FFFCF5] font-black text-xs shadow-xl shadow-rose-900/40 transition flex items-center space-x-2 active:scale-95"
        >
          <Check className="w-4 h-4" />
          <span>Befejezés & Fejezet Készítése</span>
        </button>
      </div>

    </div>
  );
};
