import React, { useMemo } from 'react';
import { BookChapter, FateEntity } from '../../types';
import { BookOpen, HelpCircle, Sparkles } from 'lucide-react';

/**
 * Idővonal (docs/dizajnterv.md): függőleges arany vonal, események a
 * fejezetekből és a FateMemory entitásokból, kategóriaszínekkel.
 * Bizonytalan dátum szaggatott kerettel, feltáratlan időszak kérdőjellel.
 */
interface FateTimelineProps {
  chapters: BookChapter[];
  entities: FateEntity[];
  onNavigateToAi: () => void;
}

interface TimelineItem {
  id: string;
  year: number | null;
  label: string;
  title: string;
  detail: string;
  color: string;
  uncertain: boolean;
}

const ENTITY_COLORS: Record<FateEntity['type'], string> = {
  person: '#4c6b58', // család – zöld
  place: '#607D8B', // utazás/hely – palakék
  event: '#C4A46C', // fordulópont – arany
  object: '#795548', // emlék – dióbarna
  school: '#c9a227', // iskola – sárga
  job: '#6b7280', // munka – szürke
  era: '#7a627a', // korszak – tompa lila
};

const extractYear = (text?: string): number | null => {
  if (!text) return null;
  const m = text.match(/(1[89]\d{2}|20\d{2})/);
  return m ? parseInt(m[1], 10) : null;
};

export const FateTimeline: React.FC<FateTimelineProps> = ({ chapters, entities, onNavigateToAi }) => {
  const items = useMemo<TimelineItem[]>(() => {
    const fromChapters: TimelineItem[] = chapters.map((ch) => ({
      id: `ch-${ch.id}`,
      year: extractYear(ch.timeBracket) ?? extractYear(ch.createdAt),
      label: ch.timeBracket || ch.createdAt,
      title: ch.title,
      detail: `${ch.volumeName} · ${ch.style}`,
      color: '#85474D',
      uncertain: !extractYear(ch.timeBracket),
    }));
    const fromEntities: TimelineItem[] = entities.map((ent) => ({
      id: `ent-${ent.id}`,
      year: extractYear(ent.relatedYears),
      label: ent.relatedYears || 'Évszám nélkül',
      title: ent.name,
      detail: ent.details,
      color: ENTITY_COLORS[ent.type],
      uncertain: ent.confidence !== 'verified' || !extractYear(ent.relatedYears),
    }));
    return [...fromChapters, ...fromEntities].sort((a, b) => {
      if (a.year === null && b.year === null) return 0;
      if (a.year === null) return 1;
      if (b.year === null) return -1;
      return a.year - b.year;
    });
  }, [chapters, entities]);

  const decades = useMemo(() => {
    const years = items.map((i) => i.year).filter((y): y is number => y !== null);
    if (years.length < 2) return [];
    const min = Math.floor(Math.min(...years) / 10) * 10;
    const max = Math.floor(Math.max(...years) / 10) * 10;
    const gaps: number[] = [];
    for (let d = min; d <= max; d += 10) {
      if (!years.some((y) => y >= d && y < d + 10)) gaps.push(d);
    }
    return gaps;
  }, [items]);

  return (
    <div className="flex-1 flex flex-col space-y-5 max-w-3xl mx-auto w-full pb-24 select-none">
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 sm:p-6 shadow-sm">
        <h2 className="font-display text-2xl font-bold">Idővonalam</h2>
        <p className="text-slate-400 text-sm sm:text-base mt-1 leading-relaxed">
          Az életed eseményei egy arany fonálra fűzve. A szaggatott keret bizonytalan dátumot jelöl –
          mesélj róla, és pontosítjuk együtt.
        </p>
      </div>

      {items.length === 0 ? (
        <div className="bg-slate-900 border border-dashed border-slate-700 rounded-xl p-8 text-center">
          <p className="font-hand text-2xl text-slate-300">Az idővonalad még üres.</p>
          <p className="text-slate-400 text-sm mt-2 mb-5">
            Mesélj az első emlékedről, és megjelenik itt az első pont az arany vonalon.
          </p>
          <button onClick={onNavigateToAi} className="btn-primary px-6 inline-flex items-center gap-2">
            <Sparkles className="w-5 h-5" />
            <span>Mesélek az első emlékemről</span>
          </button>
        </div>
      ) : (
        <div className="relative pl-10 sm:pl-14">
          {/* Függőleges arany vonal */}
          <div
            className="absolute top-2 bottom-2 left-4 sm:left-6 w-[3px] rounded-full"
            style={{ background: 'linear-gradient(180deg, #C4A46C, #a8894f)' }}
            aria-hidden="true"
          />
          <div className="space-y-5">
            {items.map((item) => (
              <div key={item.id} className="relative">
                <span
                  className="absolute -left-10 sm:-left-14 top-5 w-8 h-8 sm:w-12 sm:h-12 rounded-full flex items-center justify-center text-[11px] sm:text-xs font-bold shadow"
                  style={{ background: item.color, color: '#FFFCF5', border: '3px solid var(--fb-bg)' }}
                >
                  {item.year ?? '?'}
                </span>
                <article
                  className="bg-slate-900 rounded-xl p-4 sm:p-5 shadow-sm"
                  style={{
                    border: item.uncertain ? '2px dashed var(--fb-border-strong)' : '1px solid var(--fb-border)',
                  }}
                >
                  <p className="text-xs font-bold uppercase tracking-wider" style={{ color: item.color }}>
                    {item.label}
                    {item.uncertain && <span className="normal-case tracking-normal"> · bizonytalan dátum</span>}
                  </p>
                  <h3 className="font-display text-lg sm:text-xl font-bold mt-1 flex items-center gap-2">
                    {item.id.startsWith('ch-') && <BookOpen className="w-5 h-5 shrink-0" style={{ color: '#C4A46C' }} />}
                    {item.title}
                  </h3>
                  <p className="text-slate-400 text-sm mt-1 leading-relaxed">{item.detail}</p>
                </article>
              </div>
            ))}

            {decades.map((decade) => (
              <div key={`gap-${decade}`} className="relative">
                <span
                  className="absolute -left-10 sm:-left-14 top-4 w-8 h-8 sm:w-12 sm:h-12 rounded-full flex items-center justify-center shadow"
                  style={{ background: 'var(--fb-surface)', color: 'var(--fb-faint)', border: '3px solid var(--fb-bg)' }}
                >
                  <HelpCircle className="w-5 h-5" />
                </span>
                <button
                  onClick={onNavigateToAi}
                  className="w-full text-left bg-slate-950 border border-dashed border-slate-700 rounded-xl p-4 sm:p-5 hover:border-amber-500 transition"
                >
                  <p className="text-sm font-semibold text-slate-300">
                    A {decade}-es évek még feltáratlanok.
                  </p>
                  <p className="text-slate-400 text-sm mt-0.5">Mesélsz erről az időszakról?</p>
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default FateTimeline;
