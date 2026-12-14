import React from 'react';
import { ActiveTab, FateTheme, UserProfile } from '../types';
import { BookOpen, MessageSquare, Home, Pin, Brain, Users, Mic, Monitor, Smartphone, LogOut, ShieldAlert, Clock, Lock, Settings } from 'lucide-react';
import { FateBookMark } from './brand/FateBookLogo';
import { THEMES } from '../themes';

interface HeaderProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  deviceMode: 'desktop' | 'mobile';
  setDeviceMode: (mode: 'desktop' | 'mobile') => void;
  openVoiceModal: () => void;
  user: UserProfile;
  onLogout: () => void;
  onToggleAdminRole?: () => void;
  theme: FateTheme;
  onThemeChange: (theme: FateTheme) => void;
}

/**
 * Fejléc a dizájnterv szerint: mély erdőzöld navigáció, arany logó
 * (nyitott könyv + életfa), Cormorant Garamond felirat.
 */
export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  deviceMode,
  setDeviceMode,
  openVoiceModal,
  user,
  onLogout,
  onToggleAdminRole,
  theme,
  onThemeChange,
}) => {
  const isAdmin = user.role === 'admin' || user.permissions?.canManageUsers;

  const navItems: { id: ActiveTab; label: string; icon: React.ReactNode }[] = [
    { id: 'dashboard', label: 'Kezdőlap', icon: <Home className="w-4 h-4" /> },
    { id: 'ai', label: 'FateAI', icon: <MessageSquare className="w-4 h-4" /> },
    { id: 'book', label: 'Könyvem', icon: <BookOpen className="w-4 h-4" /> },
    { id: 'timeline', label: 'Idővonal', icon: <Clock className="w-4 h-4" /> },
    { id: 'board', label: 'FateBoard', icon: <Pin className="w-4 h-4" /> },
    { id: 'memory', label: 'Szereplők', icon: <Brain className="w-4 h-4" /> },
    { id: 'family', label: 'FateFamily', icon: <Users className="w-4 h-4" /> },
    { id: 'legacy', label: 'Örökségem', icon: <Lock className="w-4 h-4" /> },
  ];

  if (isAdmin) {
    navItems.push({
      id: 'admin',
      label: 'Admin',
      icon: <ShieldAlert className="w-4 h-4" style={{ color: '#dfb6b9' }} />,
    });
  }

  return (
    <header
      className="min-h-16 px-3 sm:px-6 py-2 flex flex-wrap items-center justify-between gap-2 z-30 shrink-0 select-none shadow-md"
      style={{ background: 'linear-gradient(180deg, #2e4a41 0%, #243D35 100%)', color: '#FFFCF5' }}
    >
      {/* Márka és logó */}
      <button
        className="flex items-center gap-3 text-left"
        onClick={() => setActiveTab('dashboard')}
        aria-label="FateBook kezdőlap"
      >
        <FateBookMark size={42} variant="gold" />
        <span>
          <span className="font-logo text-[28px] font-semibold tracking-wide leading-none block" style={{ color: '#FFFCF5' }}>
            FateBook
          </span>
          <span className="hidden lg:block font-book italic text-[13px] leading-tight" style={{ color: '#C4A46C' }}>
            Az életedből folyamatosan könyv lesz
          </span>
        </span>
      </button>

      {/* Asztali navigáció */}
      <nav className="hidden xl:flex items-center gap-1 text-sm font-semibold" aria-label="Fő navigáció">
        {navItems.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className="px-3 rounded-[14px] transition flex items-center gap-1.5"
              style={
                isActive
                  ? { background: '#C4A46C', color: '#1a2e28', fontWeight: 700 }
                  : { color: '#e9dfca' }
              }
              aria-current={isActive ? 'page' : undefined}
            >
              {item.icon}
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Jobb oldali vezérlők */}
      <div className="flex items-center gap-2">
        {isAdmin ? (
          <button
            onClick={() => setActiveTab('admin')}
            className="px-3 rounded-[14px] font-bold text-sm flex items-center gap-1.5 transition border"
            style={
              activeTab === 'admin'
                ? { background: '#85474D', borderColor: '#a96a70', color: '#FFFCF5' }
                : { background: 'rgba(133,71,77,0.35)', borderColor: 'rgba(223,182,185,0.5)', color: '#efd9da' }
            }
            title="Adminisztrátori vezérlőpult megnyitása"
          >
            <ShieldAlert className="w-4 h-4" />
            <span className="hidden sm:inline">Admin</span>
          </button>
        ) : (
          onToggleAdminRole && (
            <button
              onClick={onToggleAdminRole}
              className="px-3 rounded-[14px] text-xs font-semibold transition border"
              style={{ background: 'rgba(255,252,245,0.08)', borderColor: 'rgba(196,164,108,0.45)', color: '#e9dfca' }}
              title="Admin mód bekapcsolása (teszt)"
            >
              Admin mód
            </button>
          )
        )}

        {/* Témaválasztó */}
        <label className="hidden md:flex items-center gap-2 text-sm" style={{ color: '#e9dfca' }}>
          <span className="sr-only">Téma</span>
          <select
            value={theme}
            onChange={(e) => onThemeChange(e.target.value as FateTheme)}
            className="rounded-[14px] px-3 min-h-[48px] font-semibold focus:outline-none cursor-pointer"
            style={{ background: 'rgba(255,252,245,0.1)', color: '#FFFCF5', border: '1px solid rgba(196,164,108,0.45)' }}
            aria-label="Téma választása"
          >
            {THEMES.map((t) => (
              <option key={t.id} value={t.id} style={{ color: '#292D2B' }}>
                {t.label}
              </option>
            ))}
          </select>
        </label>

        {/* Eszközkeret kapcsoló */}
        <div
          className="hidden lg:flex items-center p-1 rounded-[14px] text-sm"
          style={{ background: 'rgba(255,252,245,0.08)', border: '1px solid rgba(196,164,108,0.35)' }}
        >
          <button
            onClick={() => setDeviceMode('desktop')}
            title="Asztali elrendezés"
            className="px-2.5 rounded-[10px] flex items-center gap-1 font-medium transition"
            style={deviceMode === 'desktop' ? { background: '#C4A46C', color: '#1a2e28' } : { color: '#e9dfca' }}
          >
            <Monitor className="w-4 h-4" />
            <span className="hidden 2xl:inline">Asztali</span>
          </button>
          <button
            onClick={() => setDeviceMode('mobile')}
            title="Mobil keret szimulációja"
            className="px-2.5 rounded-[10px] flex items-center gap-1 font-medium transition"
            style={deviceMode === 'mobile' ? { background: '#C4A46C', color: '#1a2e28' } : { color: '#e9dfca' }}
          >
            <Smartphone className="w-4 h-4" />
            <span className="hidden 2xl:inline">Mobil</span>
          </button>
        </div>

        {/* Mesélj gomb */}
        <button onClick={openVoiceModal} className="btn-gold px-4 flex items-center gap-2 text-sm shadow-lg">
          <Mic className="w-5 h-5" />
          <span className="hidden sm:inline">Mesélj most</span>
        </button>

        {/* Profil / beállítások */}
        <button
          onClick={() => setActiveTab('settings')}
          className="flex items-center gap-2 pl-2 transition"
          style={{ borderLeft: '1px solid rgba(196,164,108,0.35)' }}
          title={`Beállítások – bejelentkezve: ${user.name}`}
          aria-label="Profil és beállítások"
        >
          <span
            className="w-11 h-11 rounded-full flex items-center justify-center text-base font-display font-bold relative"
            style={{ background: '#795548', color: '#FFFCF5', border: '2px solid #C4A46C' }}
          >
            {user.name.charAt(0)}
            {isAdmin && (
              <span
                className="absolute -top-1.5 -right-1.5 text-[10px] rounded-full px-1.5 font-bold"
                style={{ background: '#85474D', color: '#FFFCF5' }}
              >
                A
              </span>
            )}
          </span>
          <Settings className="w-5 h-5 hidden sm:block" style={{ color: '#e9dfca' }} />
        </button>

        <button
          onClick={onLogout}
          title="Kijelentkezés"
          aria-label="Kijelentkezés"
          className="w-12 h-12 flex items-center justify-center rounded-[14px] transition hover:bg-white/10"
          style={{ color: '#e9dfca' }}
        >
          <LogOut className="w-5 h-5" />
        </button>
      </div>
    </header>
  );
};
