import React, { useState, useRef, useEffect } from 'react';
import { ChatMessage, AiPersona, UserProfile } from '../../types';
import { Mic, Send, Camera, Paperclip, Sparkles, BookOpen, AlertCircle, Volume2, Star, Clock, MoreHorizontal } from 'lucide-react';

interface FateAiChatProps {
  user: UserProfile;
  messages: ChatMessage[];
  onSendMessage: (text: string) => void;
  openVoiceModal: () => void;
  openChapterWizard: () => void;
  openCorrectionModal: () => void;
  onSelectPersona: (persona: AiPersona) => void;
}

export const FateAiChat: React.FC<FateAiChatProps> = ({
  user,
  messages,
  onSendMessage,
  openVoiceModal,
  openChapterWizard,
  openCorrectionModal,
  onSelectPersona,
}) => {
  const [inputText, setInputText] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = () => {
    if (!inputText.trim()) return;
    onSendMessage(inputText.trim());
    setInputText('');
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSend();
    }
  };

  // Karakterek a dizájnterv szerint: saját szín és jelmondat, monogram-medállal
  const personaDescriptions: Record<AiPersona, { name: string; desc: string; motto: string; color: string }> = {
    biographer: { name: 'Életrajzíró', desc: 'Precíz, kronologikus, tiszteletteljes', motto: 'Minden részlet számít', color: '#243D35' },
    friend: { name: 'Barát', desc: 'Melegszívű, közvetlen, bátorító', motto: 'Mesélj, figyelek', color: '#7d9279' },
    reporter: { name: 'Riporter', desc: 'Kíváncsi, a belső okokat kutatja', motto: 'Mi történt valójában?', color: '#607D8B' },
    hunter: { name: 'Emlékvadász', desc: 'Illatok, ízek, elfeledett részletek', motto: 'A múlt még tartogat kincseket', color: '#795548' },
    humorist: { name: 'Humorista', desc: 'Vidám, anekdotikus, önironikus', motto: 'Minden történetben van valami vicces', color: '#c9a227' },
    writer: { name: 'Író', desc: 'Gazdag szókincs, irodalmi metaforák', motto: 'A szavaidból történet születik', color: '#85474D' },
  };
  const persona = personaDescriptions[user.aiPersona];
  const [starred, setStarred] = useState<Set<string>>(new Set());
  const toggleStar = (id: string) =>
    setStarred((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  const quickModes = [
    { label: '☀️ Mai napom', text: 'Mesélek a mai napomról és a gondolataimról.' },
    { label: '🚗 Egy fontos emlék', text: 'Emlékezzünk az első autómra, az öreg Opelre!' },
    { label: '👤 Egy ember', text: 'Mesélni szeretnék egy számomra meghatározó emberről.' },
    { label: '🎲 Lepj meg', text: 'Lepj meg egy régi kérdéssel az ifjúkoromból!' },
    { label: '😂 Vicces sztori', text: 'Van egy nagyon mulatságos balatoni történetem.' },
    { label: '✨ Szabad mesélés', text: 'Csak hallgass meg, csapongani szeretnék az emlékek között.' },
  ];

  return (
    <div className="flex-1 flex flex-col space-y-4 max-w-4xl mx-auto w-full pb-20 select-none">
      
      {/* 1. Personality Selector & Chapter Trigger Header */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-3.5 flex flex-wrap items-center justify-between gap-3 shadow-md">
        <div className="flex items-center space-x-3">
          <span
            className="w-12 h-12 rounded-full flex items-center justify-center font-display font-bold text-lg shrink-0"
            style={{ background: persona.color, color: '#FFFCF5', border: '2px solid #C4A46C' }}
            aria-hidden="true"
          >
            {persona.name.charAt(0)}
          </span>
          <span className="hidden sm:block">
            <span className="block font-display font-bold text-slate-100 leading-tight">{user.aiName}</span>
            <span className="block font-book italic text-sm text-slate-400 leading-tight">„{persona.motto}”</span>
          </span>
          <select
            value={user.aiPersona}
            onChange={(e) => onSelectPersona(e.target.value as AiPersona)}
            className="bg-slate-800 border border-slate-700 text-white rounded-md px-3 py-1.5 text-xs font-bold focus:outline-none focus:border-blue-500 cursor-pointer shadow-inner"
          >
            {Object.entries(personaDescriptions).map(([key, value]) => (
              <option key={key} value={key}>
                {value.name} – {value.motto}
              </option>
            ))}
          </select>
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={openVoiceModal}
            className="bg-blue-600 hover:bg-blue-500 text-[#FFFCF5] px-3 py-1.5 rounded-md text-xs font-bold flex items-center space-x-1.5 shadow transition active:scale-95"
          >
            <Mic className="w-3.5 h-3.5 text-red-300 animate-pulse" />
            <span>Hangos Mesélés Mód</span>
          </button>
          
          <button
            onClick={openChapterWizard}
            className="bg-rose-700 hover:bg-rose-600 text-[#FFFCF5] px-3 py-1.5 rounded-md text-xs font-bold transition flex items-center space-x-1.5 shadow active:scale-95"
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>Fejezet Készítése</span>
          </button>
        </div>
      </div>

      {/* 2. Quick Storytelling Mode Chips */}
      <div className="flex items-center space-x-2 overflow-x-auto pb-1 text-xs no-scrollbar">
        <span className="text-slate-400 text-[11px] font-bold shrink-0">Gyors indítás:</span>
        {quickModes.map((chip, idx) => (
          <button
            key={idx}
            onClick={() => onSendMessage(chip.text)}
            className="px-3 py-1 bg-slate-800/90 hover:bg-slate-700 text-slate-200 rounded-full border border-slate-700/80 shrink-0 font-medium transition active:scale-95"
          >
            {chip.label}
          </button>
        ))}
      </div>

      {/* 3. Messenger-like Chat Message Stream */}
      <div className="flex-1 bg-slate-900/90 border border-slate-800 rounded-xl p-4 sm:p-5 overflow-y-auto space-y-4 min-h-[420px] max-h-[580px] shadow-inner">
        {messages.map((msg) => {
          const isUser = msg.sender === 'user';
          return (
            <div
              key={msg.id}
              className={`flex items-start space-x-3 ${isUser ? 'justify-end' : 'justify-start'}`}
            >
              {!isUser && (
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center font-display font-bold shrink-0 shadow"
                  style={{ background: persona.color, color: '#FFFCF5', border: '2px solid #C4A46C' }}
                  aria-hidden="true"
                >
                  {persona.name.charAt(0)}
                </div>
              )}

              <div className={`flex-1 max-w-xl flex flex-col ${isUser ? 'items-end' : 'items-start'}`}>
                <div className="flex items-center space-x-2 mb-1">
                  <span className={`text-xs font-bold ${isUser ? 'text-rose-300' : 'text-blue-300'}`}>
                    {isUser ? user.name : user.aiName}
                  </span>
                  <span className="text-[10px] text-slate-500">{msg.timestamp}</span>
                  {msg.audioDurationSeconds && (
                    <span className="text-[10px] bg-slate-800 text-slate-300 px-1.5 py-0.5 rounded flex items-center space-x-1">
                      <Volume2 className="w-3 h-3 text-red-400" />
                      <span>{msg.audioDurationSeconds} mp hang</span>
                    </span>
                  )}
                </div>

                <div
                  className={`text-base p-4 rounded-[20px] leading-relaxed shadow-sm ${
                    isUser ? 'rounded-tr-md' : 'font-book rounded-tl-md border'
                  }`}
                  style={
                    isUser
                      ? { background: '#243D35', color: '#FFFCF5' }
                      : { background: '#F5EFE3', color: '#292D2B', borderColor: '#ddd0b8' }
                  }
                >
                  {msg.text}
                </div>
                <button
                  onClick={() => toggleStar(msg.id)}
                  className="mt-1.5 flex items-center gap-1.5 text-xs font-semibold text-slate-400 hover:text-amber-600 transition px-2"
                  title="Fontos emlék megjelölése"
                  aria-pressed={starred.has(msg.id)}
                >
                  <Star
                    className="w-4 h-4"
                    style={starred.has(msg.id) ? { color: '#C4A46C', fill: '#C4A46C' } : undefined}
                  />
                  {starred.has(msg.id) ? 'Fontos emlék' : 'Megjelölöm fontosnak'}
                </button>

                {/* Extracted Entities In-line badge (FateMemory Graph Integration) */}
                {msg.extractedEntities && msg.extractedEntities.length > 0 && (
                  <div className="mt-2 bg-slate-950/90 border border-slate-800 rounded-lg p-2.5 text-xs flex flex-wrap items-center justify-between gap-2 w-full">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="font-bold flex items-center space-x-1" style={{ color: '#a8894f' }}>
                        <Sparkles className="w-4 h-4" />
                        <span>Új emléket fedeztünk fel:</span>
                      </span>
                      {msg.extractedEntities.map((ent, i) => (
                        <span key={i} className="bg-slate-800 text-slate-300 px-2 py-0.5 rounded text-[11px] font-medium">
                          {ent}
                        </span>
                      ))}
                    </div>

                    <button
                      onClick={openCorrectionModal}
                      className="text-slate-400 hover:text-amber-300 underline text-[11px] flex items-center space-x-1 ml-auto"
                    >
                      <AlertCircle className="w-3 h-3 text-amber-400" />
                      <span>Pontosítás</span>
                    </button>
                  </div>
                )}
              </div>

              {isUser && (
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center font-display font-bold shrink-0 shadow"
                  style={{ background: '#795548', color: '#FFFCF5', border: '2px solid #C4A46C' }}
                  aria-hidden="true"
                >
                  {user.name.charAt(0)}
                </div>
              )}
            </div>
          );
        })}
        <div ref={messagesEndRef} />
      </div>

      {/* 4. Chat Input Bar */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-2 sm:p-2.5 flex items-center space-x-2 shadow-lg">
        <button
          onClick={() => alert('Fotó csatolása: tölts fel egy régi fotót, és az AI azonnal felteszi a kontextuális kérdéseket!')}
          title="Kamera / fénykép csatolása"
          aria-label="Kamera / fénykép csatolása"
          className="w-12 h-12 flex items-center justify-center text-slate-400 hover:text-slate-200 hover:bg-slate-800 rounded-[14px] transition shrink-0"
        >
          <Camera className="w-5 h-5" />
        </button>

        <button
          onClick={() => alert('Dokumentum csatolása: levél, kézirat vagy újságkivágás is az archívum része lehet.')}
          title="Gemkapocs – dokumentum csatolása"
          aria-label="Dokumentum csatolása"
          className="hidden sm:flex w-12 h-12 items-center justify-center text-slate-400 hover:text-slate-200 hover:bg-slate-800 rounded-[14px] transition shrink-0"
        >
          <Paperclip className="w-5 h-5" />
        </button>

        <button
          onClick={openVoiceModal}
          title="Mikrofon – hangalapú mesélés"
          aria-label="Mikrofon – hangalapú mesélés"
          className="w-12 h-12 flex items-center justify-center rounded-[14px] transition shrink-0"
          style={{ color: '#a8894f' }}
        >
          <Mic className="w-5 h-5" />
        </button>

        <button
          onClick={openChapterWizard}
          title="Könyv – fejezet készítése a beszélgetésből"
          aria-label="Fejezet készítése"
          className="hidden sm:flex w-12 h-12 items-center justify-center text-slate-400 hover:text-slate-200 hover:bg-slate-800 rounded-[14px] transition shrink-0"
        >
          <BookOpen className="w-5 h-5" />
        </button>

        <button
          onClick={() =>
            setInputText((prev) => `${prev}${prev ? ' ' : ''}(${new Date().toLocaleDateString('hu-HU')}) `)
          }
          title="Óra – mai dátum beszúrása"
          aria-label="Mai dátum beszúrása"
          className="hidden md:flex w-12 h-12 items-center justify-center text-slate-400 hover:text-slate-200 hover:bg-slate-800 rounded-[14px] transition shrink-0"
        >
          <Clock className="w-5 h-5" />
        </button>

        <button
          onClick={openCorrectionModal}
          title="Továbbiak – korrekció az emlékeimen"
          aria-label="Továbbiak"
          className="hidden md:flex w-12 h-12 items-center justify-center text-slate-400 hover:text-slate-200 hover:bg-slate-800 rounded-[14px] transition shrink-0"
        >
          <MoreHorizontal className="w-5 h-5" />
        </button>

        <input
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Írj vagy mesélj az emlékeidről..."
          className="flex-1 bg-slate-950 border border-slate-800 rounded-lg px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 transition"
        />

        <button
          onClick={handleSend}
          className="btn-primary px-5 text-sm flex items-center gap-2 shrink-0"
        >
          <span>Küldés</span>
          <Send className="w-3.5 h-3.5" />
        </button>
      </div>

    </div>
  );
};
