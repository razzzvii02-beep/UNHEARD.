import type { CommunityRecord } from '../types/atlas';
import { communityHero } from './communityHelper';

export const OCEANIA_EXTENDED_PROFILES: CommunityRecord[] = [
  {
    id: 'torres-strait',
    verified: true,
    name: 'Torres Strait Islander Peoples',
    selfName: 'Zenadth Kes Peoples',
    continent: 'Oceania',
    arctic: false,
    country: 'Australia (Torres Strait Islands)',
    locationLabel: 'Zenadth Kes (Torres Strait Archipelago)',
    lat: -10.1,
    lng: 142.3,
    languages: ['Kala Lagaw Ya', 'Meriam Mir', 'Yumplatok (Torres Strait Creole)'],
    themes: ['LAND AND TERRITORY', 'RESISTANCE AND SOVEREIGNTY', 'CULTURE AND IDENTITY'],
    shortIntro:
      'Seafaring Melanesian-heritage Islanders of Zenadth Kes; Eddie Koiki Mabo’s 1992 High Court victory overturned terra nullius across Australia.',
    heroImage: communityHero('torres-strait', 'Torres Strait Islander Peoples', 'Australia (Torres Strait Islands)'),
    artefact: {
      title: 'Dhari Headdress & 1992 Mabo High Court Judgment',
      category: 'Maritime Regalia & Constitutional Land Law',
      communityOrigin: 'Zenadth Kes (Mer / Murray Island & Western Islands)',
      description:
        'Featured on the official Torres Strait Islander Flag, the woven rattan dhari headdress crowned with white reef-heron feathers represents unity across all island clusters during ceremony. In 1992, Meriam elder Eddie Koiki Mabo and co-plaintiffs won the High Court ruling affirming unbroken pre-colonial gardening boundary titles (Malo’s Law).',
    },
    sections: {
      introBackground:
        'Inhabiting the coral reefs, volcanic eastern islands (Mer, Dauar, Waier), and sandy central cays between Cape York and Papua New Guinea, Zenadth Kes Peoples are culturally Melanesian mariners governed by Malo’s Law ("keep to your own garden boundary"). Distinct from mainland Aboriginal nations, Islanders sustained ocean canoe trade linking PNG and Cape York for millennia.',
      lifeCulture: {
        knowledge: 'Monsoon sea-current navigation (Kuki and Sager wind calendars), dugong and green-turtle marine stewardship, and volcanic basalt-wall terrace gardening on Mer.',
        food: 'Green sea turtle, dugong, reef crayfish, spanish mackerel, yams, taro, bananas cooked in underground amai earth ovens, and coconut milk.',
        architecture: 'Elevated bamboo-and-pandanus coastal houses sheltered beneath coconut groves, plus traditional coral-stone fish traps.',
        arts: 'Intricate turtleshell dance masks, carved hourglass warup drums, Bernard Namok’s iconic Torres Strait Flag (1992), and contemporary linocut printmaking.',
        language: 'Eastern Islanders speak Meriam Mir (a Papuan language), while Western and Central Islanders speak Kala Lagaw Ya (Pama-Nyungan) alongside Yumplatok.',
      },
      timeline: [
        { date: '1898', event: 'Cambridge Anthropological Expedition records Meriam Mir star lore, music, and garden inheritance maps—later proving crucial legal evidence.' },
        { date: '1936', event: 'Maritime Strike: Torres Strait pearling crews stage a four-month strike winning self-control over island councils and earnings.' },
        { date: '1992', event: 'Mabo v Queensland (No 2) High Court decision overturns terra nullius across Australia, affirming Indigenous Native Title.' },
        { date: '2022', event: 'UN Human Rights Committee rules in favor of Torres Strait Eight climate petitioners, finding Australia violated Indigenous cultural rights over rising seas.' },
      ],
      resistance:
        'From the 1936 Maritime Strike against oppressive protectorate wages to Eddie Koiki Mabo’s ten-year court battle and the 2022 UN Human Rights Committee climate ruling won by Torres Strait Eight Islanders defending low-lying islands from sea-level rise, Zenadth Kes has repeatedly reshaped global Indigenous law.',
      contributions:
        'Mabo (1992) transformed property law across Australia and the Commonwealth, while the 2022 Torres Strait UN climate decision set humanity’s first international precedent linking climate inaction to Indigenous cultural rights violations.',
      today:
        'Islanders defend coastal seawalls, strengthen Meriam Mir and Kala Lagaw Ya schools, manage sea-ranger patrols, and showcase vibrant islander art and music globally.',
      sources: [
        'High Court of Australia: Mabo and Others v Queensland (No 2) [1992] HCA 23.',
        'Nonie Sharp, Stars of Tagai: The Torres Strait Islanders (Aboriginal Studies Press, 1993).',
        'UN Human Rights Committee Decision: Daniel Billy et al. v. Australia (2022).',
      ],
    },
  },
  {
    id: 'kanak',
    verified: true,
    name: 'Kanak',
    selfName: 'Kanak',
    continent: 'Oceania',
    arctic: false,
    country: 'New Caledonia (Kanaky)',
    locationLabel: 'Grande Terre & Loyalty Islands (Kanaky)',
    lat: -21.2,
    lng: 165.4,
    languages: ['28 Kanak Oceanic languages (e.g., Drehu, Nengone, Paicî, Ajië)', 'French'],
    themes: ['RESISTANCE AND SOVEREIGNTY', 'ART AND ARCHITECTURE', 'LAND AND TERRITORY'],
    shortIntro:
      'Melanesian Indigenous people of Grande Terre and the Loyalty Islands renowned for carved grand cases (chiefly roundhouses) and self-determination struggles.',
    heroImage: communityHero('kanak', 'Kanak', 'New Caledonia (Kanaky)'),
    artefact: {
      title: 'Grand Case Roof Spire (Flèche Faîtière) & Ceremonial Jade Axe',
      category: 'Melanesian Sacred Architecture & Diplomacy',
      communityOrigin: 'Kanak, Grande Terre & Lifou',
      description:
        'Crowning the towering conical roof of the chiefly grand case meeting house, the carved hardwood flèche faîtière depicts ancestral faces guarded by conch shells—standing today as the central emblem of the Kanaky flag. Polished green nephrite ceremonial axes symbolize peace pacts between clans.',
    },
    sections: {
      introBackground:
        'Inhabiting New Caledonia (Kanaky) for over 3,000 years since early Lapita ocean voyagers arrived, the Kanak speak 28 distinct Oceanic languages grouped across eight customary areas (aires coutumières). Settled around terraced irrigated taro slopes and sacred yam mounds, Kanak clans preserve profound reciprocity governed by the Coutume exchange of yams and mats.',
      lifeCulture: {
        knowledge: 'Monumental irrigated mountain taro terraces (tarodières), multi-season yam horticulture guiding the ceremonial calendar, and dual-outrigger ocean canoe building.',
        food: 'Bougna—yam, taro, sweet potato, chicken or reef fish wrapped in banana leaves with fresh coconut milk and baked slowly over hot volcanic stones.',
        architecture: 'Towering circular chiefly meeting houses (grandes cases) capped with carved houp-wood flèches faîtières symbolizing clan ancestors.',
        arts: 'Carved wooden doorframes (chambranles), nephrite jade ceremonial blades (ostensoirs), bamboo incised narrative maps, and modern Kaneka reggae-folk music.',
        language: '28 Kanak languages are preserved across community radio, the Académie des Langues Kanak, and primary education.',
      },
      timeline: [
        { date: '1878 & 1917', event: 'Great Kanak Insurrections led by Grand Chief Ataï (1878) and Chief Noël (1917) oppose French settler cattle-ranch land seizures and head taxes.' },
        { date: '1984–1988', event: 'Led by Jean-Marie Tjibaou, the FLNKS independence movement secures the Matignon Accords (1988) dismantling colonial inequities.' },
        { date: '1998–2021', event: 'Nouméa Accord recognizes Kanak identity, launches the Tjibaou Cultural Centre, and mandates three self-determination referendums.' },
      ],
      resistance:
        'From Chief Ataï’s 1878 uprising against colonial cattle enclosures to Jean-Marie Tjibaou’s 1980s diplomatic mobilization and Matignon/Nouméa Accords, Kanak resistance transformed "Kanak" from a colonial slur into a proud sovereign identity and gained UN decolonization oversight.',
      contributions:
        'The Jean-Marie Tjibaou Cultural Centre in Nouméa—co-designed with Renzo Piano around towering modern interpretations of Kanak cases—stands as a landmark of contemporary Pacific architecture.',
      today:
        'Kanak leaders, Customary Senate elders, women’s collectives, and youth negotiate institutional futures, nickel-mining environmental safeguards, and customary land restitution across Grande Terre and the Loyalty Islands.',
      sources: [
        'Alban Bensa & Jean-Claude Rivierre, Les Chemins de l’Alliance (1982).',
        'Jean-Marie Tjibaou, La Présence Kanak (Éditions Odile Jacob, 1996).',
        'Nouméa Accord (Accord sur la Nouvelle-Calédonie, 1998).',
      ],
    },
  },
  {
    id: 'itaukei',
    verified: true,
    name: 'iTaukei (Indigenous Fijians)',
    selfName: 'iTaukei ("Owners of the Land")',
    continent: 'Oceania',
    arctic: false,
    country: 'Fiji',
    locationLabel: 'Viti Levu, Vanua Levu & Lau Archipelago',
    lat: -17.8,
    lng: 178.0,
    languages: ['Fijian / Vosa Vakaviti (Oceanic)', 'English'],
    themes: ['ART AND ARCHITECTURE', 'ENVIRONMENT AND TRADITIONAL KNOWLEDGE', 'CULTURE AND IDENTITY'],
    shortIntro:
      'Pacific island nation maintaining drua double-hulled sailing traditions, masi barkcloth artistry, and locally managed marine tabus.',
    heroImage: communityHero('itaukei', 'iTaukei (Indigenous Fijians)', 'Fiji'),
    artefact: {
      title: 'Camakau / Drua Double-Hulled Canoe & Masi Barkcloth',
      category: 'Oceanic Naval Engineering & Ceremonial Textile',
      communityOrigin: 'iTaukei, Lau Islands & Viti Levu',
      description:
        'Measuring up to 30 meters long, the iTaukei drua double-hulled ocean voyaging canoe was engineered by hereditary Lauan carpenters (mataisau) to carry over 100 sailors swiftly into open winds without turning around—by simply reversing its crab-claw sail. Alongside it, women hammer and stencil mulberry bark into masi cloths.',
    },
    sections: {
      introBackground:
        'Descended from Lapita oceanic pioneers arriving over 3,000 years ago at the crossroads of Melanesia and Polynesia, the iTaukei ("owners of the land") hold roughly 87% of Fiji’s land under collective mataqali clan title—never alienated during British colonial rule thanks to early land-protection statutes.',
      lifeCulture: {
        knowledge: 'Qoliqoli traditional inshore reef tenure using periodic seasonal no-take zones (tabu) to rebuild fish stocks, plus multi-island drua boatbuilding.',
        food: 'Dalo (taro), cassava, kokoda (reef fish cured in lime and coconut cream), lovo underground earth-oven feasts, and ceremonial yaqona (kava) hospitality.',
        architecture: 'Steep-gabled woven-reed bure halls built cleanly with coconut-sennit magimagi lashings (zero nails) to flex safely in tropical cyclones.',
        arts: 'Intricate stenciled masi barkcloth (Vatulele and Cakaudrove), incised hardwood tanoa kava bowls, whale-tooth tabua ceremonial gifts, and polyphonic meke dance-chants.',
        language: 'Standard Fijian (Bauan) coexists with rich regional western and Lauan dialects across schools, parliament, and media.',
      },
      timeline: [
        { date: '1874', event: 'Deed of Cession: Ratu Seru Cakobau and Fijian chiefs cede sovereignty to Britain while securing protection of iTaukei communal mataqali lands.' },
        { date: '1970', event: 'Fiji gains independence, affirming collective native land stewardship via the iTaukei Land Trust Board.' },
        { date: '1997–Present', event: 'Fijian villages launch the Fiji Locally Managed Marine Area (FLMMA) network, restoring coral reefs across hundreds of qoliqoli.' },
      ],
      resistance:
        'Early 20th-century Apolosi R. Nawai founded the Viti Kabani cooperative to challenge European trading monopolies on banana exports, while collective land stewardship preserved community ownership over nearly 90% of Fiji’s territory through colonial rule.',
      contributions:
        'Fiji’s Locally Managed Marine Area (FLMMA) movement—grounded directly in traditional iTaukei tabu reef closures—is studied globally as a blueprint for community coral conservation.',
      today:
        'iTaukei communities lead Pacific climate-displacement advocacy, traditional Uto ni Yalo blue-water voyaging revival, and sustainable reef fisheries.',
      sources: [
        'Epeli Hauʻofa, We Are the Ocean (University of Hawaiʻi Press, 2008).',
        'Fergus Clunie, Yalo i Viti: Shades of Viti (Fiji Museum, 1986).',
        'Fiji Locally Managed Marine Area Network (FLMMA) & iTaukei Affairs Records.',
      ],
    },
  },
  {
    id: 'chamorro',
    verified: true,
    name: 'Chamorro (CHamoru)',
    selfName: 'CHamoru / Taotao Tano’ ("People of the Land")',
    continent: 'Oceania',
    arctic: false,
    country: 'Guam (Guåhan) & Northern Mariana Islands',
    locationLabel: 'Mariana Archipelago, Western Micronesia',
    lat: 13.45,
    lng: 144.78,
    languages: ['CHamoru (Austronesian)', 'English'],
    themes: ['ART AND ARCHITECTURE', 'COLONISATION AND DISPLACEMENT', 'CULTURAL REVIVAL AND CONTEMPORARY RIGHTS'],
    shortIntro:
      'Micronesian navigators who built iconic limestone latte-stone house pillars and navigated centuries of Spanish, Japanese, and U.S. militarization.',
    heroImage: communityHero('chamorro', 'Chamorro (CHamoru)', 'Guam & Northern Mariana Islands'),
    artefact: {
      title: 'Limestone Latte Stone Pillars (Haligi & Tasa) & Flying Proa',
      category: 'Monumental Architecture & Outrigger Design',
      communityOrigin: 'CHamoru, Guåhan, Tinian & Saipan',
      description:
        'Erected in twin parallel rows between 800 and 1700 CE, massive quarried limestone haligi shafts crowned with hemispherical coral capstones (tasa) elevated chiefly homes and canoe houses safely above typhoons and humidity—represented today as the enduring symbol of CHamoru resilience. Early European sailors marveled at the CHamoru sakman ("flying proa") outrigger canoes outrunning any European vessel.',
    },
    sections: {
      introBackground:
        'Settling the Mariana Islands over 3,500 years ago via one of humanity’s longest open-ocean crossings (over 2,000 km), the CHamoru built matrilineal coastal societies centered on ancestral latte architecture and ultrafast sakman outrigger canoes.',
      lifeCulture: {
        knowledge: 'Asymmetric-hull sakman hydrodynamics, typhoon-resistant stone-and-thatch joinery, and non-visual star compass navigation.',
        food: 'Red achote-tinted rice, kelaguen (citrus-cured fish or chicken with coconut), taro, breadfruit, coconut-crab delicacies, and fina’denne’ dipping sauce.',
        architecture: 'Paired limestone latte pillar foundations supporting elevated A-frame timber dwellings.',
        arts: 'Pandanus-palm fiber weaving, carved latte stone jewelry, belembaotuyan one-string gourd bows, and chamorrita improvised call-and-response verse.',
        language: 'CHamoru is an independent Western Malayo-Polynesian language enjoying active revival in Guåhan and CNMI immersion programs.',
      },
      timeline: [
        { date: '1668–1695', event: 'Spanish-Chamorro Wars: Leaders including Chief Hurao resist forced mission conversion until devastating disease and forcible reduction into Guam.' },
        { date: '1941–1944', event: 'Japanese World War II occupation subjects CHamoru families to forced labor and massacres (Fena/Manenggon) prior to U.S. recapture.' },
        { date: '1950–Present', event: 'Guam Organic Act grants U.S. citizenship while CHamoru organizers campaign against nuclear/military land takings and for decolonization.' },
      ],
      resistance:
        'In 1671 Maga’låhi Hurao famously rallied warriors against Spanish forts; in the 20th century, leaders like Agueda Iglesias Johnston protected CHamoru language in schools despite wartime bans, while today’s Prutehi Litekyan ("Save Ritidian") defends endangered limestone forest and ancient village sites from military expansion.',
      contributions:
        'The CHamoru sakman "flying proa" transformed European maritime design after Dampier and Anson documented its asymmetric hull speed in the 17th–18th centuries.',
      today:
        'Across Guåhan, Saipan, Tinian, and Rota, CHamoru navigators launch newly carved sakman canoes, publish CHamoru literature, and pursue UN-monitored self-determination.',
      sources: [
        'Lawrence J. Cunningham, Ancient Chamorro Society (Bess Press, 1992).',
        'Laura Marie Torres Souder, Daughters of the Island: Contemporary Chamorro Women Organizers on Guam (1992).',
        'Michael Lujan Bevacqua & Guampedia Archives (University of Guam).',
      ],
    },
  },
  {
    id: 'samoan',
    verified: true,
    name: 'Samoan (Tagata Samoa)',
    selfName: 'Tagata Sāmoa',
    continent: 'Oceania',
    arctic: false,
    country: 'Samoa & American Samoa',
    locationLabel: 'Samoan Archipelago, Central Polynesia',
    lat: -13.8,
    lng: -172.1,
    languages: ['Gagana Sāmoa (Polynesian)', 'English'],
    themes: ['CULTURE AND IDENTITY', 'ART AND ARCHITECTURE', 'RESISTANCE AND SOVEREIGNTY'],
    shortIntro:
      'Polynesian society governed by Fa’a Sāmoa and matai chiefly councils, preserving siapo barkcloth, open-sided fale architecture, and tatau artistry.',
    heroImage: communityHero('samoan', 'Samoan (Tagata Samoa)', 'Samoa & American Samoa'),
    artefact: {
      title: 'Fine Pandanus Mat (ʻIe Tōga) & Tatau Comb Craft',
      category: 'Living Genealogy & Hand-Tapped Body Art',
      communityOrigin: 'Tagata Sāmoa, Upolu, Savaiʻi & Tutuila',
      description:
        'Split from bleached laufala pandanus leaves to thread-thin fineness over months or years by Samoan women, the ceremonial ʻie tōga carries ancestral names and seals treaties, weddings, and apologies. Equally enduring, the Samoan peʻa and malu hand-tapped tatau traditions preserve ancient bone-comb motifs unbroken across colonial prohibition.',
    },
    sections: {
      introBackground:
        'Inhabiting the volcanic Samoan Islands for nearly 3,000 years as a cradle of Polynesian navigation and oral tradition, Tagata Sāmoa govern community life through Fa’a Sāmoa ("the Samoan way")—built on extended family (‘āiga), service (tautua), and matai chiefly councils stewarding over 80% of Samoa’s land as inalienable customary title.',
      lifeCulture: {
        knowledge: 'Alia double-hulled canoe seamanship, agroforestry pairing breadfruit, banana, and taro beneath coconut canopy, and oratory (lauga) diplomacy.',
        food: 'Palusami (young taro leaves baked in coconut cream), oka raw fish in coconut milk, roasted taro, breadfruit, and Samoan koko (cacao).',
        architecture: 'Monumental elliptical open-sided fale tele council pavilions lashed smoothly with braided coconut-husk ʻafa cordage and shuttered with woven polo blinds.',
        arts: 'Siapo paper-mulberry barkcloth stenciled with clay and candlenut soot, ʻie tōga fine mats, siva Samoa dance, and Suluʻape-lineage tatau tattooing.',
        language: 'Gagana Sāmoa is an official national tongue thriving in parliament, global Samoan diaspora communities, and literature (such as Albert Wendt and Sia Figiel).',
      },
      timeline: [
        { date: '1926–1936', event: 'Mau Movement ("O le Mau"): Nonviolent Samoan independence movement led by Tupua Tamasese Lealofi III defies New Zealand colonial administration ("Samoa Mo Samoa").' },
        { date: '1962', event: 'Independent State of Western Samoa becomes the first Pacific Island nation in modern history to regain full independence.' },
        { date: '2019–Present', event: 'UNESCO recognizes ʻie tōga fine mats; Samoan athletes, writers, and climate advocates champion Pacific oceanic solidarity.' },
      ],
      resistance:
        'After the 1918 influenza tragedy, the peaceful Mau movement united Samoan chiefs and women across Upolu and Savaiʻi in nonviolent tax boycotts and civil assemblies—enduring the 1929 Black Saturday shootings in Apia until becoming the first modern Polynesian nation to achieve independence in 1962.',
      contributions:
        'Samoa pioneered 20th-century Pacific decolonization, while Samoan master tufuga tā tatau artists led the worldwide revival of Polynesian hand-tapped tattooing.',
      today:
        'With vibrant communities across Samoa, American Samoa, Aotearoa, Australia, and the United States, Tagata Sāmoa sustain matai governance, custom land protection, and powerful Pacific climate leadership.',
      sources: [
        'Malama Meleiseā, Lagaga: A Short History of Western Samoa (1987).',
        'Michael J. Field, Mau: Samoa’s Struggle for Freedom (1984).',
        'Albert Wendt, Sons for the Return Home (1973) & UNESCO ʻIe Samoa Archives.',
      ],
    },
  },
  {
    id: 'tongan',
    verified: true,
    name: 'Tongan (Kakai Tonga)',
    selfName: 'Kakai Tonga',
    continent: 'Oceania',
    arctic: false,
    country: 'Tonga',
    locationLabel: 'Tongatapu, Haʻapai & Vavaʻu Archipelagos',
    lat: -21.1,
    lng: -175.2,
    languages: ['Lea Faka-Tonga (Polynesian)', 'English'],
    themes: ['CULTURE AND IDENTITY', 'RESISTANCE AND SOVEREIGNTY', 'ART AND ARCHITECTURE'],
    shortIntro:
      'The only Pacific island kingdom never formally colonized by a European power, famous for ancient Ha’amonga ’a Maui stone trilithon and kalia voyaging canoes.',
    heroImage: communityHero('tongan', 'Tongan (Kakai Tonga)', 'Tonga'),
    artefact: {
      title: 'Haʻamonga ʻa Maui Trilithon & Royal Ngatu Barkcloth',
      category: 'Megalithic Astronomy & Monumental Tapa',
      communityOrigin: 'Kakai Tonga, Tongatapu',
      description:
        'Erected around 1200 CE under Tuʻi Tonga Tuʻitātui, three 40-ton quarried coral-limestone monoliths form the Haʻamonga ʻa Maui gateway aligned precisely with summer and winter solstice sunrises. On state occasions, village women collectives (kautaha) fuse beaten mulberry bark into hundreds-of-meters-long painted ngatu tapestries.',
    },
    sections: {
      introBackground:
        'Settled roughly 2,850 years ago as the founding heart of Polynesian Lapita culture, Tonga evolved into a far-flung oceanic maritime empire under the Tuʻi Tonga dynasty spanning Niue, Rotuma, and parts of Samoa and Fiji. In 1875 King George Tupou I codified a constitutional monarchy barring land sale to foreigners—making Tonga the sole Pacific nation never formally colonized.',
      lifeCulture: {
        knowledge: 'Kalia double-hulled canoe celestial navigation across central Polynesia, coral-megalithic masonry (langi royal tombs), and solstice astronomy.',
        food: 'Lu pulu (taro leaves baked with coconut cream), ʻota ʻika raw tuna in lime and coconut milk, yam (ʻufi) harvests, and roasted suckling pig.',
        architecture: 'Stepped coral-slab royal burial mounds (langi) at Muʻa, oval timber-lashed fale fakamanuka pavilions, and megalithic trilithon.',
        arts: 'Monumental ngatu (tapa) barkcloth, kie hingoa fine pandanus mats, lakalaka group dance-poetry (UNESCO Intangible Heritage), and nose-flute (fangufangu).',
        language: 'Lea Faka-Tonga preserves distinct royal, chiefly, and everyday honorific registers actively taught across Tonga and global Tongan communities.',
      },
      timeline: [
        { date: 'c. 1200 CE', event: 'Tuʻi Tonga maritime dynasty builds royal coral langi tombs at Lapaha and the Haʻamonga ʻa Maui solstice trilithon.' },
        { date: '1875', event: 'Constitution of Tonga prohibits selling land to non-Tongans, safeguarding Tongan soil sovereignty across the colonial era.' },
        { date: '2008 & 2022', event: 'UNESCO proclaims Tonga’s Lakalaka dance Intangible Heritage (2008); Hunga Tonga eruption triggers worldwide Tongan diaspora mutual aid (2022).' },
      ],
      resistance:
        'Through savvy statecraft, constitutional codification (1875), and absolute prohibition on foreign freehold land ownership, King Tupou I and Tongan nobles preserved Tonga’s sovereign monarchy and land base even while signing a 1900 Treaty of Friendship with Britain.',
      contributions:
        'Lapaha’s coral-slab archaeology illuminates Polynesian statecraft, while Tongan anthropologist Epeli Hauʻofa transformed Pacific scholarship with "Our Sea of Islands."',
      today:
        'Kakai Tonga balance deep customary fahu kinship obligations, rebuilding after the 2022 Hunga Tonga volcanic tsunami, climate advocacy, and global sports and scholarly achievements.',
      sources: [
        'Ian C. Campbell, Island Kingdom: Tonga Ancient and Modern (Canterbury University Press, 2001).',
        'UNESCO Intangible Cultural Heritage: Lakalaka, Dances and Sung Speeches of Tonga (2008).',
        'Constitution of the Kingdom of Tonga (1875, Land Tenure Clauses).',
      ],
    },
  },
  {
    id: 'native-hawaiian',
    verified: true,
    name: 'Native Hawaiian (Kānaka Maoli)',
    selfName: 'Kānaka Maoli / Kānaka ʻŌiwi',
    continent: 'Oceania',
    arctic: false,
    country: 'Hawaiʻi (United States)',
    locationLabel: 'Ka Pae ʻĀina o Hawaiʻi (Hawaiian Archipelago)',
    lat: 20.8,
    lng: -156.3,
    languages: ['ʻŌlelo Hawaiʻi (Polynesian)', 'Hawaiian Creole / English'],
    themes: ['LANGUAGE AND KNOWLEDGE', 'CULTURAL REVIVAL AND CONTEMPORARY RIGHTS', 'LAND AND TERRITORY'],
    shortIntro:
      'Polynesian voyagers who engineered ahupuaʻa watershed management and loko iʻa fishponds, now leading ʻŌlelo Hawaiʻi immersion and Hōkūleʻa celestial voyaging revival.',
    heroImage: communityHero('native-hawaiian', 'Native Hawaiian (Kānaka Maoli)', 'Hawaiʻi'),
    artefact: {
      title: 'Hōkūleʻa Double-Hulled Canoe & Loko Iʻa Fishponds',
      category: 'Non-Instrument Celestial Navigation & Aquaculture',
      communityOrigin: 'Kānaka ʻŌiwi, Ka Pae ʻĀina o Hawaiʻi',
      description:
        'Built in 1975 by the Polynesian Voyaging Society without modern compasses or GPS, Hōkūleʻa ("Star of Gladness") sailed to Tahiti guided solely by Micronesian master Mau Piailug and stars—sparking the Hawaiian Renaissance. Across Hawaiian coasts, dry-stacked basalt loko iʻa fishponds farmed millions of pounds of mullet and milkfish naturally.',
    },
    sections: {
      introBackground:
        'Guided across thousands of kilometers of open Pacific from the Marquesas and Tahiti by star compasses, Kānaka Maoli developed sophisticated ridge-to-reef ahupuaʻa land divisions across Hawaiʻi’s eight volcanic islands. In 1810 Kamehameha I unified the sovereign Hawaiian Kingdom, achieving international treaty recognition and universal literacy before the illegal 1893 overthrow backed by U.S. Marines.',
      lifeCulture: {
        knowledge: 'Ahupuaʻa mountain-to-ocean watershed governance, loʻi kalo gravity-irrigated taro terraces, coastal loko iʻa stone fishponds, and celestial star-line wayfinding.',
        food: 'Poi (pounded kalo taro corm), lūʻau taro leaf stew, poke seasoned reef fish, kalua pig baked in imu earth ovens, and ʻulu breadfruit.',
        architecture: 'Dry-stacked basalt heiau temples and rock-wall fishpond sluices (mākāhā) engineered without mortar.',
        arts: 'Sacred hula kahiko chant-and-dance storytelling, intricate featherwork (ʻahu ʻula cloaks), kapa barkcloth, slack-key guitar (kī hōʻalu), and modern heʻe nalu surfing heritage.',
        language: 'Banned in public schools in 1896, ʻŌlelo Hawaiʻi roared back via Pūnana Leo preschools (1984) into PhD programs and tens of thousands of speakers.',
      },
      timeline: [
        { date: '1840–1893', event: 'Hawaiian Kingdom becomes an internationally recognized constitutional monarchy with >90% literacy before the illegal 1893 overthrow of Queen Liliʻuokalani.' },
        { date: '1897', event: 'Over 21,000 Kānaka Maoli sign the Kūʻē Petitions successfully blocking formal Senate treaty annexation.' },
        { date: '1976', event: 'Hōkūleʻa sails from Hawaiʻi to Tahiti without instruments; Protect Kahoʻolawe ʻOhana halts U.S. Navy bombing of sacred island.' },
        { date: '1984 & 2019', event: 'First Pūnana Leo Hawaiian immersion preschool opens; Kiaʻi Mauna defenders halt telescope construction on sacred Maunakea.' },
      ],
      resistance:
        'Queen Liliʻuokalani’s dignified protest and the 1897 Kūʻē Petitions mobilized 90% of adult Native Hawaiians against annexation. Since the 1970s Hawaiian Renaissance—led by Kahoʻolawe activists, Pūnana Leo language founders, and Maunakea protectors—Kānaka Maoli reclaimed sacred lands, water rights, and cultural pride.',
      contributions:
        'Native Hawaiians gifted surfing (heʻe nalu) to global sport, pioneered the worldwide indigenous immersion-nest language movement (Pūnana Leo), and revitalized non-instrument oceanic navigation across the Pacific.',
      today:
        'Communities restore loko iʻa fishponds on Molokaʻi and Oʻahu, sail Hōkūleʻa on its Moananuiākea Pacific-wide voyage, expand ʻŌlelo Hawaiʻi journalism, and advocate for sovereign land trusts.',
      sources: [
        'Noenoe K. Silva, Aloha Betrayed: Native Hawaiian Resistance to American Colonialism (Duke University Press, 2004).',
        'Sam Low, Hawaiki Rising: Hōkūleʻa, Nainoa Thompson, and the Hawaiian Renaissance (2013).',
        'U.S. Public Law 103-150 (1993 Apology Resolution for the 1893 Overthrow).',
      ],
    },
  },
  {
    id: 'rapa-nui',
    verified: true,
    name: 'Rapa Nui',
    selfName: 'Rapa Nui',
    continent: 'Oceania',
    arctic: false,
    country: 'Rapa Nui (Easter Island, Chile)',
    locationLabel: 'Te Pito o te Henua (Southeastern Pacific)',
    lat: -27.11,
    lng: -109.36,
    languages: ['Rapa Nui / Vananga Rapa Nui (Polynesian)', 'Spanish'],
    themes: ['ART AND ARCHITECTURE', 'COLONISATION AND DISPLACEMENT', 'CULTURAL REVIVAL AND CONTEMPORARY RIGHTS'],
    shortIntro:
      'Easternmost Polynesian navigators who sculpted nearly 1,000 monumental moai ancestral figures and survived 19th-century Peruvian slave raids.',
    heroImage: communityHero('rapa-nui', 'Rapa Nui', 'Easter Island, Chile'),
    artefact: {
      title: 'Basalt & Tuff Moai Figures & Rongorongo Tablets',
      category: 'Megalithic Ancestor Sculpture & Undeciphered Script',
      communityOrigin: 'Rapa Nui, Rano Raraku Quarry',
      description:
        'Carved primarily from compressed volcanic tuff at Rano Raraku crater and "walked" upright with ropes onto coastal stone platforms (ahu), nearly 1,000 moai statues embody protective clan ancestors gazing inward over village fields. Alongside them, engraved kohau rongorongo wood tablets preserve Oceania’s lone indigenous glyphic script.',
    },
    sections: {
      introBackground:
        'Settled around 1200 CE by Polynesian navigators landing at Anakena beach, Rapa Nui ("Navel of the World") evolved extraordinary lithic engineering on a tiny volcanic triangle 3,500 km from mainland South America. Recent archaeology overturns myths of reckless self-destruction, revealing careful lithic mulching gardens—and tracing the island’s near-catastrophe instead to 1862–63 Peruvian slave raids and smallpox.',
      lifeCulture: {
        knowledge: 'Lithic stone-mulching gardens (manavai) trapping dew and wind-sheltering yams, deep obsidian toolmaking, and megalithic quarry-transport mechanics.',
        food: 'Taro, sweet potatoes (kumara), bananas grown inside circular basalt wind-walls (manavai), tuna, and coastal lobster.',
        architecture: 'Dry-fitted basalt coastal platforms (ahu), elliptical stone boat-houses (hare paenga), and Orongo ceremonial slate village above Rano Kau crater.',
        arts: 'Monumental moai sculptures crowned with red scoria pukao topknots, carved wooden moai kavakava figures, rongorongo glyphs, and Tapati Rapa Nui body-paint & reed-raft festivals.',
        language: 'Vananga Rapa Nui is taught actively in island immersion classrooms alongside traditional oral songs (riu).',
      },
      timeline: [
        { date: '1200–1600 CE', event: 'Rapa Nui clans sculpt and erect coastal ahu and moai ancestor statues and cultivate resilient stone-mulched gardens.' },
        { date: '1862–1863', event: 'Peruvian blackbirding slave raids kidnap ~1,500 Islanders—including priests and rongorongo elders—leaving smallpox that reduces the population to just 111.' },
        { date: '1888–1966', event: 'Chile annexes island (1888) and leases nearly the entire territory to a sheep company until islander petitions win full citizenship in 1966.' },
        { date: '2016–2017', event: 'Indigenous community Ma’u Henua takes over direct administration of Rapa Nui National Park.' },
      ],
      resistance:
        'Pinned inside Hanga Roa behind barbed wire during the early 20th-century sheep-company lease, Rapa Nui teachers and elders led by Alfonso Rapu launched the 1964–66 civic revolt winning Chilean citizenship, paved schools, and—in 2017—transfer of Rapa Nui National Park management to Ma’u Henua.',
      contributions:
        'Rapa Nui lithography, rongorongo glyphs, and lithic-mulch agriculture stand as marvels of human ingenuity at Earth’s most remote inhabited crossroads.',
      today:
        'Through Ma’u Henua and the Council of Elders, Rapa Nui citizens govern the National Park, regulate migration to protect scarce freshwater, restore ocean marine reserves, and host the annual Tapati festival.',
      sources: [
        'Terry Hunt & Carl Lipo, The Statues That Walked (Free Press, 2011).',
        'Grant McCall, Rapanui: Tradition and Survival on Easter Island (1994).',
        'Ma’u Henua Indigenous Community & UNESCO Rapa Nui National Park Records.',
      ],
    },
  },
  {
    id: 'papuan',
    verified: true,
    name: 'Papuan Highland & Coastal Peoples',
    selfName: 'Dani, Asmat, Kamoro & 800+ Nations',
    continent: 'Oceania',
    arctic: false,
    country: 'Papua New Guinea & West Papua (Indonesia)',
    locationLabel: 'New Guinea Central Highlands & Coastal Basins',
    lat: -4.3,
    lng: 138.8,
    languages: ['800+ Papuan & Austronesian languages (e.g., Grand Valley Dani, Asmat, Enga, Huli)', 'Tok Pisin'],
    themes: ['LANGUAGE AND KNOWLEDGE', 'ENVIRONMENT AND TRADITIONAL KNOWLEDGE', 'ART AND ARCHITECTURE'],
    shortIntro:
      'Home to the highest linguistic diversity on Earth (800+ languages) and ancient highland sweet-potato and taro agricultural terraces at Kuk Swamp (9,000+ years BP).',
    heroImage: communityHero('papuan', 'Papuan Highland & Coastal Peoples', 'PNG & West Papua'),
    artefact: {
      title: 'Kuk Swamp Drainage Ditches & Asmat Bisj Ancestor Poles',
      category: 'Origins of Agriculture & Sacred Woodcarving',
      communityOrigin: 'Wahgi Valley & Asmat Swamps, New Guinea',
      description:
        'Preserved beneath peat in Papua New Guinea’s Wahgi Valley, the Kuk Swamp ditches prove Papuan ancestors independently invented wetland taro and banana agriculture ~9,000 years ago—simultaneously with Mesopotamia and China. Across southern tidal rivers, Asmat master carvers (wowipits) sculpt soaring mangrove-root bisj poles honoring clan ancestors.',
    },
    sections: {
      introBackground:
        'New Guinea hosts the greatest linguistic and cultural density on Earth: over 850 distinct languages spanning highland valleys above 2,000 meters and sprawling tropical lowland deltas. Living largely unknown to coastal empires until the 1930s, highland societies like the Dani, Enga, and Chimbu engineered intensive drained valley agriculture supporting dense populations without metal tools.',
      lifeCulture: {
        knowledge: 'Independent prehistoric invention of wetland ditch drainage agriculture, nitrogen-fixing casuarina tree fallowing in sweet-potato gardens, and deep forest bird-of-paradise ecology.',
        food: 'Sweet potato (kaukau), highland taro, yam, sago palm starch across coastal swamps, pandanus red-oil fruit (karuka/marita), and ceremonial pork mumu earth-oven feasts.',
        architecture: 'Insulated circular beehive honai highland houses of woven grass and timber; towering Sepik haus tambaran spirit gables.',
        arts: 'Bilum hand-looped plant-fiber string bags, soaring Asmat carved bisj poles and shields, radiant bird-of-paradise sing-sing festival regalia, and Sepik crocodile carvings.',
        language: 'Over 800 Papuan and Austronesian languages represent nearly 12% of humanity’s living linguistic diversity, bridged regionally by Tok Pisin and Indonesian.',
      },
      timeline: [
        { date: 'c. 7000 BCE', event: 'Highland communities dig wetland drainage networks at Kuk Swamp—one of Earth’s independent cradles of agriculture.' },
        { date: '1930s', event: 'First outside aircraft fly over densely populated Baliem and Wahgi highland valleys, revealing over a million terraced farmers.' },
        { date: '1969–Present', event: 'Papua New Guinea attains independence (1975) safeguarding 97% customary land title; West Papuan communities advocate self-determination and forest rights.' },
      ],
      resistance:
        'In Papua New Guinea, citizen coalitions defended customary land title over 97% of the nation under the 1975 Constitution. In Indonesian-administered West Papua, Amungme, Kamoro, and highland elders protest open-pit copper/gold tailings, deforestation, and military displacement while seeking peaceful dialogue.',
      contributions:
        'Kuk Swamp (UNESCO World Heritage) rewrote the global timeline of agricultural origins, while PNG’s customary-tenure biodiversity laws safeguard the third-largest tropical rainforest block on Earth.',
      today:
        'Communities across Goroka, Mount Hagen, the Sepik, and Baliem balance village bilum cooperatives, rainforest stewardship, customary courts, and cultural sing-sing gatherings.',
      sources: [
        'Tim Denham et al., Origins of Agriculture at Kuk Swamp in the Highlands of New Guinea, Science (2003).',
        'UNESCO World Heritage Centre: Kuk Early Agricultural Site (2008).',
        'Benny Giay & Eben Kirksey, Freedom in Entangled Worlds: West Papua and the Architecture of Global Power (2012).',
      ],
    },
  },
];
