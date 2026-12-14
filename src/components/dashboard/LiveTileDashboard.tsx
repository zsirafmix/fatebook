import React, { useMemo, useState } from 'react';
import { ActiveTab, UserProfile, BookChapter, FateEntity, BoardStory } from '../../types';
import {
  MessageSquare, BookOpen, Pin, Clock, Users, Image as ImageIcon, Mic,
  AlertTriangle, Search, CheckCircle2, Lock, Printer, Settings, Mail,
  Camera, PenLine, RefreshCw, Bell,
} from 'lucide-react';
import { FateBookMark } from '../brand/FateBookLogo';

interface LiveTileDashboardProps {
  user: UserProfile;
  chapters: BookChapter[];
  entities: FateEntity[];
  boardStories: BoardStory[];
  contradictionsCount: number;
  setActiveTab: (tab: ActiveTab) => void;
  openVoiceModal: () => void;
  openContradictionModal: () => void;
  onSearch: (query: string) => void;
  onAskDailyQuestion: () => void;
  onOpenPrintWizard?: () => void;
}

const DAILY_QUESTIONS = [
  'Ki volt a legmeghatározóbb tanárod a fiatalkorodban, és melyik mondatára emlékszel máig?',
  'Mi a legelső dolog, amire a gyermekkorodból emlékszel? Egy ház, egy játék, egy illat?',
  'Melyik utazásod változtatta meg legjobban a gondolkodásodat?',
  'Kinek a hangját hallod még ma is a fejedben, és mit mond?',
  'Mi volt az első munkahelyed, és mire tanított meg?',
  'Melyik családi ünnepre emlékszel legszívesebben?',
  'Volt olyan pillanat, amikor majdnem másképp alakult az életed?',
];

const greetingForHour = (hour: number): string => {
  if (hour < 5) return 'Szép éjszakát';
  if (hour < 9) return 'Jó reggelt';
  if (hour < 18) return 'Szép napot';
  if (hour < 22) return 'Szép estét';
  return 'Szép éjszakát';
};

/**
 * FateHome kezdőképernyő a dizájnterv szerint: személyre szabott üdvözlés,
 * a terv színeivel készült csempék, Mai kérdés levélként, valós statisztika.
 */
export const LiveTileDashboard: React.FC<LiveTileDashboardProps> = ({
  user,
  chapters,
  entities,
  boardStories,
  contradictionsCount,
  setActiveTab,
  openVoiceModal,
  openContradictionModal,
  onSearch,
  onAskDailyQuestion,
  onOpenPrintWizard,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [questionIndex, setQuestionIndex] = useState(() => new Date().getDate() % DAILY_QUESTIONS.length);
  const [dailyDismissed, setDailyDismissed] = useState(() => {
    try {
      return localStorage.getItem('fatebook_daily_dismissed') === new Date().toISOString().split('T')[0];
    } catch {
      return false;
    }
  });

  const hasChapters = chapters.length > 0;
  const latestChapter = hasChapters ? chapters[chapters.length - 1] : null;
  const trendingStory = boardStories[0];
  const people = entities.filter((e) => e.type === 'person');
  const verifiedEntities = entities.filter((e) => e.confidence === 'verified');
  const bookPages = hasChapters ? chapters.length * 12 + 10 : 0;
  const firstName = user.name.split(' ').slice(-1)[0] || user.name;
  const todayLabel = useMemo(
    () => new Date().toLocaleDateString('hu-HU', { year: 'numeric', month: 'long', day: 'numeric', weekday: 'long' }),
    []
  );

  const dismissDaily = () => {
    try {
      localStorage.setItem('fatebook_daily_dismissed', new Date().toISOString().split('T')[0]);
    } catch {
      /* localStorage nem elérhető */
    }
    setDailyDismissed(true);
  };

  const tileBase =
    'metro-tile rounded-[20px] p-5 flex flex-col justify-between text-left w-full min-h-[150px]';
  const tileLabel = 'text-xs uppercase font-extrabold tracking-wider flex items-center gap-2';

  return (
    <div className="flex flex-col space-y-5 pb-24 select-none">
      {/* Üdvözlés */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 sm:p-6 shadow-sm">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="min-w-0">
            <h1 className="font-display text-2xl sm:text-3xl font-bold">
              {greetingForHour(new Date().getHours())}, {firstName}!
            </h1>
            <p className="font-book italic text-slate-400 text-base sm:text-lg mt-1">
              Az életed története ma is folytatódik.
            </p>
            <p className="text-slate-400 text-sm sm:text-base mt-2 leading-relaxed">
              {hasChapters
                ? `„Tegnap ott hagytuk abba, hogy ${latestChapter?.timeBracket}-ben mi történt. Folytassuk innen?”`
                : '„Üdvözlünk a FateBookban! Az életed könyve tiszta lappal indul. Miről mesélnél ma először?”'}
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => setActiveTab('book')}
              className="flex items-center gap-2 px-3 rounded-[14px] border border-slate-800 bg-slate-950 text-slate-300 text-sm font-semibold hover:border-amber-500 transition"
              title="Könyvem haladása"
            >
              <FateBookMark size={24} variant="green" />
              <span>{chapters.length} fejezet · {bookPages} oldal</span>
            </button>
            <button
              onClick={contradictionsCount > 0 ? openContradictionModal : undefined}
              className="w-12 h-12 flex items-center justify-center rounded-full border border-slate-800 bg-slate-950 text-slate-300 hover:border-amber-500 transition relative"
              title={contradictionsCount > 0 ? `${contradictionsCount} ellentmondás feloldásra vár` : 'Nincs értesítés'}
              aria-label="Értesítések"
            >
              <Bell className="w-5 h-5" />
              {contradictionsCount > 0 && (
                <span
                  className="absolute -top-1 -right-1 text-[11px] font-bold rounded-full px-1.5 py-0.5"
                  style={{ background: '#85474D', color: '#FFFCF5' }}
                >
                  {contradictionsCount}
                </span>
              )}
            </button>
            <button
              onClick={() => setActiveTab('settings')}
              className="w-12 h-12 rounded-full flex items-center justify-center font-display font-bold text-lg"
              style={{ background: '#795548', color: '#FFFCF5', border: '2px solid #C4A46C' }}
              title="Profil és beállítások"
              aria-label="Profil és beállítások"
            >
              {user.name.charAt(0)}
            </button>
          </div>
        </div>

        {contradictionsCount > 0 ? (
          <button
            onClick={openContradictionModal}
            className="mt-4 text-sm bg-amber-50 hover:bg-amber-100 text-amber-900 px-4 rounded-[14px] border border-amber-300 transition flex items-center gap-2 font-semibold"
          >
            <AlertTriangle className="w-4 h-4" />
            <span>{contradictionsCount} ellentmondás feloldása az emlékeidben</span>
          </button>
        ) : (
          <p className="mt-4 text-sm text-emerald-700 flex items-center gap-2 font-semibold">
            <CheckCircle2 className="w-4 h-4" />
            Tudásbázis rendben – az emlékeid összhangban vannak.
          </p>
        )}
      </div>

      {/* Mai kérdés – levél borítékból */}
      {!dailyDismissed && (
        <section className="envelope-letter rounded-xl p-5 sm:p-6 relative overflow-hidden" aria-label="Mai kérdés">
          <div
            className="absolute top-0 left-0 right-0 h-2"
            style={{ background: 'repeating-linear-gradient(45deg, #85474D 0 14px, #FFFCF5 14px 28px, #243D35 28px 42px, #FFFCF5 42px 56px)' }}
            aria-hidden="true"
          />
          <div className="flex flex-wrap items-center justify-between gap-2 mt-1">
            <p className="text-xs uppercase font-extrabold tracking-wider flex items-center gap-2" style={{ color: '#a8894f' }}>
              <Mail className="w-4 h-4" />
              Mai kérdés
            </p>
            <p className="text-xs font-medium" style={{ color: '#8a8f85' }}>{todayLabel}</p>
          </div>
          <p className="font-book text-lg sm:text-xl leading-relaxed mt-3" style={{ color: '#243D35' }}>
            „{DAILY_QUESTIONS[questionIndex]}”
          </p>
          <div className="flex flex-wrap gap-2 mt-4">
            <button onClick={openVoiceModal} className="btn-gold px-5 flex items-center gap-2 text-sm">
              <Mic className="w-4 h-4" /> Mesélek róla
            </button>
            <button onClick={onAskDailyQuestion} className="btn-primary px-5 flex items-center gap-2 text-sm">
              <PenLine className="w-4 h-4" /> Leírom
            </button>
            <button
              onClick={() => setActiveTab('ai')}
              className="px-5 rounded-[14px] font-semibold text-sm border transition flex items-center gap-2"
              style={{ borderColor: '#ddd0b8', color: '#243D35', background: 'rgba(255,252,245,0.7)' }}
            >
              <Camera className="w-4 h-4" /> Fotót csatolok
            </button>
            <button
              onClick={() => setQuestionIndex((questionIndex + 1) % DAILY_QUESTIONS.length)}
              className="px-5 rounded-[14px] font-semibold text-sm border transition flex items-center gap-2"
              style={{ borderColor: '#ddd0b8', color: '#5d655f', background: 'rgba(255,252,245,0.7)' }}
            >
              <RefreshCw className="w-4 h-4" /> Másik kérdés
            </button>
            <button
              onClick={dismissDaily}
              className="px-4 rounded-[14px] font-semibold text-sm transition"
              style={{ color: '#8a8f85' }}
            >
              Később
            </button>
          </div>
        </section>
      )}

      {/* Fő csempék a terv színeivel */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* FateAI – mélyzöld */}
        <button
          onClick={() => setActiveTab('ai')}
          className={`${tileBase} lg:col-span-2`}
          style={{ background: 'linear-gradient(145deg, #2e4a41, #243D35)', color: '#FFFCF5' }}
        >
          <span className={tileLabel} style={{ color: '#C4A46C' }}>
            <MessageSquare className="w-5 h-5" /> FateAI · Beszélgessünk
          </span>
          <span className="my-3">
            <span className="font-display text-2xl font-bold block">
              {hasChapters ? '„Miről mesélnél ma?”' : '„Kezdjük el a könyvedet!”'}
            </span>
            <span className="text-sm leading-relaxed block mt-1.5" style={{ color: '#dde7d8' }}>
              {user.aiName} emlékszik a részletekre. Gépelve vagy hanggal is mesélhetsz.
            </span>
          </span>
          <span className="text-sm font-semibold" style={{ color: '#C4A46C' }}>Beszélgetés megnyitása →</span>
        </button>

        {/* Mesélj – arany */}
        <button
          onClick={openVoiceModal}
          className={tileBase}
          style={{ background: 'linear-gradient(145deg, #dbc08a, #C4A46C)', color: '#1a2e28' }}
        >
          <span className={tileLabel}>
            <Mic className="w-5 h-5" /> Mesélj
          </span>
          <span className="font-display text-xl font-bold my-3 block">Csak beszélj, mi leírjuk.</span>
          <span className="text-sm font-semibold">Hangos mesélés indítása →</span>
        </button>

        {/* Könyvem – dióbarna */}
        <button
          onClick={() => setActiveTab('book')}
          className={tileBase}
          style={{ background: 'linear-gradient(145deg, #8d6e63, #5d4037)', color: '#FFFCF5' }}
        >
          <span className={tileLabel} style={{ color: '#e8d5a8' }}>
            <BookOpen className="w-5 h-5" /> Könyvem
          </span>
          <span className="my-3 block">
            <span className="font-display text-3xl font-bold">{chapters.length}</span>
            <span className="text-sm ml-2" style={{ color: '#edddd2' }}>fejezet · {bookPages} oldal</span>
            <span className="text-sm block mt-1 truncate" style={{ color: '#edddd2' }}>
              {latestChapter ? `Legutóbb: „${latestChapter.title}”` : 'Az első fejezeted még rád vár.'}
            </span>
          </span>
          <span className="text-sm font-semibold" style={{ color: '#e8d5a8' }}>Könyvolvasó megnyitása →</span>
        </button>

        {/* Idővonal – palakék */}
        <button
          onClick={() => setActiveTab('timeline')}
          className={tileBase}
          style={{ background: 'linear-gradient(145deg, #7a97a6, #607D8B)', color: '#FFFCF5' }}
        >
          <span className={tileLabel} style={{ color: '#d9e4e9' }}>
            <Clock className="w-5 h-5" /> Idővonal
          </span>
          <span className="font-display text-xl font-bold my-3 block">Az életed arany fonala</span>
          <span className="text-sm font-semibold" style={{ color: '#d9e4e9' }}>Élet-idővonal megnyitása →</span>
        </button>

        {/* Szereplők – zsályazöld */}
        <button
          onClick={() => setActiveTab('memory')}
          className={tileBase}
          style={{ background: 'linear-gradient(145deg, #b7c4ae, #A6B5A0)', color: '#243D35' }}
        >
          <span className={tileLabel}>
            <Users className="w-5 h-5" /> Szereplők
          </span>
          <span className="my-3 block">
            <span className="font-display text-3xl font-bold">{people.length}</span>
            <span className="text-sm ml-2">ember a történetedben</span>
            <span className="text-sm block mt-1 truncate">
              {verifiedEntities.length > 0
                ? verifiedEntities.slice(0, 3).map((e) => e.name).join(', ')
                : 'Még nincs rögzített szereplő.'}
            </span>
          </span>
          <span className="text-sm font-semibold">Szereplőkártyák →</span>
        </button>

        {/* Emlékek – meleg bézs */}
        <button
          onClick={() => setActiveTab('memory')}
          className={tileBase}
          style={{ background: 'linear-gradient(145deg, #f3e8cd, #e8d5a8)', color: '#4a3421', border: '1px solid #ddd0b8' }}
        >
          <span className={tileLabel} style={{ color: '#8a6d3d' }}>
            <ImageIcon className="w-5 h-5" /> Emlékek
          </span>
          <span className="my-3 block">
            <span className="font-display text-3xl font-bold">{entities.length}</span>
            <span className="text-sm ml-2">emlék az archívumban</span>
            <span className="font-hand text-xl block mt-1">fotók, levelek, történetek…</span>
          </span>
          <span className="text-sm font-semibold" style={{ color: '#8a6d3d' }}>Emlékdoboz megnyitása →</span>
        </button>

        {/* FateFamily – erdőzöld */}
        <button
          onClick={() => setActiveTab('family')}
          className={tileBase}
          style={{ background: 'linear-gradient(145deg, #35594a, #243D35)', color: '#FFFCF5' }}
        >
          <span className={tileLabel} style={{ color: '#A6B5A0' }}>
            <Users className="w-5 h-5" /> FateFamily
          </span>
          <span className="font-display text-xl font-bold my-3 block">Egy esemény, több nézőpont</span>
          <span className="text-sm font-semibold" style={{ color: '#A6B5A0' }}>Családi emléktár →</span>
        </button>

        {/* FateBoard – parafa */}
        <button onClick={() => setActiveTab('board')} className={`${tileBase} cork-texture`} style={{ color: '#3e2723' }}>
          <span className={tileLabel}>
            <Pin className="w-5 h-5" /> FateBoard
          </span>
          <span className="my-3 block bg-[#FFFCF5]/90 rounded-[10px] p-3 shadow">
            <span className="text-sm block line-clamp-2">
              {trendingStory
                ? <><strong>{trendingStory.authorPenName}:</strong> „{trendingStory.title}”</>
                : 'Anonim történetek a közösségi parafatáblán.'}
            </span>
          </span>
          <span className="text-sm font-bold">Közösségi parafatábla →</span>
        </button>

        {/* Örökségem – bordó */}
        <button
          onClick={() => setActiveTab('legacy')}
          className={tileBase}
          style={{ background: 'linear-gradient(145deg, #9a5a60, #85474D)', color: '#FFFCF5' }}
        >
          <span className={tileLabel} style={{ color: '#efd9da' }}>
            <Lock className="w-5 h-5" /> Örökségem
          </span>
          <span className="font-display text-xl font-bold my-3 block">Levelek a szeretteidnek</span>
          <span className="text-sm font-semibold" style={{ color: '#efd9da' }}>Zárt emlék láda →</span>
        </button>

        {/* Könyvnyomtatás – sötétbarna */}
        <button
          onClick={() => (onOpenPrintWizard ? onOpenPrintWizard() : setActiveTab('book'))}
          className={tileBase}
          style={{ background: 'linear-gradient(145deg, #4e342e, #2a1a16)', color: '#FFFCF5' }}
        >
          <span className={tileLabel} style={{ color: '#C4A46C' }}>
            <Printer className="w-5 h-5" /> Könyvnyomtatás
          </span>
          <span className="font-display text-xl font-bold my-3 block">Keménytáblás kötet a polcra</span>
          <span className="text-sm font-semibold" style={{ color: '#C4A46C' }}>Nyomtatás és export →</span>
        </button>

        {/* Beállítások – szürke */}
        <button
          onClick={() => setActiveTab('settings')}
          className={tileBase}
          style={{ background: 'linear-gradient(145deg, #e9e9e5, #d8d8d0)', color: '#292D2B', border: '1px solid var(--fb-border)' }}
        >
          <span className={tileLabel} style={{ color: '#5d655f' }}>
            <Settings className="w-5 h-5" /> Beállítások
          </span>
          <span className="font-display text-xl font-bold my-3 block">Téma, betűméret, adatvédelem</span>
          <span className="text-sm font-semibold" style={{ color: '#5d655f' }}>Beállítások megnyitása →</span>
        </button>
      </div>

      {/* Személyes statisztika + keresés */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-sm">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
          {[
            { label: 'Fejezet', value: String(chapters.length) },
            { label: 'Emlék', value: String(entities.length) },
            { label: 'Szereplő', value: String(people.length) },
            { label: 'Könyvoldal', value: String(bookPages) },
          ].map((stat) => (
            <div key={stat.label}>
              <p className="font-display text-3xl font-bold" style={{ color: '#a8894f' }}>{stat.value}</p>
              <p className="text-xs uppercase font-extrabold tracking-wider text-slate-400 mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-1 mt-4 text-sm text-slate-400">
          <span>Rögzített mesélés: <strong className="text-slate-200">{user.totalAudioHours} óra</strong></span>
          <span>Leírt szó: <strong className="text-slate-200">{user.totalWords.toLocaleString('hu-HU')}</strong></span>
        </div>

        <div className="flex items-center gap-2 mt-5 max-w-xl mx-auto">
          <div className="relative flex-1">
            <Search className="w-5 h-5 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') onSearch(searchQuery);
              }}
              placeholder="Keresés az emlékeidben és fejezeteidben…"
              className="w-full bg-slate-950 border border-slate-800 rounded-[14px] pl-11 pr-3 min-h-[52px] text-slate-100 placeholder-slate-500 focus:outline-none focus:border-amber-500 transition"
            />
          </div>
          <button onClick={() => onSearch(searchQuery)} className="btn-primary px-5 text-sm">
            Keresés
          </button>
        </div>
      </div>
    </div>
  );
};
