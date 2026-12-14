import React, { useEffect, useState } from 'react';
import { LegacyEntry } from '../../types';
import { Mail, Sparkles, ChefHat, Trash2, Lock, Plus } from 'lucide-react';

/**
 * FateLegacy – Örökségem (docs/dizajnterv.md) egyszerű működő alapváltozat:
 * személyes levelek, életbölcsességek, családi receptek localStorage-ban.
 * Videó-/hangüzenet és örökös-jogosultságkezelés még nincs (dokumentálva).
 */
const STORAGE_KEY = 'fatebook_legacy';

const KIND_LABELS: Record<LegacyEntry['kind'], { label: string; icon: React.ReactNode }> = {
  level: { label: 'Személyes levél', icon: <Mail className="w-4 h-4" /> },
  bolcsesseg: { label: 'Életbölcsesség', icon: <Sparkles className="w-4 h-4" /> },
  recept: { label: 'Családi recept', icon: <ChefHat className="w-4 h-4" /> },
};

const loadEntries = (): LegacyEntry[] => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? (JSON.parse(saved) as LegacyEntry[]) : [];
  } catch {
    return [];
  }
};

export const FateLegacy: React.FC<{ userName: string }> = ({ userName }) => {
  const [entries, setEntries] = useState<LegacyEntry[]>(loadEntries);
  const [kind, setKind] = useState<LegacyEntry['kind']>('level');
  const [title, setTitle] = useState('');
  const [recipient, setRecipient] = useState('');
  const [text, setText] = useState('');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
    } catch {
      /* localStorage nem elérhető */
    }
  }, [entries]);

  const addEntry = () => {
    if (!title.trim() || !text.trim()) {
      setError('Adj címet és szöveget a bejegyzésnek, hogy később is tudd, miről szól.');
      return;
    }
    setError(null);
    setEntries((prev) => [
      {
        id: `legacy-${Date.now()}`,
        kind,
        title: title.trim(),
        recipient: recipient.trim(),
        text: text.trim(),
        createdAt: new Date().toISOString().split('T')[0],
      },
      ...prev,
    ]);
    setTitle('');
    setRecipient('');
    setText('');
  };

  const removeEntry = (id: string) => setEntries((prev) => prev.filter((e) => e.id !== id));

  return (
    <div className="flex-1 flex flex-col space-y-5 max-w-4xl mx-auto w-full pb-24 select-none">
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 sm:p-6 shadow-sm">
        <div className="flex items-start gap-3">
          <div
            className="w-12 h-12 rounded-full flex items-center justify-center shrink-0"
            style={{ background: '#85474D', color: '#FFFCF5' }}
          >
            <Lock className="w-6 h-6" />
          </div>
          <div>
            <h2 className="font-display text-2xl font-bold">Örökségem</h2>
            <p className="text-slate-400 text-sm sm:text-base mt-1 leading-relaxed">
              {userName.split(' ')[0]}, itt őrizheted azokat a leveleket, bölcsességeket és recepteket,
              amelyeket egyszer a szeretteidnek szeretnél átadni. A zárt emlék ládád csak a te
              böngésződben él, senki más nem látja.
            </p>
          </div>
        </div>
      </div>

      {/* Új bejegyzés */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 sm:p-6 shadow-sm space-y-4">
        <h3 className="font-display text-lg font-bold">Új bejegyzés a ládába</h3>
        <div className="flex flex-wrap gap-2">
          {(Object.keys(KIND_LABELS) as LegacyEntry['kind'][]).map((k) => (
            <button
              key={k}
              onClick={() => setKind(k)}
              className={`px-4 rounded-[14px] text-sm font-semibold flex items-center gap-2 border transition ${
                kind === k
                  ? 'text-[#FFFCF5] border-transparent'
                  : 'bg-slate-950 text-slate-300 border-slate-800 hover:border-slate-700'
              }`}
              style={kind === k ? { background: '#85474D' } : undefined}
            >
              {KIND_LABELS[k].icon}
              {KIND_LABELS[k].label}
            </button>
          ))}
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Cím, pl. Levél az unokámnak"
            className="bg-slate-950 border border-slate-800 rounded-[14px] px-4 py-3 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-amber-500 transition min-h-[52px]"
          />
          <input
            value={recipient}
            onChange={(e) => setRecipient(e.target.value)}
            placeholder="Kinek szól? (nem kötelező)"
            className="bg-slate-950 border border-slate-800 rounded-[14px] px-4 py-3 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-amber-500 transition min-h-[52px]"
          />
        </div>
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={5}
          placeholder="Írd le nyugodtan, a saját szavaiddal…"
          className="w-full bg-slate-950 border border-slate-800 rounded-[14px] px-4 py-3 font-book text-slate-100 placeholder-slate-500 focus:outline-none focus:border-amber-500 transition leading-relaxed"
        />
        {error && <p className="text-sm font-semibold text-rose-400">{error}</p>}
        <button onClick={addEntry} className="btn-primary px-6 flex items-center gap-2">
          <Plus className="w-5 h-5" />
          <span>Beteszem a ládába</span>
        </button>
      </div>

      {/* Bejegyzések */}
      {entries.length === 0 ? (
        <div className="bg-slate-900 border border-dashed border-slate-700 rounded-xl p-8 text-center">
          <p className="font-hand text-2xl text-slate-300">A ládád még üres.</p>
          <p className="text-slate-400 text-sm mt-2">
            Kezdd egy rövid levéllel vagy egy családi recepttel – később bármikor kiegészítheted.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {entries.map((entry) => (
            <article key={entry.id} className="envelope-letter rounded-xl p-5 sm:p-6 relative">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider flex items-center gap-1.5" style={{ color: '#85474D' }}>
                    {KIND_LABELS[entry.kind].icon}
                    {KIND_LABELS[entry.kind].label}
                    {entry.recipient && <span className="normal-case tracking-normal">· {entry.recipient} részére</span>}
                  </p>
                  <h3 className="font-display text-xl font-bold mt-1" style={{ color: '#243D35' }}>
                    {entry.title}
                  </h3>
                  <p className="text-xs mt-0.5" style={{ color: '#8a8f85' }}>
                    {entry.createdAt}
                  </p>
                </div>
                <button
                  onClick={() => removeEntry(entry.id)}
                  className="w-12 h-12 flex items-center justify-center rounded-full text-[#85474D] hover:bg-[#f7ecec] transition shrink-0"
                  title="Bejegyzés törlése"
                  aria-label={`„${entry.title}” törlése`}
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
              <p className="font-book text-base leading-relaxed mt-3 whitespace-pre-wrap" style={{ color: '#292D2B' }}>
                {entry.text}
              </p>
            </article>
          ))}
        </div>
      )}
    </div>
  );
};

export default FateLegacy;
