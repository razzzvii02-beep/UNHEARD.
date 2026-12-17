import React, { useMemo, useState } from 'react';
import type { CommunityRecord, ThemeId } from '../types/atlas';
import { THEMES } from '../data/regionsAndThemes';

interface ThemesViewProps {
  communities: CommunityRecord[];
  onOpenProfile: (id: string) => void;
}

export const ThemesView: React.FC<ThemesViewProps> = ({
  communities,
  onOpenProfile,
}) => {
  const [activeTheme, setActiveTheme] = useState<ThemeId>(THEMES[0].id);

  const matchingCommunities = useMemo(
    () => communities.filter((c) => c.themes.includes(activeTheme)),
    [communities, activeTheme]
  );

  const activeThemeObj = THEMES.find((t) => t.id === activeTheme) ?? THEMES[0];

  return (
    <section
      aria-label="Themes and Discovery"
      className="min-h-screen bg-[#FFFEEC] px-6 pb-20 pt-24 text-[#222222]"
    >
      <div className="mx-auto max-w-[1280px]">
        <span className="inline-block rounded bg-[#CAC426] px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-[0.16em] text-[#222222]">
          Thematic Index
        </span>
        <h1 className="headline-balance mt-2 text-4xl font-black tracking-tight text-[#222222] sm:text-5xl">
          Themes &amp; Discovery
        </h1>

        <div
          role="group"
          aria-label="Thematic filters"
          className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-4"
        >
          {THEMES.map((theme) => {
            const active = theme.id === activeTheme;
            const count = communities.filter((c) => c.themes.includes(theme.id)).length;
            return (
              <button
                key={theme.id}
                type="button"
                onClick={() => setActiveTheme(theme.id)}
                className={`flex flex-col rounded-lg border-2 p-4 text-left transition-colors ${
                  active
                    ? 'border-[#222222] bg-[#222222] text-[#FFFEEC]'
                    : 'border-[#222222]/20 bg-white text-[#222222] hover:border-[#222222]'
                }`}
              >
                <span
                  className={`tabular-nums text-[11px] font-bold ${
                    active ? 'text-[#CAC426]' : 'text-[#222222]/65'
                  }`}
                >
                  {count} Communities
                </span>
                <h2 className="mt-0.5 text-base font-extrabold">
                  {theme.title}
                </h2>
              </button>
            );
          })}
        </div>

        <div className="mt-10 border-t border-[#222222]/20 pt-8">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="text-2xl font-extrabold tracking-tight text-[#222222]">
              {activeThemeObj.title}
            </h2>
            <span className="tabular-nums rounded bg-[#CAC426] px-2.5 py-0.5 text-xs font-bold text-[#222222]">
              {matchingCommunities.length} Stories
            </span>
          </div>

          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {matchingCommunities.map((c) => (
              <article
                key={c.id}
                className="flex flex-col overflow-hidden rounded-lg border-2 border-[#222222] bg-white transition-transform duration-200 hover:-translate-y-0.5"
              >
                <div className="aspect-[16/9] overflow-hidden bg-[#222222]">
                  <img
                    src={c.heroImage.url}
                    alt={c.heroImage.caption}
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-[#222222]/65">
                    {c.continent} · {c.country}
                  </div>
                  <h3 className="mt-0.5 text-xl font-extrabold text-[#222222]">
                    {c.name}
                  </h3>
                  <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#222222]/80">
                    {c.shortIntro}
                  </p>
                  <div className="mt-auto pt-4">
                    <button
                      type="button"
                      onClick={() => onOpenProfile(c.id)}
                      className="w-full rounded-md bg-[#CAC426] px-3.5 py-2 text-xs font-bold uppercase tracking-wider text-[#222222] transition-colors hover:bg-[#dcd636]"
                    >
                      Explore Story
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
