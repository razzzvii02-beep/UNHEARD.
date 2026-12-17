import type { ContinentMeta, ThemeDefinition } from '../types/atlas';
import { COMMUNITY_PHOTOS } from './communityPhotos';

export const GLOBAL_VERIFIED_STATS = [
  {
    id: 'population',
    target: 476,
    suffix: 'M+',
    label: 'More than 476 million Indigenous people worldwide (~6.2% of the global population).',
  },
  {
    id: 'groups',
    target: 5000,
    suffix: '+',
    label: 'More than 5,000 distinct Indigenous peoples, nations, and language communities.',
  },
  {
    id: 'countries',
    target: 90,
    suffix: '+',
    label: 'Indigenous Peoples live across more than 90 countries on every inhabited continent.',
  },
  {
    id: 'languages',
    target: 4000,
    suffix: '+',
    label: 'Thousands of distinct Indigenous languages spoken, preserving irreplaceable ecological and historical knowledge.',
  },
];

export const DID_YOU_KNOW_FACTS = [
  {
    fact: 'The Haudenosaunee Great Law of Peace (Gayanashagowa) established a federalist confederacy among five—and later six—nations centuries before the United States Constitution, informing early North American debates on representative federation.',
    source: 'Haudenosaunee Confederacy Oral & Archival Records · U.S. Senate Concurrent Resolution 331 (1988)',
  },
  {
    fact: 'In 1908, following Birsa Munda’s Ulgulan ("The Great Tumult"), the Chota Nagpur Tenancy Act was enacted in eastern India, legally recognizing collective Adivasi Khuntkatti land ownership and restricting land transfer to non-tribals.',
    source: 'Government of Bihar & Jharkhand Historical Archives · S.C. Roy (1912)',
  },
  {
    fact: 'Polynesian and Māori navigators crossed thousands of kilometers of open Pacific Ocean in double-hulled waka hourua using star compasses, ocean swell refraction patterns, and bird flight paths without magnetic instruments.',
    source: 'Te Ara – The Encyclopedia of New Zealand · Polynesian Voyaging Society',
  },
  {
    fact: 'Across the Andes, Quechua-speaking communities engineered thousands of hectares of stone-walled agricultural terraces (andenes) with microclimate irrigation, domesticating thousands of native potato, quinoa, and maize varieties.',
    source: 'UNESCO Andean Agricultural Heritage · International Potato Center (CIP)',
  },
  {
    fact: 'In 1989, Norway became the first Nordic state to establish an elected Sámi Parliament (Sámediggi), followed by Sweden (1993) and Finland’s expanded Sámi Parliament (1996), strengthening Sámi language and cultural governance.',
    source: 'Sámediggi Archives · Nordic Sámi Convention Documentation',
  },
  {
    fact: 'In 1992, the High Court of Australia’s Mabo v Queensland (No 2) decision—championed by Torres Strait Islander leader Eddie Koiki Mabo—overturned the colonial legal fiction of terra nullius ("nobody’s land").',
    source: 'High Court of Australia (1992) · AIATSIS',
  },
];

export const REGIONAL_TERMINOLOGY = [
  {
    term: 'Indigenous & First Nations',
    note: 'Widely used across the Americas, Oceania, and United Nations frameworks to recognize peoples with ancestral continuity prior to modern state boundaries.',
  },
  {
    term: 'Adivasi & Scheduled Tribes',
    note: 'In South Asia, Adivasi ("original inhabitants") is a self-chosen collective identity among communities such as the Munda, Gond, Santhal, Bhil, and Khasi.',
  },
  {
    term: 'Aboriginal & Torres Strait Islander',
    note: 'Used in Australia to honor two distinct Indigenous groupings: Aboriginal peoples of the mainland and Tasmania, and Torres Strait Islander peoples of the northern islands.',
  },
  {
    term: 'Circumpolar Peoples',
    note: 'Across the Arctic (Sápmi, Kalaallit Nunaat, northern Canada, Alaska, Siberia), peoples including Inuit, Sámi, and Nenets maintain cross-border kinship and sea-ice/tundra stewardship.',
  },
];

export const CONTINENTS_META: ContinentMeta[] = [
  {
    id: 'Africa',
    name: 'Africa',
    camera: { lat: 4, lng: 20, dist: 2.45 },
    intro: 'From the Kalahari Basin and East African Rift grasslands to the Atlas Mountains, Sahelian dunes, and Central African rainforests, Indigenous communities in Africa preserve millennia-old foraging, pastoralist, and oasis traditions.',
    examples: 'Amazigh, Tuareg, San, Nama, Himba, Maasai, Hadza, Ogiek, Baka, Mbuti, Batwa',
    image: {
      url: COMMUNITY_PHOTOS.maasai.url,
      caption: COMMUNITY_PHOTOS.maasai.caption,
      community: 'Maasai & African Communities',
      location: 'East African Rift Valley',
      credit: COMMUNITY_PHOTOS.maasai.credit,
      licence: COMMUNITY_PHOTOS.maasai.licence,
      mediaKind: COMMUNITY_PHOTOS.maasai.mediaKind,
    },
  },
  {
    id: 'Asia',
    name: 'Asia',
    camera: { lat: 24, lng: 96, dist: 2.5 },
    intro: 'Home to the majority of the world’s Indigenous population—known variously as Adivasi, Scheduled Tribes, Ethnic Minorities, or Indigenous Peoples—spanning India’s forests, the Himalayas, Southeast Asian highlands, Borneo, and Hokkaido.',
    examples: 'Gond, Bhil, Munda, Santhal, Khasi, Garo, Naga, Toda, Ainu, Hmong, Karen, Dayak, Igorot, Orang Asli',
    image: {
      url: COMMUNITY_PHOTOS.khasi.url,
      caption: COMMUNITY_PHOTOS.khasi.caption,
      community: 'Khasi & Adivasi Communities',
      location: 'Meghalaya Highlands, Northeast India',
      credit: COMMUNITY_PHOTOS.khasi.credit,
      licence: COMMUNITY_PHOTOS.khasi.licence,
      mediaKind: COMMUNITY_PHOTOS.khasi.mediaKind,
    },
  },
  {
    id: 'Europe',
    name: 'Europe & Northern Eurasia',
    camera: { lat: 66, lng: 45, dist: 2.3 },
    intro: 'Across Fennoscandia, the Kola Peninsula, and northern Eurasia, the Sámi and northern Indigenous peoples sustain reindeer herding, coastal fisheries, and tundra knowledge across modern national borders.',
    examples: 'Sámi, Nenets, Evenki, Chukchi, Khanty, Mansi, Sakha, Nanai',
    image: {
      url: COMMUNITY_PHOTOS.sami.url,
      caption: COMMUNITY_PHOTOS.sami.caption,
      community: 'Sámi & Circumpolar Peoples',
      location: 'Sápmi, Northern Europe',
      credit: COMMUNITY_PHOTOS.sami.credit,
      licence: COMMUNITY_PHOTOS.sami.licence,
      mediaKind: COMMUNITY_PHOTOS.sami.mediaKind,
    },
  },
  {
    id: 'North America',
    name: 'North America',
    camera: { lat: 47, lng: -100, dist: 2.45 },
    intro: 'Hundreds of First Nations, Native American nations, Inuit, and Alaska Native communities forged constitutional confederacies, cedar coastal architecture, dryland irrigation, and Arctic marine adaptation.',
    examples: 'Inuit, Iñupiat, Yupik, Haudenosaunee, Anishinaabe, Cree, Lakota, Diné, Apache, Cherokee, Haida, Tlingit',
    image: {
      url: COMMUNITY_PHOTOS.haida.url,
      caption: COMMUNITY_PHOTOS.haida.caption,
      community: 'Haida & Northern First Nations',
      location: 'Haida Gwaii, Pacific Northwest',
      credit: COMMUNITY_PHOTOS.haida.credit,
      licence: COMMUNITY_PHOTOS.haida.licence,
      mediaKind: COMMUNITY_PHOTOS.haida.mediaKind,
    },
  },
  {
    id: 'South America',
    name: 'South America',
    camera: { lat: -16, lng: -64, dist: 2.45 },
    intro: 'From high-altitude Andean civilizations and Wallmapu’s unconquered southern territories to the Amazon and Orinoco basins, South American Indigenous peoples transformed global agriculture and defend Earth’s largest rainforests.',
    examples: 'Quechua, Aymara, Mapuche, Yanomami, Kayapó, Guarani, Asháninka, Kogi, Arhuaco, Wayuu, Shipibo-Konibo',
    image: {
      url: COMMUNITY_PHOTOS.quechua.url,
      caption: COMMUNITY_PHOTOS.quechua.caption,
      community: 'Quechua & Andean Communities',
      location: 'Central Andes, South America',
      credit: COMMUNITY_PHOTOS.quechua.credit,
      licence: COMMUNITY_PHOTOS.quechua.licence,
      mediaKind: COMMUNITY_PHOTOS.quechua.mediaKind,
    },
  },
  {
    id: 'Oceania',
    name: 'Oceania & The Pacific',
    camera: { lat: -22, lng: 148, dist: 2.55 },
    intro: 'Encompassing the world’s oldest continuous cultures in Australia (60,000+ years), Torres Strait maritime nations, Aotearoa’s Māori iwi, and oceanic navigators across Polynesia, Melanesia, and Micronesia.',
    examples: 'Aboriginal Australian peoples, Torres Strait Islander peoples, Māori, Kanak, iTaukei, Chamorro, Samoan, Tongan, Native Hawaiian, Rapa Nui, Papuan',
    image: {
      url: COMMUNITY_PHOTOS.maori.url,
      caption: COMMUNITY_PHOTOS.maori.caption,
      community: 'Māori & Pacific Communities',
      location: 'Aotearoa / Oceania',
      credit: COMMUNITY_PHOTOS.maori.credit,
      licence: COMMUNITY_PHOTOS.maori.licence,
      mediaKind: COMMUNITY_PHOTOS.maori.mediaKind,
    },
  },
];

export const THEMES: ThemeDefinition[] = [
  {
    id: 'LAND AND TERRITORY',
    title: 'Land and Territory',
    shortSummary: 'Collective stewardship, ancestral homelands, and legal battles against dispossession.',
  },
  {
    id: 'CULTURE AND IDENTITY',
    title: 'Culture and Identity',
    shortSummary: 'Kinship systems, self-identification, oral traditions, and living community life.',
  },
  {
    id: 'LANGUAGE AND KNOWLEDGE',
    title: 'Language and Knowledge',
    shortSummary: 'Endangered languages, ecological science, celestial navigation, and oral archives.',
  },
  {
    id: 'RESISTANCE AND SOVEREIGNTY',
    title: 'Resistance and Sovereignty',
    shortSummary: 'Treaties, uprisings, diplomacy, and self-determination across colonial empires.',
  },
  {
    id: 'COLONISATION AND DISPLACEMENT',
    title: 'Colonisation and Displacement',
    shortSummary: 'Border partitions, residential schools, extractive frontiers, and forced removals.',
  },
  {
    id: 'ART AND ARCHITECTURE',
    title: 'Art and Architecture',
    shortSummary: 'Carved meeting houses, formline art, living root bridges, rock art, and textiles.',
  },
  {
    id: 'ENVIRONMENT AND TRADITIONAL KNOWLEDGE',
    title: 'Environment & Traditional Knowledge',
    shortSummary: 'Cool-burning fire stewardship, pastoral mobility, rainforest guardianship, and biodiversity.',
  },
  {
    id: 'CULTURAL REVIVAL AND CONTEMPORARY RIGHTS',
    title: 'Cultural Revival & Contemporary Rights',
    shortSummary: 'Language immersion nests, UNDRIP advocacy, land restitution, and cultural resurgence.',
  },
];
