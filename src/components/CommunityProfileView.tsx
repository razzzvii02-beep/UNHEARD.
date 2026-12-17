import React, { useEffect } from 'react';
import type { ArtefactDetail, CommunityRecord } from '../types/atlas';
import { getRelatedCommunities } from '../utils/atlasLogic';

interface CommunityProfileViewProps {
  community: CommunityRecord;
  allCommunities: CommunityRecord[];
  onBackToGlobe: () => void;
  onOpenProfile: (id: string) => void;
  onInspectArtefact: (artefact: ArtefactDetail) => void;
  onReadingProgressChange: (pct: number) => void;
}

export const CommunityProfileView: React.FC<CommunityProfileViewProps> = ({
  community,
  allCommunities,
  onBackToGlobe,
  onOpenProfile,
  onInspectArtefact,
  onReadingProgressChange,
}) => {
  const related = getRelatedCommunities(community, allCommunities, 4);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    const handleScroll = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      if (scrollable <= 0) {
        onReadingProgressChange(0);
        return;
      }
      const pct = Math.max(0, Math.min(100, Math.round((window.scrollY / scrollable) * 100)));
      onReadingProgressChange(pct);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      onReadingProgressChange(0);
    };
  }, [community.id, onReadingProgressChange]);

  return (
    <article
      aria-label={`${community.name} Community Profile`}
      className="ivory-reading-surface min-h-screen pt-16"
    >
      {/* Obsidian Ash Header Band */}
      <header className="border-b-2 border-[#222222] bg-[#222222] px-6 py-12 text-[#FFFEEC]">
        <div className="mx-auto grid max-w-[1160px] items-center gap-8 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <button
              type="button"
              onClick={onBackToGlobe}
              className="mb-4 inline-flex items-center gap-1.5 rounded-md bg-[#CAC426] px-3 py-1.5 text-xs font-bold text-[#222222] hover:bg-[#dcd636]"
            >
              ← Back to Globe
            </button>

            <div className="text-xs font-bold uppercase tracking-[0.14em] text-[#CAC426]">
              {community.continent}
              {community.arctic ? ' · Arctic' : ''}
            </div>

            <h1 className="headline-balance mt-1.5 text-4xl font-black leading-[1.05] tracking-tight text-[#FFFEEC] sm:text-5xl">
              {community.name}
            </h1>

            <p className="mt-3 max-w-[54ch] text-base font-light leading-relaxed text-[#FFFEEC]/85">
              {community.shortIntro}
            </p>

            <dl className="mt-6 grid grid-cols-1 gap-4 border-t border-[#FFFEEC]/20 pt-4 sm:grid-cols-3">
              <div>
                <dt className="text-[11px] font-bold uppercase tracking-wider text-[#CAC426]">
                  Self-Name
                </dt>
                <dd className="mt-0.5 text-sm font-medium text-[#FFFEEC]">
                  {community.selfName}
                </dd>
              </div>
              <div>
                <dt className="text-[11px] font-bold uppercase tracking-wider text-[#CAC426]">
                  Location
                </dt>
                <dd className="mt-0.5 text-sm font-medium text-[#FFFEEC]">
                  {community.locationLabel} — {community.country}
                </dd>
              </div>
              <div>
                <dt className="text-[11px] font-bold uppercase tracking-wider text-[#CAC426]">
                  Languages
                </dt>
                <dd className="mt-0.5 text-sm font-medium text-[#FFFEEC]">
                  {community.languages.join(', ')}
                </dd>
              </div>
            </dl>
          </div>

          <figure className="m-0 overflow-hidden rounded-lg border-2 border-[#CAC426]/60 bg-[#181818]">
            <img
              src={community.heroImage.url}
              alt={community.heroImage.caption}
              className="aspect-[4/3] w-full object-cover object-top"
            />
            <figcaption className="px-3.5 py-2.5 text-xs text-[#FFFEEC]/85">
              {community.heroImage.caption}
              <span className="mt-0.5 block text-[11px] text-[#CAC426]">
                {community.heroImage.credit} · {community.heroImage.licence}
              </span>
            </figcaption>
          </figure>
        </div>
      </header>

      {/* Ivory Vapor Reading Canvas */}
      <div className="mx-auto grid max-w-[1160px] gap-10 px-6 py-12 lg:grid-cols-[200px_1fr]">
        <aside className="lg:sticky lg:top-24 lg:self-start">
          {community.sections ? (
            <nav aria-label="Profile sections" className="flex flex-col text-xs">
              <a href="#sec-intro" className="border-b border-[#222222]/15 py-2 font-semibold text-[#222222]/80 hover:text-[#222222]">
                01. Introduction
              </a>
              <a href="#sec-culture" className="border-b border-[#222222]/15 py-2 font-semibold text-[#222222]/80 hover:text-[#222222]">
                02. Life &amp; Culture
              </a>
              <a href="#sec-timeline" className="border-b border-[#222222]/15 py-2 font-semibold text-[#222222]/80 hover:text-[#222222]">
                03. Timeline
              </a>
              <a href="#sec-resistance" className="border-b border-[#222222]/15 py-2 font-semibold text-[#222222]/80 hover:text-[#222222]">
                04. Resistance
              </a>
              <a href="#sec-impact" className="border-b border-[#222222]/15 py-2 font-semibold text-[#222222]/80 hover:text-[#222222]">
                05. Impact
              </a>
              <a href="#sec-today" className="border-b border-[#222222]/15 py-2 font-semibold text-[#222222]/80 hover:text-[#222222]">
                06. Today
              </a>
              <a href="#sec-sources" className="py-2 font-semibold text-[#222222]/80 hover:text-[#222222]">
                07. Sources
              </a>
            </nav>
          ) : (
            <p className="text-xs leading-relaxed text-[#222222]/70">
              Directory record overview.
            </p>
          )}

          {community.artefact && (
            <button
              type="button"
              onClick={() => onInspectArtefact(community.artefact!)}
              className="mt-5 w-full rounded-md bg-[#CAC426] px-3 py-2.5 text-left text-xs font-bold text-[#222222] transition-colors hover:bg-[#dcd636]"
            >
              Inspect: {community.artefact.title}
            </button>
          )}
        </aside>

        <div className="min-w-0 max-w-[68ch]">
          {community.sections ? (
            <>
              <section id="sec-intro" className="border-b border-[#222222]/15 pb-8">
                <span className="inline-block rounded bg-[#CAC426] px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#222222]">
                  01 · Introduction
                </span>
                <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#222222]">
                  Identity &amp; Homeland
                </h2>
                <p className="editorial-dropcap mt-4 text-base leading-[1.75] text-[#222222]/90">
                  {community.sections.introBackground}
                </p>
              </section>

              <section id="sec-culture" className="border-b border-[#222222]/15 py-8">
                <span className="inline-block rounded bg-[#CAC426] px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#222222]">
                  02 · Life &amp; Culture
                </span>
                <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#222222]">
                  Knowledge, Livelihoods &amp; Craft
                </h2>

                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-lg border border-[#222222]/25 bg-white p-4">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-[#222222]">
                      Knowledge Systems
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#222222]/85">
                      {community.sections.lifeCulture.knowledge}
                    </p>
                  </div>
                  <div className="rounded-lg border border-[#222222]/25 bg-white p-4">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-[#222222]">
                      Food &amp; Livelihoods
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#222222]/85">
                      {community.sections.lifeCulture.food}
                    </p>
                  </div>
                  <div className="rounded-lg border border-[#222222]/25 bg-white p-4">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-[#222222]">
                      Architecture
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#222222]/85">
                      {community.sections.lifeCulture.architecture}
                    </p>
                  </div>
                  <div className="rounded-lg border border-[#222222]/25 bg-white p-4">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-[#222222]">
                      Arts &amp; Craft
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#222222]/85">
                      {community.sections.lifeCulture.arts}
                    </p>
                  </div>
                </div>

                <div className="mt-4 rounded-lg border border-[#222222] bg-[#222222] p-4 text-[#FFFEEC]">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#CAC426]">
                    Language &amp; Traditions
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#FFFEEC]/90">
                    {community.sections.lifeCulture.language}
                  </p>
                </div>
              </section>

              <section id="sec-timeline" className="border-b border-[#222222]/15 py-8">
                <span className="inline-block rounded bg-[#CAC426] px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#222222]">
                  03 · Timeline
                </span>
                <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#222222]">
                  Key Turning Points
                </h2>
                <div className="mt-5 space-y-3">
                  {community.sections.timeline.map((item) => (
                    <div
                      key={item.date}
                      className="grid gap-1.5 rounded-lg border border-[#222222]/25 bg-white p-4 sm:grid-cols-[150px_1fr] sm:gap-4"
                    >
                      <div className="tabular-nums text-xs font-extrabold text-[#222222]">
                        {item.date}
                      </div>
                      <div className="text-xs leading-relaxed text-[#222222]/85">
                        {item.event}
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              <section id="sec-resistance" className="border-b border-[#222222]/15 py-8">
                <span className="inline-block rounded bg-[#CAC426] px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#222222]">
                  04 · Resistance
                </span>
                <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#222222]">
                  Land Struggles &amp; Diplomacy
                </h2>
                <p className="mt-3 text-base leading-[1.75] text-[#222222]/90">
                  {community.sections.resistance}
                </p>
              </section>

              <section id="sec-impact" className="border-b border-[#222222]/15 py-8">
                <span className="inline-block rounded bg-[#CAC426] px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#222222]">
                  05 · Contributions &amp; Impact
                </span>
                <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#222222]">
                  Global Influence
                </h2>
                <p className="mt-3 text-base leading-[1.75] text-[#222222]/90">
                  {community.sections.contributions}
                </p>
              </section>

              <section id="sec-today" className="border-b border-[#222222]/15 py-8">
                <span className="inline-block rounded bg-[#CAC426] px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#222222]">
                  06 · Today
                </span>
                <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#222222]">
                  Contemporary Life &amp; Revival
                </h2>
                <p className="mt-3 text-base leading-[1.75] text-[#222222]/90">
                  {community.sections.today}
                </p>
              </section>

              <section id="sec-sources" className="border-b border-[#222222]/15 py-8">
                <span className="inline-block rounded bg-[#CAC426] px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#222222]">
                  07 · Sources
                </span>
                <ul className="mt-3 list-disc space-y-1.5 pl-5 text-xs leading-relaxed text-[#222222]/80">
                  {community.sections.sources.map((src) => (
                    <li key={src}>{src}</li>
                  ))}
                </ul>
              </section>
            </>
          ) : (
            <section className="border-b border-[#222222]/15 pb-8">
              <h2 className="text-2xl font-extrabold text-[#222222]">
                Directory Overview
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#222222]/90">
                {community.shortIntro}
              </p>
            </section>
          )}

          {related.length > 0 && (
            <section className="pt-8" aria-label="Related stories">
              <h2 className="text-lg font-extrabold text-[#222222]">Related Communities</h2>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {related.map((rel) => (
                  <button
                    key={rel.id}
                    type="button"
                    onClick={() => onOpenProfile(rel.id)}
                    className="rounded-lg border-2 border-[#222222]/25 bg-white p-4 text-left transition-colors hover:border-[#222222] hover:bg-[#CAC426]/20"
                  >
                    <div className="text-[11px] font-bold uppercase tracking-wider text-[#222222]/65">
                      {rel.continent} · {rel.country}
                    </div>
                    <h3 className="mt-0.5 text-lg font-bold text-[#222222]">
                      {rel.name}
                    </h3>
                  </button>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </article>
  );
};
