import React, { useState } from 'react';
import type { CommunityRecord, RegionFilter } from '../types/atlas';
import { CONTINENTS_META } from '../data/regionsAndThemes';

interface ContinentsViewProps {
  communities: CommunityRecord[];
  onExploreRegion: (region: RegionFilter) => void;
  onOpenProfile: (id: string) => void;
}

export const ContinentsView: React.FC<ContinentsViewProps> = ({
  communities,
  onExploreRegion,
  onOpenProfile,
}) => {
  const [directoryOpen, setDirectoryOpen] = useState(false);
  const arcticCount = communities.filter((c) => c.arctic).length;

  return (
    <section
      aria-label="Explore by Continent"
      className="min-h-screen bg-[#FFFEEC] px-6 pb-20 pt-24 text-[#222222]"
    >
      <div className="mx-auto max-w-[1280px]">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="inline-block rounded bg-[#CAC426] px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-[0.16em] text-[#222222]">
              Geographical Atlas
            </span>
            <h1 className="headline-balance mt-2 text-4xl font-black tracking-tight text-[#222222] sm:text-5xl">
              Explore by Continent
            </h1>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={() => onExploreRegion('Arctic')}
              className="rounded-md bg-[#CAC426] px-4 py-2 text-xs font-bold text-[#222222] transition-colors hover:bg-[#dcd636]"
            >
              Arctic ({arcticCount})
            </button>
            <button
              type="button"
              onClick={() => onExploreRegion('Antarctica')}
              className="rounded-md border border-[#222222] bg-[#FFFEEC] px-4 py-2 text-xs font-bold text-[#222222] transition-colors hover:bg-[#222222] hover:text-[#FFFEEC]"
            >
              Antarctica Note
            </button>
          </div>
        </div>

        {/* Six Clean Continent Cards */}
        <div className="mt-9 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {CONTINENTS_META.map((continent) => {
            const matching = communities.filter((c) => c.continent === continent.id);
            return (
              <article
                key={continent.id}
                className="flex flex-col overflow-hidden rounded-lg border-2 border-[#222222] bg-[#FFFEEC] transition-transform duration-200 hover:-translate-y-0.5"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-[#222222]">
                  <img
                    src={continent.image.url}
                    alt={continent.image.caption}
                    className="h-full w-full object-cover object-top"
                  />
                </div>

                <div className="flex flex-1 flex-col gap-2.5 p-5">
                  <div className="flex items-baseline justify-between gap-2">
                    <h2 className="text-2xl font-extrabold tracking-tight text-[#222222]">
                      {continent.name}
                    </h2>
                    <span className="tabular-nums rounded bg-[#CAC426] px-2 py-0.5 text-xs font-bold text-[#222222]">
                      {matching.length} Profiles
                    </span>
                  </div>
                  <p className="line-clamp-2 text-xs leading-relaxed text-[#222222]/80">
                    {continent.intro}
                  </p>

                  <div className="mt-auto pt-3">
                    <button
                      type="button"
                      onClick={() => onExploreRegion(continent.id)}
                      className="w-full rounded-md bg-[#222222] px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-[#FFFEEC] transition-colors hover:bg-[#CAC426] hover:text-[#222222]"
                    >
                      Explore Region
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Compact Directory Toggle & Clean Index */}
        <div className="mt-12 border-t border-[#222222]/20 pt-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-extrabold tracking-tight text-[#222222]">
                Community Index ({communities.length})
              </h2>
              <p className="mt-0.5 text-xs text-[#222222]/70">
                Antarctica has no permanent Indigenous population and is mapped for global context.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setDirectoryOpen((prev) => !prev)}
              className="rounded-md bg-[#CAC426] px-4 py-2 text-xs font-bold text-[#222222] hover:bg-[#dcd636]"
            >
              {directoryOpen ? 'Hide Full Index' : 'Browse Full Index'}
            </button>
          </div>

          {directoryOpen && (
            <div className="mt-6 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
              {communities.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => onOpenProfile(c.id)}
                  className="flex items-center justify-between gap-2 rounded-md border border-[#222222]/25 bg-white px-3.5 py-2.5 text-left transition-colors hover:border-[#222222] hover:bg-[#CAC426]/20"
                >
                  <div className="min-w-0">
                    <div className="truncate text-sm font-bold text-[#222222]">
                      {c.name}
                    </div>
                    <div className="truncate text-[11px] text-[#222222]/65">{c.country}</div>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
