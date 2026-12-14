import React from 'react';
import { FateTheme, UserProfile } from '../../types';
import { THEMES } from '../../themes';
import { Palette, Type, ShieldCheck, Download, LogOut, User, ShieldAlert } from 'lucide-react';

/**
 * Beállítások és adatvédelem (docs/dizajnterv.md): téma, betűméret,
 * adatvédelmi tájékoztatás, teljes archívum exportja, kijelentkezés.
 */

interface SettingsPanelProps {
  user: UserProfile;
  theme: FateTheme;
  onThemeChange: (theme: FateTheme) => void;
  fontScale: number;
  onFontScaleChange: (scale: number) => void;
  onExportArchive: () => void;
  onLogout: () => void;
  isAdmin?: boolean;
  onOpenAdmin?: () => void;
}

export const SettingsPanel: React.FC<SettingsPanelProps> = ({
  user,
  theme,
  onThemeChange,
  fontScale,
  onFontScaleChange,
  onExportArchive,
  onLogout,
  isAdmin,
  onOpenAdmin,
}) => {
  return (
    <div className="flex-1 flex flex-col space-y-5 max-w-3xl mx-auto w-full pb-24 select-none">
      {/* Profil */}
      <section className="bg-slate-900 border border-slate-800 rounded-xl p-5 sm:p-6 shadow-sm">
        <div className="flex items-center gap-4">
          <div
            className="w-16 h-16 rounded-full flex items-center justify-center text-2xl font-display font-bold shrink-0"
            style={{ background: '#243D35', color: '#C4A46C', border: '2px solid #C4A46C' }}
          >
            {user.name.charAt(0)}
          </div>
          <div className="min-w-0">
            <h2 className="font-display text-2xl font-bold truncate">{user.name}</h2>
            <p className="text-slate-400 text-sm truncate">
              {user.email} · Jelige: {user.penName}
            </p>
            <p className="text-slate-400 text-sm">
              Életrajzíród: {user.aiName} · Csomag: {user.tier}
            </p>
          </div>
        </div>
      </section>

      {/* Megjelenés: téma */}
      <section className="bg-slate-900 border border-slate-800 rounded-xl p-5 sm:p-6 shadow-sm">
        <h3 className="font-display text-lg font-bold flex items-center gap-2">
          <Palette className="w-5 h-5" style={{ color: '#C4A46C' }} />
          Megjelenés – téma
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4">
          {THEMES.map((t) => (
            <button
              key={t.id}
              onClick={() => onThemeChange(t.id)}
              className={`text-left rounded-[14px] p-4 border-2 transition ${
                theme === t.id ? 'border-amber-500 bg-slate-950' : 'border-slate-800 bg-slate-950 hover:border-slate-700'
              }`}
              aria-pressed={theme === t.id}
            >
              <span className="flex gap-1.5 mb-2" aria-hidden="true">
                {t.swatch.map((color) => (
                  <span
                    key={color}
                    className="w-6 h-6 rounded-full border border-slate-700"
                    style={{ background: color }}
                  />
                ))}
              </span>
              <span className="block font-bold text-slate-100">{t.label}</span>
              <span className="block text-sm text-slate-400 mt-0.5">{t.desc}</span>
            </button>
          ))}
        </div>

        <h3 className="font-display text-lg font-bold flex items-center gap-2 mt-7">
          <Type className="w-5 h-5" style={{ color: '#C4A46C' }} />
          Betűméret
        </h3>
        <div className="flex flex-wrap gap-2 mt-3">
          {[
            { value: 1, label: 'Normál (16px)' },
            { value: 1.125, label: 'Nagy (18px)' },
            { value: 1.25, label: 'Extra nagy (20px)' },
            { value: 1.5, label: 'Óriás (24px)' },
          ].map((opt) => (
            <button
              key={opt.value}
              onClick={() => onFontScaleChange(opt.value)}
              className={`px-4 rounded-[14px] text-sm font-semibold border transition ${
                fontScale === opt.value
                  ? 'text-[#FFFCF5] border-transparent'
                  : 'bg-slate-950 text-slate-300 border-slate-800 hover:border-slate-700'
              }`}
              style={fontScale === opt.value ? { background: '#243D35' } : undefined}
              aria-pressed={fontScale === opt.value}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </section>

      {/* Adatvédelem */}
      <section className="bg-slate-900 border border-slate-800 rounded-xl p-5 sm:p-6 shadow-sm">
        <h3 className="font-display text-lg font-bold flex items-center gap-2">
          <ShieldCheck className="w-5 h-5" style={{ color: '#C4A46C' }} />
          Adatvédelem
        </h3>
        <ul className="text-slate-400 text-sm sm:text-base leading-relaxed mt-3 space-y-2 list-disc pl-5">
          <li>Az emlékeid alapértelmezetten <strong className="text-slate-200">privátak</strong>.</li>
          <li>Adataid jelenleg a saját böngésződben (localStorage) tárolódnak, nem kerülnek szerverre.</li>
          <li>A FateBoardra csak az kerül ki, amit te jóváhagysz, anonimizálás után.</li>
          <li>A teljes archívumodat bármikor letöltheted szabványos JSON formátumban.</li>
        </ul>
        <button onClick={onExportArchive} className="btn-gold px-6 mt-5 flex items-center gap-2">
          <Download className="w-5 h-5" />
          <span>Teljes archívum letöltése (JSON)</span>
        </button>
      </section>

      {/* Fiók */}
      <section className="bg-slate-900 border border-slate-800 rounded-xl p-5 sm:p-6 shadow-sm flex flex-wrap gap-3">
        {isAdmin && onOpenAdmin && (
          <button
            onClick={onOpenAdmin}
            className="px-5 rounded-[14px] font-semibold border border-slate-700 bg-slate-950 text-slate-200 hover:border-amber-500 transition flex items-center gap-2"
          >
            <ShieldAlert className="w-5 h-5 text-rose-400" />
            Adminisztrátori vezérlőpult
          </button>
        )}
        <button
          onClick={onLogout}
          className="px-5 rounded-[14px] font-semibold border border-slate-700 bg-slate-950 text-slate-200 hover:border-rose-500 transition flex items-center gap-2"
        >
          <LogOut className="w-5 h-5" />
          Kijelentkezés
        </button>
        <span className="flex items-center gap-2 text-sm text-slate-400 ml-auto">
          <User className="w-4 h-4" />
          {user.name}
        </span>
      </section>
    </div>
  );
};

export default SettingsPanel;
