import React, { useEffect, useMemo, useState } from 'react';
import { BookOpen, Mic, Feather, Users, ArrowRight, X } from 'lucide-react';
import { FateBookLogo, FateBookMark } from '../brand/FateBookLogo';

/**
 * Indítóképernyő + 4 lépéses onboarding (docs/dizajnterv.md).
 * Splash: mélyzöld háttér, arany logó, porszemcsék, vékony arany betöltősáv.
 * Onboarding csak első indításkor (localStorage: fatebook_onboarding_done),
 * bármikor kihagyható.
 */
const STEPS = [
  {
    icon: BookOpen,
    title: 'Minden élet egy történet',
    text: 'A FateBook egy üres könyvvel indul. A lapjait a te emlékeid töltik meg – a gyerekkorodtól a mai napig.',
  },
  {
    icon: Mic,
    title: 'Neked csak mesélned kell',
    text: 'Beszélgess a FateAI-val vagy mesélj hanggal. Nem kell írnod: a szavaidból szöveg, a szövegből emlék lesz.',
  },
  {
    icon: Feather,
    title: 'Az emlékeid fejezetekké válnak',
    text: 'A beszélgetésekből olvasmányos fejezetek születnek. Te hagyod jóvá őket, az eredeti mesélésed sosem vész el.',
  },
  {
    icon: Users,
    title: 'Hagyd örökül a történetedet',
    text: 'Az emlékeid alapértelmezetten privátak. Amit szeretnél, megoszthatsz a családdal – vagy könyvként adhatod tovább.',
  },
];

export const SplashOnboarding: React.FC<{ onDone: () => void }> = ({ onDone }) => {
  const [phase, setPhase] = useState<'splash' | 'onboarding'>('splash');
  const [step, setStep] = useState(0);

  const needsOnboarding = useMemo(() => {
    try {
      return localStorage.getItem('fatebook_onboarding_done') !== 'true';
    } catch {
      return false;
    }
  }, []);

  useEffect(() => {
    const t = setTimeout(() => {
      if (needsOnboarding) setPhase('onboarding');
      else onDone();
    }, 1900);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const finish = () => {
    try {
      localStorage.setItem('fatebook_onboarding_done', 'true');
    } catch {
      /* localStorage nem elérhető */
    }
    onDone();
  };

  const particles = useMemo(
    () =>
      Array.from({ length: 26 }, (_, i) => ({
        left: `${(i * 37) % 100}%`,
        bottom: `${(i * 13) % 30}%`,
        size: 2 + (i % 3),
        duration: `${7 + (i % 6)}s`,
        delay: `${(i % 8) * 0.7}s`,
      })),
    []
  );

  if (phase === 'splash') {
    return (
      <div
        className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden select-none"
        style={{ background: 'radial-gradient(ellipse at 50% 38%, #2e4a41 0%, #243D35 55%, #16261f 100%)' }}
        role="status"
        aria-label="FateBook betöltése"
      >
        {particles.map((p, i) => (
          <span
            key={i}
            className="dust-particle"
            style={{
              left: p.left,
              bottom: p.bottom,
              width: p.size,
              height: p.size,
              animationDuration: p.duration,
              animationDelay: p.delay,
            }}
          />
        ))}
        <div className="page-flip">
          <FateBookLogo size={120} variant="gold" withWordmark />
        </div>
        <div className="mt-10 w-44 h-[3px] rounded-full overflow-hidden" style={{ background: 'rgba(196,164,108,0.25)' }}>
          <div className="splash-bar h-full rounded-full" style={{ background: '#C4A46C' }} />
        </div>
        <p className="mt-4 text-sm" style={{ color: '#A6B5A0' }}>
          Mert minden élet megér egy könyvet.
        </p>
      </div>
    );
  }

  const current = STEPS[step];
  const Icon = current.icon;
  const isLast = step === STEPS.length - 1;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 overflow-y-auto"
      style={{ background: 'radial-gradient(ellipse at 50% 30%, #2e4a41 0%, #243D35 60%, #16261f 100%)' }}
    >
      <div
        className="relative w-full max-w-lg rounded-[20px] p-7 sm:p-10 text-center shadow-2xl animate-fadeIn"
        style={{ background: '#FFFCF5', color: '#292D2B' }}
      >
        <button
          onClick={finish}
          className="absolute top-3 right-3 w-12 h-12 flex items-center justify-center rounded-full text-[#5d655f] hover:bg-[#f5efe3] transition"
          aria-label="Bevezető kihagyása"
          title="Kihagyás"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex justify-center mb-2">
          <FateBookMark size={54} variant="green" />
        </div>
        <p className="text-xs font-bold uppercase tracking-[0.2em]" style={{ color: '#a8894f' }}>
          {String(step + 1).padStart(2, '0')} / {String(STEPS.length).padStart(2, '0')}
        </p>

        <div
          className="mx-auto my-6 w-20 h-20 rounded-full flex items-center justify-center"
          style={{ background: '#f5efe3', border: '1px solid #ddd0b8', color: '#243D35' }}
        >
          <Icon className="w-9 h-9" />
        </div>

        <h2 className="font-display text-2xl sm:text-3xl font-bold" style={{ color: '#243D35' }}>
          {current.title}
        </h2>
        <p className="font-book text-base sm:text-lg leading-relaxed mt-3" style={{ color: '#5d655f' }}>
          {current.text}
        </p>

        <div className="flex justify-center gap-2 mt-7" aria-hidden="true">
          {STEPS.map((_, i) => (
            <span
              key={i}
              className="h-2 rounded-full transition-all"
              style={{
                width: i === step ? 26 : 8,
                background: i === step ? '#C4A46C' : '#ddd0b8',
              }}
            />
          ))}
        </div>

        <div className="flex items-center justify-between gap-3 mt-7">
          <button
            onClick={finish}
            className="px-4 text-sm font-semibold text-[#5d655f] hover:text-[#243D35] transition"
          >
            Kihagyom
          </button>
          <button
            onClick={() => (isLast ? finish() : setStep(step + 1))}
            className="btn-primary px-6 flex items-center gap-2 text-base"
          >
            <span>{isLast ? 'Kezdjük a könyvem' : 'Tovább'}</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default SplashOnboarding;
