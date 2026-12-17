import type {
  CommunityRecord,
  GlobalTimelineEvent,
  HistoricalFigure,
  RegionFilter,
  ThemeId,
  TimelineEra,
} from '../types/atlas';

/**
 * Converts geographic latitude and longitude (degrees) into a 3D Cartesian
 * tuple matching Three.js SphereGeometry equirectangular UV orientation:
 *   lng = 0, lat = 0 -> (+radius, 0, 0)
 *   lng = +90E, lat = 0 -> (0, 0, -radius)
 *   lng = -90W, lat = 0 -> (0, 0, +radius)
 *   lat = +90N -> (0, +radius, 0)
 */
export function latLngToVector3Tuple(
  lat: number,
  lng: number,
  radius: number
): [number, number, number] {
  const phi = ((lng + 180) * Math.PI) / 180;
  const theta = ((90 - lat) * Math.PI) / 180;

  const x = -radius * Math.cos(phi) * Math.sin(theta);
  const y = radius * Math.cos(theta);
  const z = radius * Math.sin(phi) * Math.sin(theta);

  return [x, y, z];
}

/**
 * Inverse of latLngToVector3Tuple: converts a 3D point on/around the globe
 * back into latitude & longitude degrees.
 */
export function vector3ToLatLng(x: number, y: number, z: number): { lat: number; lng: number } {
  const r = Math.sqrt(x * x + y * y + z * z);
  if (r === 0) return { lat: 0, lng: 0 };

  const clampedY = Math.max(-1, Math.min(1, y / r));
  const theta = Math.acos(clampedY);
  const lat = 90 - (theta * 180) / Math.PI;

  let phi = Math.atan2(z, -x);
  if (phi < 0) phi += 2 * Math.PI;
  const lng = (phi * 180) / Math.PI - 180;

  return {
    lat: Number(lat.toFixed(2)),
    lng: Number(lng.toFixed(2)),
  };
}

export interface CommunityFilterCriteria {
  search?: string;
  region?: RegionFilter;
  theme?: 'all' | ThemeId;
}

/**
 * Filters communities by search query (name, self-name, country, location, language),
 * geographical region (including the separate Arctic circumpolar filter), and theme.
 */
export function filterCommunities(
  communities: CommunityRecord[],
  criteria: CommunityFilterCriteria
): CommunityRecord[] {
  const query = (criteria.search ?? '').trim().toLowerCase();
  const region = criteria.region ?? 'all';
  const theme = criteria.theme ?? 'all';

  if (region === 'Antarctica') {
    return [];
  }

  return communities.filter((community) => {
    if (region === 'Arctic') {
      if (!community.arctic) return false;
    } else if (region !== 'all') {
      if (community.continent !== region) return false;
    }

    if (theme !== 'all') {
      if (!community.themes.includes(theme)) return false;
    }

    if (query.length > 0) {
      const haystack = [
        community.name,
        community.selfName,
        community.country,
        community.locationLabel,
        community.continent,
        ...community.languages,
      ]
        .join(' ')
        .toLowerCase();
      if (!haystack.includes(query)) return false;
    }

    return true;
  });
}

export function filterHistoricalFigures(
  figures: HistoricalFigure[],
  search: string,
  region: string
): HistoricalFigure[] {
  const query = search.trim().toLowerCase();
  return figures.filter((fig) => {
    if (region !== 'all' && fig.region !== region) return false;
    if (query.length > 0) {
      const haystack = [
        fig.name,
        fig.community,
        fig.countryOrTerritory,
        fig.period,
        fig.shortDescription,
      ]
        .join(' ')
        .toLowerCase();
      if (!haystack.includes(query)) return false;
    }
    return true;
  });
}

export function filterTimelineEvents(
  events: GlobalTimelineEvent[],
  era: TimelineEra
): GlobalTimelineEvent[] {
  const filtered = era === 'all' ? events : events.filter((ev) => ev.era === era);
  return [...filtered].sort((a, b) => a.yearSort - b.yearSort);
}

/**
 * Finds cross-continental related stories sharing at least one theme with the active community.
 */
export function getRelatedCommunities(
  active: CommunityRecord,
  allCommunities: CommunityRecord[],
  limit = 4
): CommunityRecord[] {
  const activeThemes = new Set(active.themes);
  const scored = allCommunities
    .filter((c) => c.id !== active.id)
    .map((candidate) => {
      const sharedThemes = candidate.themes.filter((t) => activeThemes.has(t)).length;
      const crossContinentBonus = candidate.continent !== active.continent ? 1.5 : 0;
      const verifiedBonus = candidate.verified ? 1 : 0;
      return {
        candidate,
        score: sharedThemes * 2 + crossContinentBonus + verifiedBonus,
      };
    })
    .filter((item) => item.score > 1.5)
    .sort((a, b) => b.score - a.score);

  return scored.slice(0, limit).map((item) => item.candidate);
}

export function computeReadingProgress(
  scrollTop: number,
  scrollHeight: number,
  clientHeight: number
): number {
  const scrollable = scrollHeight - clientHeight;
  if (scrollable <= 0) return 0;
  const pct = (scrollTop / scrollable) * 100;
  return Math.max(0, Math.min(100, Math.round(pct)));
}

export function clampSliderPercent(value: number): number {
  if (!Number.isFinite(value)) return 50;
  return Math.max(5, Math.min(95, value));
}
