export type AtlasView =
  | 'home'
  | 'globe'
  | 'continents'
  | 'profile'
  | 'timeline'
  | 'themes';

export type ContinentName =
  | 'Africa'
  | 'Asia'
  | 'Europe'
  | 'North America'
  | 'South America'
  | 'Oceania';

export type RegionFilter = 'all' | ContinentName | 'Arctic' | 'Antarctica';

export type ThemeId =
  | 'LAND AND TERRITORY'
  | 'CULTURE AND IDENTITY'
  | 'LANGUAGE AND KNOWLEDGE'
  | 'RESISTANCE AND SOVEREIGNTY'
  | 'COLONISATION AND DISPLACEMENT'
  | 'ART AND ARCHITECTURE'
  | 'ENVIRONMENT AND TRADITIONAL KNOWLEDGE'
  | 'CULTURAL REVIVAL AND CONTEMPORARY RIGHTS';

export type TimelineEra =
  | 'all'
  | 'Pre-colonial societies'
  | 'Early colonial encounters'
  | 'Resistance movements'
  | 'Land dispossession'
  | 'Cultural preservation'
  | 'Contemporary Indigenous movements';

export interface MediaAsset {
  url: string;
  caption: string;
  community: string;
  location: string;
  credit: string;
  date?: string;
  licence: string;
  mediaKind: 'Archival Photograph' | 'Documentary Photograph' | 'Editorial Landscape Plate' | 'Cartographic Plate';
}

export interface ArtefactDetail {
  title: string;
  category: string;
  description: string;
  communityOrigin: string;
}

export interface CommunityTimelineItem {
  date: string;
  event: string;
}

export interface CommunityProfileSections {
  introBackground: string;
  lifeCulture: {
    knowledge: string;
    food: string;
    architecture: string;
    arts: string;
    language: string;
  };
  timeline: CommunityTimelineItem[];
  resistance: string;
  contributions: string;
  today: string;
  sources: string[];
}

export interface CommunityRecord {
  id: string;
  verified: boolean;
  name: string;
  selfName: string;
  continent: ContinentName;
  arctic?: boolean;
  country: string;
  locationLabel: string;
  lat: number;
  lng: number;
  languages: string[];
  themes: ThemeId[];
  shortIntro: string;
  heroImage: MediaAsset;
  gallery?: MediaAsset[];
  artefact?: ArtefactDetail;
  sections?: CommunityProfileSections;
}

export interface HistoricalFigure {
  id: string;
  name: string;
  community: string;
  relatedCommunityId?: string;
  region: ContinentName;
  countryOrTerritory: string;
  period: string;
  shortDescription: string;
  biography: string;
  legacy: string;
  mediaLabel: string;
  creditNote: string;
  emblemSymbol: 'mountain' | 'spear' | 'horizon' | 'oak' | 'eagle' | 'condor' | 'araucaria' | 'star';
  sources: string[];
}

export interface GlobalTimelineEvent {
  id: string;
  yearSort: number;
  dateLabel: string;
  title: string;
  era: Exclude<TimelineEra, 'all'>;
  region: ContinentName;
  location: string;
  communityName: string;
  relatedCommunityId?: string;
  summary: string;
  contextDetail: string;
  image?: MediaAsset;
}

export interface ThenNowStudy {
  id: string;
  title: string;
  regionLabel: string;
  relatedCommunityId: string;
  centerLngLat: [number, number];
  zoomScale: number;
  thenLabel: string;
  nowLabel: string;
  territorialPolygon: [number, number][];
  secondaryZones?: [number, number][][];
  uncertaintyNote: string;
  territorialChange: string;
  displacementAndMigration: string;
  landRightsAndContinuity: string;
}

export interface ContinentMeta {
  id: ContinentName;
  name: string;
  camera: { lat: number; lng: number; dist: number };
  intro: string;
  examples: string;
  image: MediaAsset;
}

export interface ThemeDefinition {
  id: ThemeId;
  title: string;
  shortSummary: string;
}
