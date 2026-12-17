import React, { useEffect, useState } from 'react';
import type { AtlasView, CommunityRecord } from '../types/atlas';
import { DID_YOU_KNOW_FACTS, GLOBAL_VERIFIED_STATS } from '../data/regionsAndThemes';
import { Globe3D } from './Globe3D';

interface HomeViewProps {
  communities: CommunityRecord[];
  onNavigate: (view: AtlasView) => void;
  onSelectCommunityFromGlobe: (id: string) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  communities,
  onNavigate,
  onSelectCommunityFromGlobe,
}) => {
  const [dykIndex, setDykIndex] = useState(0);
  const [counts, setCounts] = useState<number[]>(
    GLOBAL_VERIFIED_STATS.map((s) => s.target)
  );
  const [heroPreview, setHeroPreview] = useState<CommunityRecord | null>(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const start = performance.now();
    const duration = 1100;
    let raf = 0;

    const animate = (now: number) => {
      const t = Math.max(0, Math.min(1, (now - start) / duration));
      const eased = 1 - Math.pow(1 - t, 3);
      setCounts(GLOBAL_VERIFIED_STATS.map((s) => Math.round(s.target * eased)));
      if (t < 1) {
        raf = requestAnimationFrame(animate);
      }
    };
    raf = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(raf);
  }, []);

  const currentDyk = DID_YOU_KNOW_FACTS[dykIndex];

  return (
    <div>
      {/* Obsidian Ash Hero with 3D Earth */}
      <section
        aria-labelledby="hero-title"
        className="relative flex min-h-screen items-center overflow-hidden bg-[#222222] pt-16"
      >
        <div className="absolute inset-0 z-0">
          <Globe3D
            variant="hero"
            communities={communities}
            selectedCommunityId={heroPreview?.id ?? null}
            autoRotate={true}
            showBorders={false}
            onSelectCommunity={(id) => {
              const found = communities.find((c) => c.id === id);
              if (found) setHeroPreview(found);
            }}
          />
        </div>

        {/* Directional Obsidian Ash scrim protecting left typography */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-r from-[#222222] via-[#222222]/75 via-38% to-transparent to-65%"
        />

        <div className="pointer-events-none relative z-20 mx-auto w-full max-w-[1360px] px-6 py-16">
          <div className="pointer-events-auto max-w-[520px]">
            <h1
              id="hero-title"
              className="headline-balance text-[clamp(3.6rem,8.5vw,6.75rem)] font-black leading-[0.94] tracking-[-0.04em] text-[#FFFEEC]"
            >
              UNHEARD
            </h1>
            <p className="mt-3 text-lg font-semibold text-[#FFFEEC] sm:text-xl">
              The <span className="font-bold text-[#CAC426]">histories</span> that the world{' '}
              <span className="font-bold text-[#CAC426]">overlooked</span>.
            </p>
            <p className="mt-4 max-w-[44ch] text-base font-light leading-relaxed text-[#FFFEEC]/85">
              Explore Indigenous nations, knowledge systems, and{' '}
              <span className="font-medium text-[#CAC426]">living histories</span> across every inhabited continent.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onNavigate('globe')}
                className="rounded-md bg-[#CAC426] px-6 py-3 text-xs font-bold uppercase tracking-wider text-[#222222] transition-colors hover:bg-[#dcd636]"
              >
                Explore the Globe
              </button>
              <button
                type="button"
                onClick={() => onNavigate('themes')}
                className="rounded-md border border-[#FFFEEC]/35 bg-[#FFFEEC] px-6 py-3 text-xs font-bold uppercase tracking-wider text-[#222222] transition-colors hover:bg-[#CAC426]"
              >
                Discover Stories
              </button>
            </div>

            {heroPreview && (
              <div className="mt-6 max-w-[380px] rounded-lg border-2 border-[#CAC426] bg-[#FFFEEC] p-4 text-[#222222] shadow-2xl">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="text-[11px] font-bold uppercase tracking-wider text-[#222222]/70">
                      {heroPreview.continent} · {heroPreview.country}
                    </div>
                    <h2 className="mt-0.5 text-lg font-extrabold text-[#222222]">
                      {heroPreview.name}
                    </h2>
                  </div>
                  <button
                    type="button"
                    aria-label="Close community preview"
                    onClick={() => setHeroPreview(null)}
                    className="rounded px-1.5 py-0.5 text-xs font-bold text-[#222222] hover:bg-[#CAC426]"
                  >
                    ✕
                  </button>
                </div>
                <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#222222]/85">
                  {heroPreview.shortIntro}
                </p>
                <div className="mt-3 flex gap-2">
                  <button
                    type="button"
                    onClick={() => onSelectCommunityFromGlobe(heroPreview.id)}
                    className="rounded-md bg-[#CAC426] px-3.5 py-1.5 text-xs font-bold text-[#222222] hover:bg-[#dcd636]"
                  >
                    Explore Story
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('globe')}
                    className="rounded-md border border-[#222222]/25 bg-[#222222] px-3.5 py-1.5 text-xs font-bold text-[#FFFEEC] hover:bg-[#333333]"
                  >
                    Open Atlas
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        <button
          type="button"
          onClick={() =>
            document.getElementById('verified-global-facts')?.scrollIntoView({ behavior: 'smooth' })
          }
          className="absolute bottom-6 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#FFFEEC]/80 hover:text-[#CAC426]"
        >
          <span>Global Scale</span>
          <span aria-hidden="true" className="block h-5 w-px bg-[#CAC426]" />
        </button>
      </section>

      {/* Light Ivory Vapor Band: Global Scale + Rotating Insight */}
      <section
        id="verified-global-facts"
        className="border-t border-[#222222] bg-[#FFFEEC] px-6 py-16 text-[#222222]"
      >
        <div className="mx-auto max-w-[1200px]">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {GLOBAL_VERIFIED_STATS.map((stat, i) => (
              <div key={stat.id} className="border-t-2 border-[#222222] pt-4">
                <div className="tabular-nums text-4xl font-extrabold tracking-tight text-[#222222]">
                  {counts[i].toLocaleString()}
                  <span className="text-[#CAC426]">{stat.suffix}</span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[#222222]/80">{stat.label}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 rounded-lg border-2 border-[#222222] bg-[#222222] p-6 text-[#FFFEEC] sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="rounded bg-[#CAC426] px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#222222]">
                Did You Know · {dykIndex + 1}/{DID_YOU_KNOW_FACTS.length}
              </span>
              <button
                type="button"
                onClick={() =>
                  setDykIndex((prev) => (prev + 1) % DID_YOU_KNOW_FACTS.length)
                }
                className="rounded-md bg-[#CAC426] px-4 py-1.5 text-xs font-bold text-[#222222] transition-colors hover:bg-[#dcd636]"
              >
                Next Fact
              </button>
            </div>
            <p className="mt-4 max-w-[70ch] text-lg font-medium leading-snug text-[#FFFEEC] sm:text-xl">
              {currentDyk.fact}
            </p>
            <p className="mt-2 text-xs text-[#FFFEEC]/70">{currentDyk.source}</p>
          </div>
        </div>
      </section>
    </div>
  );
};
