import React, { useMemo, useState } from 'react';
import type { CommunityRecord, GlobalTimelineEvent, TimelineEra } from '../types/atlas';
import { filterTimelineEvents } from '../utils/atlasLogic';

interface TimelineViewProps {
  events: GlobalTimelineEvent[];
  communities: CommunityRecord[];
  onOpenCommunity: (id: string) => void;
}

const ERA_FILTERS: { id: TimelineEra; label: string }[] = [
  { id: 'all', label: 'All Periods' },
  { id: 'Pre-colonial societies', label: 'Pre-colonial' },
  { id: 'Early colonial encounters', label: 'Early Encounters' },
  { id: 'Resistance movements', label: 'Resistance' },
  { id: 'Land dispossession', label: 'Dispossession' },
  { id: 'Cultural preservation', label: 'Preservation' },
  { id: 'Contemporary Indigenous movements', label: 'Contemporary' },
];

export const TimelineView: React.FC<TimelineViewProps> = ({
  events,
  communities,
  onOpenCommunity,
}) => {
  const [selectedEra, setSelectedEra] = useState<TimelineEra>('all');
  const [activeEventId, setActiveEventId] = useState<string>(events[0]?.id ?? '');

  const visibleEvents = useMemo(
    () => filterTimelineEvents(events, selectedEra),
    [events, selectedEra]
  );

  const activeEvent =
    visibleEvents.find((ev) => ev.id === activeEventId) ?? visibleEvents[0] ?? null;

  const relatedCommunity = activeEvent?.relatedCommunityId
    ? communities.find((c) => c.id === activeEvent.relatedCommunityId) ?? null
    : null;

  return (
    <section
      aria-label="Interactive Global Timeline"
      className="min-h-screen bg-[#FFFEEC] px-6 pb-20 pt-24 text-[#222222]"
    >
      <div className="mx-auto max-w-[1280px]">
        <span className="inline-block rounded bg-[#CAC426] px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-[0.16em] text-[#222222]">
          Chronologies Across Continents
        </span>
        <h1 className="headline-balance mt-2 text-4xl font-black tracking-tight text-[#222222] sm:text-5xl">
          Interactive Timeline
        </h1>

        <div
          role="group"
          aria-label="Filter timeline by movement or historical period"
          className="mt-6 flex flex-wrap gap-2"
        >
          {ERA_FILTERS.map((f) => {
            const active = selectedEra === f.id;
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => {
                  setSelectedEra(f.id);
                  const nextList = filterTimelineEvents(events, f.id);
                  if (nextList[0]) setActiveEventId(nextList[0].id);
                }}
                className={`shrink-0 whitespace-nowrap rounded-md px-3.5 py-1.5 text-xs font-bold transition-colors ${
                  active
                    ? 'bg-[#CAC426] text-[#222222]'
                    : 'border border-[#222222]/25 bg-white text-[#222222] hover:bg-[#222222] hover:text-[#FFFEEC]'
                }`}
              >
                {f.label}
              </button>
            );
          })}
        </div>

        <div className="mt-9 grid items-start gap-8 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="relative space-y-3 border-l-2 border-[#222222]/25 pl-6">
            {visibleEvents.map((ev) => {
              const isSelected = activeEvent?.id === ev.id;
              return (
                <button
                  key={ev.id}
                  type="button"
                  onClick={() => setActiveEventId(ev.id)}
                  className={`relative block w-full rounded-lg border-2 p-4 text-left transition-colors ${
                    isSelected
                      ? 'border-[#222222] bg-[#222222] text-[#FFFEEC]'
                      : 'border-[#222222]/20 bg-white text-[#222222] hover:border-[#222222]'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[31px] top-5 h-3 w-3 rounded-full border-2 border-[#FFFEEC] ${
                      isSelected ? 'bg-[#CAC426]' : 'bg-[#222222]/40'
                    }`}
                  />
                  <div
                    className={`tabular-nums text-xs font-bold ${
                      isSelected ? 'text-[#CAC426]' : 'text-[#222222]/70'
                    }`}
                  >
                    {ev.dateLabel}
                  </div>
                  <h2 className="mt-0.5 text-lg font-extrabold tracking-tight">
                    {ev.title}
                  </h2>
                  <p
                    className={`mt-1 line-clamp-2 text-xs leading-relaxed ${
                      isSelected ? 'text-[#FFFEEC]/80' : 'text-[#222222]/75'
                    }`}
                  >
                    {ev.summary}
                  </p>
                </button>
              );
            })}
          </div>

          <aside
            aria-label="Selected timeline event details"
            className="rounded-lg border-2 border-[#222222] bg-[#222222] p-6 text-[#FFFEEC] lg:sticky lg:top-24"
          >
            {activeEvent ? (
              <div>
                <span className="tabular-nums inline-block rounded bg-[#CAC426] px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#222222]">
                  {activeEvent.dateLabel} · {activeEvent.region}
                </span>
                <h2 className="mt-2 text-2xl font-extrabold leading-tight tracking-tight text-[#FFFEEC]">
                  {activeEvent.title}
                </h2>
                <p className="mt-1 text-xs font-medium text-[#FFFEEC]/75">
                  {activeEvent.communityName} — {activeEvent.location}
                </p>

                {relatedCommunity && (
                  <div className="mt-4 overflow-hidden rounded-md border border-[#FFFEEC]/20 bg-[#181818]">
                    <img
                      src={relatedCommunity.heroImage.url}
                      alt={relatedCommunity.heroImage.caption}
                      className="aspect-[16/9] w-full object-cover object-top"
                    />
                  </div>
                )}

                <p className="mt-4 text-sm leading-relaxed text-[#FFFEEC]/90">
                  {activeEvent.contextDetail}
                </p>

                {relatedCommunity && (
                  <button
                    type="button"
                    onClick={() => onOpenCommunity(relatedCommunity.id)}
                    className="mt-5 w-full rounded-md bg-[#CAC426] px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-[#222222] hover:bg-[#dcd636]"
                  >
                    Open {relatedCommunity.name} Profile
                  </button>
                )}
              </div>
            ) : (
              <p className="text-sm text-[#FFFEEC]/75">
                Select any milestone to view details.
              </p>
            )}
          </aside>
        </div>
      </div>
    </section>
  );
};
