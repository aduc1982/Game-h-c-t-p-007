import React from 'react';

export type AppScreen = 'start' | 'map' | 'play' | 'summary' | 'achievements';

interface TopBarProps {
  currentScreen: AppScreen;
  hasStarted: boolean;
  onNavigate: (screen: AppScreen) => void;
  onOpenGuide: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  currentScreen,
  hasStarted,
  onNavigate,
  onOpenGuide,
}) => {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-800/90 bg-[#070D18]/92 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-4 py-3.5 sm:px-6">
        {/* Zone 1: Single-line Brand wordmark */}
        <button
          type="button"
          onClick={() => onNavigate('start')}
          className="font-display text-lg font-bold tracking-tight text-slate-50 hover:text-cyan-300 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded-md px-1"
        >
          NEXUS 7
        </button>

        {/* Zone 2: Clean single-line navigation links */}
        <nav className="flex items-center gap-5 sm:gap-7 text-sm font-medium text-slate-300">
          <button
            type="button"
            onClick={() => onNavigate('map')}
            className={`whitespace-nowrap shrink-0 transition-colors py-1 border-b-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
              currentScreen === 'map' || currentScreen === 'play' || currentScreen === 'summary'
                ? 'border-cyan-400 text-cyan-300'
                : 'border-transparent hover:text-white hover:border-slate-600'
            }`}
          >
            Bản đồ
          </button>
          <button
            type="button"
            onClick={() => onNavigate('achievements')}
            className={`whitespace-nowrap shrink-0 transition-colors py-1 border-b-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
              currentScreen === 'achievements'
                ? 'border-cyan-400 text-cyan-300'
                : 'border-transparent hover:text-white hover:border-slate-600'
            }`}
          >
            Thành tựu
          </button>
          <button
            type="button"
            onClick={onOpenGuide}
            className="whitespace-nowrap shrink-0 border-b-2 border-transparent py-1 hover:text-white hover:border-slate-600 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
          >
            Hướng dẫn
          </button>
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="shrink-0">
          <button
            type="button"
            onClick={() => onNavigate(hasStarted ? 'map' : 'start')}
            className="rounded-lg bg-cyan-500 px-4 py-2 text-xs sm:text-sm font-semibold text-slate-950 hover:bg-cyan-400 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
          >
            {currentScreen === 'play' ? 'Về bản đồ' : hasStarted ? 'Tiếp tục' : 'Bắt đầu'}
          </button>
        </div>
      </div>
    </header>
  );
};
