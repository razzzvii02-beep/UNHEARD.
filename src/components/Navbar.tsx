import React, { useState } from 'react';
import type { AtlasView } from '../types/atlas';

interface NavbarProps {
  activeView: AtlasView;
  readingProgress: number;
  onNavigate: (view: AtlasView) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeView,
  readingProgress,
  onNavigate,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems: { id: AtlasView; label: string }[] = [
    { id: 'continents', label: 'Continents' },
    { id: 'timeline', label: 'Timeline' },
    { id: 'themes', label: 'Themes' },
  ];

  const handleNav = (view: AtlasView) => {
    setMobileOpen(false);
    onNavigate(view);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-[#CAC426]/30 bg-[#222222]">
      {activeView === 'profile' && (
        <div aria-hidden="true" className="h-[3px] w-full bg-[#333333]">
          <div
            className="h-full bg-[#CAC426] transition-[width] duration-100"
            style={{ width: `${readingProgress}%` }}
          />
        </div>
      )}

      {/* Three-zone Top Bar Contract */}
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-3 px-4 py-3 sm:gap-8 sm:px-6">
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="shrink-0 whitespace-nowrap bg-transparent text-xl font-extrabold tracking-[-0.03em] text-[#FFFEEC] transition-colors hover:text-[#CAC426] sm:text-2xl"
        >
          UNHEARD
        </button>

        <nav aria-label="Primary navigation" className="hidden items-center gap-7 md:flex">
          {navItems.map((item) => {
            const active = activeView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`shrink-0 whitespace-nowrap border-b-2 pb-0.5 text-sm font-medium transition-colors ${
                  active
                    ? 'border-[#CAC426] text-[#CAC426]'
                    : 'border-transparent text-[#FFFEEC]/80 hover:text-[#FFFEEC]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={() => handleNav('globe')}
            aria-label="Explore Globe"
            className={`shrink-0 whitespace-nowrap rounded-md px-3.5 py-2 text-xs font-bold tracking-wide transition-colors sm:px-4 ${
              activeView === 'globe'
                ? 'bg-[#FFFEEC] text-[#222222]'
                : 'bg-[#CAC426] text-[#222222] hover:bg-[#dcd636]'
            }`}
          >
            <span className="sm:hidden">Globe</span>
            <span className="hidden sm:inline">Explore Globe</span>
          </button>

          <button
            type="button"
            className="rounded-md border border-[#FFFEEC]/25 bg-[#222222] px-2.5 py-1.5 text-xs font-medium text-[#FFFEEC] md:hidden"
            aria-expanded={mobileOpen}
            aria-controls="mobile-atlas-menu"
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? 'Close' : 'Menu'}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-atlas-menu"
          aria-label="Mobile navigation"
          className="flex flex-col gap-1 border-t border-[#FFFEEC]/15 bg-[#222222] px-4 py-3 md:hidden"
        >
          <button
            type="button"
            onClick={() => handleNav('home')}
            className="rounded-md px-3 py-2 text-left text-sm font-medium text-[#FFFEEC] hover:bg-[#333333]"
          >
            Home
          </button>
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNav(item.id)}
              className={`rounded-md px-3 py-2 text-left text-sm ${
                activeView === item.id
                  ? 'bg-[#CAC426] font-bold text-[#222222]'
                  : 'text-[#FFFEEC]/85 hover:bg-[#333333]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>
      )}
    </header>
  );
};
