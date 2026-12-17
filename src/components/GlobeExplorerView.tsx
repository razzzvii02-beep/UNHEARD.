import React, { useMemo, useState } from 'react';
import type { CommunityRecord, RegionFilter, ThemeId } from '../types/atlas';
import { THEMES } from '../data/regionsAndThemes';
import { filterCommunities } from '../utils/atlasLogic';
import { Globe3D, type GlobeCameraTarget } from './Globe3D';

interface GlobeExplorerViewProps {
  communities: CommunityRecord[];
  selectedRegion: RegionFilter;
  selectedCommunityId: string | null;
  onChangeRegion: (region: RegionFilter) => void;
  onSelectCommunity: (id: string) => void;
  onOpenProfile: (id: string) => void;
}

const REGION_CAMERA_MAP: Record<RegionFilter, { lat: number; lng: number; distance: number }> = {
  all: { lat: 18, lng: 20, distance: 3.65 },
  Africa: { lat: 4, lng: 20, distance: 2.9 },
  Asia: { lat: 24, lng: 96, distance: 2.95 },
  Europe: { lat: 64, lng: 42, distance: 2.75 },
  'North America': { lat: 48, lng: -102, distance: 2.95 },
  'South America': { lat: -17, lng: -64, distance: 2.95 },
  Oceania: { lat: -21, lng: 148, distance: 3.05 },
  Arctic: { lat: 74, lng: -20, distance: 2.8 },
  Antarctica: { lat: -80, lng: 15, distance: 2.9 },
};

export const GlobeExplorerView: React.FC<GlobeExplorerViewProps> = ({
  communities,
  selectedRegion,
  selectedCommunityId,
  onChangeRegion,
  onSelectCommunity,
  onOpenProfile,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTheme, setSelectedTheme] = useState<'all' | ThemeId>('all');
  const [autoRotate, setAutoRotate] = useState(true);
  const [showBorders, setShowBorders] = useState(true);
  const [antarcticaNoticeOpen, setAntarcticaNoticeOpen] = useState(false);
  const [cameraCoords, setCameraCoords] = useState<{ lat: number; lng: number }>({ lat: 18, lng: 20 });
  const [flyTarget, setFlyTarget] = useState<GlobeCameraTarget | null>(null);
  const [zoomSignal, setZoomSignal] = useState<{ delta: number; nonce: number } | null>(null);

  const filteredCommunities = useMemo(
    () =>
      filterCommunities(communities, {
        search: searchQuery,
        region: selectedRegion,
        theme: selectedTheme,
      }),
    [communities, searchQuery, selectedRegion, selectedTheme]
  );

  const visibleIds = useMemo(
    () => new Set(filteredCommunities.map((c) => c.id)),
    [filteredCommunities]
  );

  const activeCommunity = useMemo(() => {
    if (selectedCommunityId) {
      const found = communities.find((c) => c.id === selectedCommunityId);
      if (found) return found;
    }
    return filteredCommunities[0] ?? null;
  }, [communities, filteredCommunities, selectedCommunityId]);

  const handleRegionSelect = (region: RegionFilter) => {
    onChangeRegion(region);
    setAntarcticaNoticeOpen(region === 'Antarctica');
    const cam = REGION_CAMERA_MAP[region];
    setFlyTarget({
      lat: cam.lat,
      lng: cam.lng,
      distance: cam.distance,
      nonce: Date.now(),
    });
    if (region !== 'Antarctica') {
      const firstMatch = filterCommunities(communities, {
        search: searchQuery,
        region,
        theme: selectedTheme,
      })[0];
      if (firstMatch) onSelectCommunity(firstMatch.id);
    }
  };

  const handleCommunityPick = (community: CommunityRecord) => {
    setAntarcticaNoticeOpen(false);
    onSelectCommunity(community.id);
    setAutoRotate(false);
    setFlyTarget({
      lat: community.lat,
      lng: community.lng,
      distance: 2.55,
      nonce: Date.now(),
    });
  };

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedTheme('all');
    setAntarcticaNoticeOpen(false);
    handleRegionSelect('all');
    setAutoRotate(true);
  };

  const regionTabs: { id: RegionFilter; label: string }[] = [
    { id: 'all', label: 'All' },
    { id: 'Africa', label: 'Africa' },
    { id: 'Asia', label: 'Asia' },
    { id: 'Europe', label: 'Europe' },
    { id: 'North America', label: 'N. America' },
    { id: 'South America', label: 'S. America' },
    { id: 'Oceania', label: 'Oceania' },
    { id: 'Arctic', label: 'Arctic' },
    { id: 'Antarctica', label: 'Antarctica' },
  ];

  return (
    <section
      aria-label="Interactive 3D Globe Explorer"
      className="grid min-h-[calc(100vh-62px)] bg-[#FFFEEC] pt-[62px] lg:h-screen lg:grid-cols-[270px_1fr_320px] lg:overflow-hidden"
    >
      {/* Left Minimal Ivory Directory */}
      <aside className="flex flex-col gap-3 border-b border-[#222222]/20 bg-[#FFFEEC] p-4 text-[#222222] lg:overflow-y-auto lg:border-b-0 lg:border-r">
        <div className="flex items-baseline justify-between">
          <h1 className="text-lg font-extrabold tracking-tight text-[#222222]">
            Communities
          </h1>
          <span
            className="tabular-nums rounded bg-[#CAC426] px-2 py-0.5 text-xs font-bold text-[#222222]"
            data-testid="explorer-count"
          >
            {filteredCommunities.length}
          </span>
        </div>

        <input
          id="explorer-search"
          type="search"
          aria-label="Search community, country, or language"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search name, country, language..."
          className="w-full rounded-md border border-[#222222]/25 bg-white px-3 py-2 text-xs text-[#222222] placeholder-[#222222]/45"
        />

        <div className="grid grid-cols-2 gap-2 lg:grid-cols-1">
          <select
            id="explorer-region-select"
            aria-label="Continent or region filter"
            value={selectedRegion}
            onChange={(e) => handleRegionSelect(e.target.value as RegionFilter)}
            className="w-full rounded-md border border-[#222222]/25 bg-white px-2.5 py-2 text-xs text-[#222222]"
          >
            <option value="all">All Regions</option>
            <option value="Africa">Africa</option>
            <option value="Asia">Asia</option>
            <option value="Europe">Europe</option>
            <option value="North America">North America</option>
            <option value="South America">South America</option>
            <option value="Oceania">Oceania</option>
            <option value="Arctic">Arctic</option>
            <option value="Antarctica">Antarctica</option>
          </select>

          <select
            id="explorer-theme-select"
            aria-label="Historical theme filter"
            value={selectedTheme}
            onChange={(e) => setSelectedTheme(e.target.value as 'all' | ThemeId)}
            className="w-full rounded-md border border-[#222222]/25 bg-white px-2.5 py-2 text-xs text-[#222222]"
          >
            <option value="all">All Themes</option>
            {THEMES.map((t) => (
              <option key={t.id} value={t.id}>
                {t.title}
              </option>
            ))}
          </select>
        </div>

        {(searchQuery || selectedRegion !== 'all' || selectedTheme !== 'all') && (
          <button
            type="button"
            onClick={handleResetFilters}
            className="self-start rounded bg-[#222222] px-2.5 py-1 text-[11px] font-bold text-[#CAC426] hover:bg-[#333333]"
          >
            Clear filters
          </button>
        )}

        <div className="flex max-h-[240px] flex-col gap-1 overflow-y-auto pr-1 lg:max-h-none lg:flex-1">
          {selectedRegion === 'Antarctica' ? (
            <p className="rounded-md border border-[#222222]/20 bg-[#222222] p-3 text-xs text-[#FFFEEC]">
              Antarctica has no permanent Indigenous population.
            </p>
          ) : filteredCommunities.length === 0 ? (
            <p className="rounded-md border border-[#222222]/20 bg-[#222222] p-3 text-xs text-[#FFFEEC]">
              No matching communities found.
            </p>
          ) : (
            filteredCommunities.map((c) => {
              const isSelected = activeCommunity?.id === c.id && !antarcticaNoticeOpen;
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => handleCommunityPick(c)}
                  className={`w-full rounded-md border px-3 py-2 text-left transition-colors ${
                    isSelected
                      ? 'border-[#222222] bg-[#222222] text-[#FFFEEC]'
                      : 'border-transparent hover:border-[#222222]/20 hover:bg-[#222222]/5 text-[#222222]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`text-sm font-bold ${
                        isSelected ? 'text-[#CAC426]' : 'text-[#222222]'
                      }`}
                    >
                      {c.name}
                    </span>
                  </div>
                  <div
                    className={`text-[11px] ${
                      isSelected ? 'text-[#FFFEEC]/75' : 'text-[#222222]/65'
                    }`}
                  >
                    {c.country}
                  </div>
                </button>
              );
            })
          )}
        </div>
      </aside>

      {/* Center Unobstructed Obsidian Ash 3D Globe Stage */}
      <div className="relative min-h-[440px] w-full bg-[#222222] lg:h-full">
        <div className="pointer-events-none absolute inset-x-3 top-3 z-20 flex flex-wrap items-center justify-between gap-2">
          <div
            role="group"
            aria-label="Zoom globe to region"
            className="pointer-events-auto flex flex-wrap gap-1 rounded-md border border-[#FFFEEC]/15 bg-[#222222]/95 p-1"
          >
            {regionTabs.map((tab) => {
              const active = selectedRegion === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => handleRegionSelect(tab.id)}
                  className={`shrink-0 whitespace-nowrap rounded px-2.5 py-1 text-[11px] font-bold transition-colors ${
                    active
                      ? 'bg-[#CAC426] text-[#222222]'
                      : 'text-[#FFFEEC]/80 hover:bg-[#333333] hover:text-[#FFFEEC]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="tabular-nums hidden rounded-md border border-[#FFFEEC]/15 bg-[#222222]/95 px-2.5 py-1 text-[11px] font-medium text-[#FFFEEC]/80 sm:block">
            {Math.abs(cameraCoords.lat).toFixed(1)}°{cameraCoords.lat >= 0 ? 'N' : 'S'} ·{' '}
            {Math.abs(cameraCoords.lng).toFixed(1)}°{cameraCoords.lng >= 0 ? 'E' : 'W'}
          </div>
        </div>

        <Globe3D
          variant="explorer"
          communities={communities}
          visibleCommunityIds={visibleIds}
          selectedCommunityId={antarcticaNoticeOpen ? 'antarctica' : activeCommunity?.id ?? null}
          flyToTarget={flyTarget}
          autoRotate={autoRotate}
          showBorders={showBorders}
          zoomDeltaSignal={zoomSignal}
          onSelectCommunity={(id) => {
            const found = communities.find((c) => c.id === id);
            if (found) handleCommunityPick(found);
          }}
          onSelectAntarctica={() => {
            setAntarcticaNoticeOpen(true);
            setAutoRotate(false);
            setFlyTarget({
              lat: -78,
              lng: 15,
              distance: 2.85,
              nonce: Date.now(),
            });
          }}
          onCameraCoordsChange={setCameraCoords}
        />

        {/* Minimal Floating Bottom Controls */}
        <div className="pointer-events-none absolute inset-x-0 bottom-3 z-20 flex justify-center px-3">
          <div className="pointer-events-auto flex flex-wrap items-center justify-center gap-1.5 rounded-md border border-[#FFFEEC]/15 bg-[#222222]/95 px-2 py-1.5">
            <button
              type="button"
              onClick={() => setZoomSignal({ delta: -0.55, nonce: Date.now() })}
              className="rounded bg-[#FFFEEC] px-2.5 py-1 text-xs font-bold text-[#222222] hover:bg-[#CAC426]"
            >
              +
            </button>
            <button
              type="button"
              onClick={() => setZoomSignal({ delta: 0.55, nonce: Date.now() })}
              className="rounded bg-[#FFFEEC] px-2.5 py-1 text-xs font-bold text-[#222222] hover:bg-[#CAC426]"
            >
              −
            </button>
            <button
              type="button"
              onClick={() => setAutoRotate((r) => !r)}
              className={`rounded px-2.5 py-1 text-xs font-bold transition-colors ${
                autoRotate ? 'bg-[#CAC426] text-[#222222]' : 'bg-[#333333] text-[#FFFEEC]'
              }`}
            >
              Orbit
            </button>
            <button
              type="button"
              onClick={() => setShowBorders((b) => !b)}
              className={`rounded px-2.5 py-1 text-xs font-bold transition-colors ${
                showBorders ? 'bg-[#CAC426] text-[#222222]' : 'bg-[#333333] text-[#FFFEEC]'
              }`}
            >
              Borders
            </button>
            <button
              type="button"
              onClick={() => handleRegionSelect('all')}
              className="rounded bg-[#FFFEEC] px-2.5 py-1 text-xs font-bold text-[#222222] hover:bg-[#CAC426]"
            >
              Reset
            </button>
          </div>
        </div>
      </div>

      {/* Right Concise Preview Card */}
      <aside
        aria-label="Selected Community Preview"
        className="flex flex-col gap-4 border-t border-[#222222]/20 bg-[#FFFEEC] p-5 text-[#222222] lg:overflow-y-auto lg:border-l lg:border-t-0"
      >
        {antarcticaNoticeOpen ? (
          <div className="flex flex-col gap-3">
            <span className="inline-block self-start rounded bg-[#CAC426] px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#222222]">
              Cartographic Note
            </span>
            <h2 className="text-2xl font-extrabold tracking-tight text-[#222222]">
              Antarctica
            </h2>
            <p className="text-sm leading-relaxed text-[#222222]/85">
              Antarctica has no permanent Indigenous population. Polynesian oral histories record ancient far-southern ocean voyaging, while modern stations operate under the 1959 Antarctic Treaty.
            </p>
            <button
              type="button"
              onClick={() => handleRegionSelect('Oceania')}
              className="mt-2 rounded-md bg-[#CAC426] px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-[#222222] hover:bg-[#dcd636]"
            >
              Explore Oceania
            </button>
          </div>
        ) : activeCommunity ? (
          <div className="flex flex-col gap-4">
            <figure className="m-0 overflow-hidden rounded-md border border-[#222222]/25 bg-[#222222]">
              <img
                src={activeCommunity.heroImage.url}
                alt={activeCommunity.heroImage.caption}
                className="aspect-[16/10] w-full object-cover object-top"
              />
              <figcaption className="bg-[#222222] px-3 py-2 text-[10px] text-[#FFFEEC]/80">
                {activeCommunity.heroImage.caption}
              </figcaption>
            </figure>

            <div>
              <div className="inline-block rounded bg-[#CAC426] px-2 py-0.5 text-[11px] font-bold text-[#222222]">
                {activeCommunity.continent} · {activeCommunity.country}
              </div>
              <h2 className="mt-1.5 text-2xl font-extrabold leading-tight tracking-tight text-[#222222]">
                {activeCommunity.name}
              </h2>
              <div className="mt-0.5 text-xs text-[#222222]/65">
                {activeCommunity.locationLabel}
              </div>
            </div>

            <p className="text-sm leading-relaxed text-[#222222]/90">
              {activeCommunity.shortIntro}
            </p>

            <div className="border-t border-[#222222]/15 pt-3 text-xs text-[#222222]/85">
              <span className="font-bold text-[#222222]">Languages:</span>{' '}
              {activeCommunity.languages.join(', ')}
            </div>

            <button
              type="button"
              onClick={() => onOpenProfile(activeCommunity.id)}
              className="mt-auto w-full rounded-md bg-[#CAC426] px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-[#222222] transition-colors hover:bg-[#dcd636]"
            >
              Explore Story
            </button>
          </div>
        ) : (
          <p className="text-sm text-[#222222]/75">
            Select any marker on the globe or choose a community.
          </p>
        )}
      </aside>
    </section>
  );
};
