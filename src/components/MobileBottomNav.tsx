import React from 'react';
import { ActiveTab } from '../types';
import { Home, Clock, Mic, BookOpen, User } from 'lucide-react';

interface MobileBottomNavProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  openVoiceModal: () => void;
  isAdmin?: boolean;
}

/**
 * Alsó navigáció a dizájnterv szerint:
 * Kezdőlap – Idővonal – Mesélj (középen nagyobb, kör alakú, arany) – Könyvem – Profil.
 */
export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({ activeTab, setActiveTab, openVoiceModal }) => {
  const sideItems: { id: ActiveTab; label: string; icon: React.ReactNode }[] = [
    { id: 'dashboard', label: 'Kezdőlap', icon: <Home className="w-6 h-6" /> },
    { id: 'timeline', label: 'Idővonal', icon: <Clock className="w-6 h-6" /> },
  ];
  const rightItems: { id: ActiveTab; label: string; icon: React.ReactNode }[] = [
    { id: 'book', label: 'Könyvem', icon: <BookOpen className="w-6 h-6" /> },
    { id: 'settings', label: 'Profil', icon: <User className="w-6 h-6" /> },
  ];

  const renderItem = (item: { id: ActiveTab; label: string; icon: React.ReactNode }) => {
    const isActive = activeTab === item.id;
    return (
      <button
        key={item.id}
        onClick={() => setActiveTab(item.id)}
        className="flex flex-col items-center justify-center flex-1 min-h-[56px] gap-0.5 text-xs font-semibold transition"
        style={{ color: isActive ? '#C4A46C' : '#e9dfca' }}
        aria-current={isActive ? 'page' : undefined}
      >
        {item.icon}
        <span>{item.label}</span>
      </button>
    );
  };

  return (
    <nav
      className="relative flex items-end justify-around px-2 pb-1 pt-2 select-none shadow-[0_-6px_20px_rgba(22,38,31,0.35)]"
      style={{ background: 'linear-gradient(180deg, #2e4a41 0%, #243D35 100%)' }}
      aria-label="Alsó navigáció"
    >
      {sideItems.map(renderItem)}

      {/* Középső arany Mesélj gomb */}
      <div className="flex flex-col items-center flex-1">
        <button
          onClick={openVoiceModal}
          className="w-16 h-16 -mt-8 rounded-full flex items-center justify-center shadow-xl transition active:scale-95"
          style={{
            background: 'radial-gradient(circle at 35% 30%, #dbc08a 0%, #C4A46C 55%, #a8894f 100%)',
            color: '#1a2e28',
            border: '3px solid #FFFCF5',
          }}
          aria-label="Mesélj – hangalapú mesélés indítása"
          title="Mesélj"
        >
          <Mic className="w-8 h-8" />
        </button>
        <span className="text-xs font-bold mt-1" style={{ color: '#C4A46C' }}>
          Mesélj
        </span>
      </div>

      {rightItems.map(renderItem)}
    </nav>
  );
};
