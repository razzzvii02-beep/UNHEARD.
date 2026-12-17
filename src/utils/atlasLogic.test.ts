import test from 'node:test';
import assert from 'node:assert/strict';
import {
  clampSliderPercent,
  computeReadingProgress,
  filterCommunities,
  filterHistoricalFigures,
  filterTimelineEvents,
  getRelatedCommunities,
  latLngToVector3Tuple,
  vector3ToLatLng,
} from './atlasLogic';
import type { CommunityRecord, GlobalTimelineEvent, HistoricalFigure } from '../types/atlas';

const SAMPLE_COMMUNITIES: CommunityRecord[] = [
  {
    id: 'munda',
    verified: true,
    name: 'Munda (Horoko)',
    selfName: 'Horoko',
    continent: 'Asia',
    arctic: false,
    country: 'India',
    locationLabel: 'Chota Nagpur',
    lat: 23.05,
    lng: 85.32,
    languages: ['Mundari'],
    themes: ['LAND AND TERRITORY', 'RESISTANCE AND SOVEREIGNTY'],
    shortIntro: 'Adivasi community of eastern India.',
    heroImage: {
      url: '/src/assets/images/asia_meghalaya_root_bridge_1795594744311.jpg',
      caption: 'Sample',
      community: 'Munda',
      location: 'India',
      credit: 'Sample',
      licence: 'Sample',
      mediaKind: 'Editorial Landscape Plate',
    },
  },
  {
    id: 'sami',
    verified: true,
    name: 'Sámi',
    selfName: 'Sápmelaš',
    continent: 'Europe',
    arctic: true,
    country: 'Norway, Sweden, Finland, Russia',
    locationLabel: 'Sápmi',
    lat: 68.9,
    lng: 23.04,
    languages: ['Northern Sámi'],
    themes: ['LAND AND TERRITORY', 'CULTURAL REVIVAL AND CONTEMPORARY RIGHTS'],
    shortIntro: 'Indigenous people of Sápmi.',
    heroImage: {
      url: '/src/assets/images/arctic_sapmi_tundra_1795594743355.jpg',
      caption: 'Sample',
      community: 'Sámi',
      location: 'Sápmi',
      credit: 'Sample',
      licence: 'Sample',
      mediaKind: 'Editorial Landscape Plate',
    },
  },
  {
    id: 'inuit',
    verified: true,
    name: 'Inuit',
    selfName: 'Inuit',
    continent: 'North America',
    arctic: true,
    country: 'Canada, Greenland, USA',
    locationLabel: 'Arctic',
    lat: 68.5,
    lng: -78.0,
    languages: ['Inuktitut', 'Kalaallisut'],
    themes: ['ENVIRONMENT AND TRADITIONAL KNOWLEDGE'],
    shortIntro: 'Circumpolar Indigenous peoples.',
    heroImage: {
      url: '/src/assets/images/arctic_sapmi_tundra_1795594743355.jpg',
      caption: 'Sample',
      community: 'Inuit',
      location: 'Arctic',
      credit: 'Sample',
      licence: 'Sample',
      mediaKind: 'Editorial Landscape Plate',
    },
  },
];

test('latLngToVector3Tuple and vector3ToLatLng round-trip accurately', () => {
  const cases = [
    { lat: 0, lng: 0 },
    { lat: 23.05, lng: 85.32 },
    { lat: 68.9, lng: 23.04 },
    { lat: -38.74, lng: -72.6 },
    { lat: 53.25, lng: -132.07 },
  ];

  for (const pt of cases) {
    const [x, y, z] = latLngToVector3Tuple(pt.lat, pt.lng, 1.45);
    const radius = Math.sqrt(x * x + y * y + z * z);
    assert.ok(Math.abs(radius - 1.45) < 1e-6);

    const decoded = vector3ToLatLng(x, y, z);
    assert.ok(Math.abs(decoded.lat - pt.lat) < 0.05);
    assert.ok(Math.abs(decoded.lng - pt.lng) < 0.05);
  }
});

test('filterCommunities handles continent, Arctic circumpolar, Antarctica, theme, and search', () => {
  assert.equal(filterCommunities(SAMPLE_COMMUNITIES, { region: 'all' }).length, 3);
  assert.equal(filterCommunities(SAMPLE_COMMUNITIES, { region: 'Arctic' }).length, 2);
  assert.equal(filterCommunities(SAMPLE_COMMUNITIES, { region: 'Antarctica' }).length, 0);
  assert.equal(
    filterCommunities(SAMPLE_COMMUNITIES, { region: 'Asia', theme: 'RESISTANCE AND SOVEREIGNTY' }).length,
    1
  );
  assert.equal(
    filterCommunities(SAMPLE_COMMUNITIES, { search: 'kalaallisut' })[0]?.id,
    'inuit'
  );
});

test('getRelatedCommunities prioritizes cross-continental shared themes', () => {
  const related = getRelatedCommunities(SAMPLE_COMMUNITIES[0], SAMPLE_COMMUNITIES, 2);
  assert.equal(related[0]?.id, 'sami');
});

test('filterHistoricalFigures and filterTimelineEvents filter and sort deterministically', () => {
  const figs: HistoricalFigure[] = [
    {
      id: 'birsa',
      name: 'Birsa Munda',
      community: 'Munda',
      region: 'Asia',
      countryOrTerritory: 'India',
      period: '1875–1900',
      shortDescription: 'Ulgulan leader.',
      biography: '...',
      legacy: '...',
      mediaLabel: 'Archival Illustration',
      creditNote: 'Historical reconstruction',
      emblemSymbol: 'mountain',
      sources: [],
    },
    {
      id: 'lautaro',
      name: 'Lautaro',
      community: 'Mapuche',
      region: 'South America',
      countryOrTerritory: 'Wallmapu',
      period: 'c. 1534–1557',
      shortDescription: 'Mapuche strategist.',
      biography: '...',
      legacy: '...',
      mediaLabel: 'Archival Illustration',
      creditNote: 'Historical reconstruction',
      emblemSymbol: 'araucaria',
      sources: [],
    },
  ];
  assert.equal(filterHistoricalFigures(figs, 'birsa', 'all').length, 1);
  assert.equal(filterHistoricalFigures(figs, '', 'South America')[0]?.id, 'lautaro');

  const events: GlobalTimelineEvent[] = [
    {
      id: 'e2',
      yearSort: 1899,
      dateLabel: '1899',
      title: 'Ulgulan',
      era: 'Resistance movements',
      region: 'Asia',
      location: 'India',
      communityName: 'Munda',
      summary: '...',
      contextDetail: '...',
    },
    {
      id: 'e1',
      yearSort: 1450,
      dateLabel: 'c. 1450',
      title: 'Great Law of Peace',
      era: 'Pre-colonial societies',
      region: 'North America',
      location: 'Great Lakes',
      communityName: 'Haudenosaunee',
      summary: '...',
      contextDetail: '...',
    },
  ];
  const sortedAll = filterTimelineEvents(events, 'all');
  assert.equal(sortedAll[0].id, 'e1');
  assert.equal(filterTimelineEvents(events, 'Resistance movements').length, 1);
});

test('computeReadingProgress and clampSliderPercent stay within bounds', () => {
  assert.equal(computeReadingProgress(0, 2000, 1000), 0);
  assert.equal(computeReadingProgress(500, 2000, 1000), 50);
  assert.equal(computeReadingProgress(1500, 2000, 1000), 100);
  assert.equal(clampSliderPercent(1), 5);
  assert.equal(clampSliderPercent(99), 95);
  assert.equal(clampSliderPercent(NaN), 50);
});
