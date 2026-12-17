import type { CommunityRecord } from '../types/atlas';
import { communityHero } from './communityHelper';

export const SOUTH_AMERICA_EXTENDED_PROFILES: CommunityRecord[] = [
  {
    id: 'aymara',
    verified: true,
    name: 'Aymara',
    selfName: 'Aymar Marka',
    continent: 'South America',
    arctic: false,
    country: 'Bolivia, Peru, Chile',
    locationLabel: 'Andean Altiplano & Lake Titicaca Basin',
    lat: -16.5,
    lng: -68.9,
    languages: ['Aymara (Aymaran / Jaqi)', 'Spanish'],
    themes: ['ENVIRONMENT AND TRADITIONAL KNOWLEDGE', 'CULTURE AND IDENTITY', 'RESISTANCE AND SOVEREIGNTY'],
    shortIntro:
      'Highland Altiplano nation around Lake Titicaca known for sukakollu raised agricultural fields, reed boats, and an unusual future-behind/past-in-front linguistic time concept.',
    heroImage: communityHero('aymara', 'Aymara', 'Bolivia, Peru, Chile'),
    artefact: {
      title: 'Sukakollu Thermal Raised Fields & Totora Reed Balsas',
      category: 'High-Altitude Agro-Engineering & Maritime Craft',
      communityOrigin: 'Aymara, Lake Titicaca Altiplano',
      description:
        'Surrounded by water canals that absorb solar warmth by day and radiate gentle heat by night, Aymara sukakollu raised beds prevent fatal killing frosts at 3,850 meters above sea level—producing triple yields of potatoes and quinoa. On Lake Titicaca, weavers lash bundled totora reeds into buoyant boats and floating islands.',
    },
    sections: {
      introBackground:
        'Inhabiting the windswept high Altiplano around Lake Titicaca across western Bolivia, southern Peru, and northern Chile for millennia, the Aymara descend from major pre-Inca kingdoms (Lupaqa, Pacajes, Colla) tied to Tiwanaku civilization. Organized in reciprocal ayllu land-kinship units, Aymara communities balance frost-resistant farming with high-pasture alpaca and llama herding.',
      lifeCulture: {
        knowledge: 'Freeze-drying chuño potatoes via diurnal frost and sun cycles, sukakollu thermal canal engineering, and high-Andes astronomical weather prediction (watching Pleiades brightness).',
        food: 'Hundreds of native potato varieties, chuño black and white dehydrated potatoes, royal quinoa, lake karachi fish, and roasted fava beans.',
        architecture: 'Adobe-brick homesteads and historic circular chullpa funerary stone towers across the Altiplano.',
        arts: 'Warp-faced wool aguayo carrying cloths dyed with cochineal and indigo, siku panpipe ensembles (sikuri), bowler-hatted pollera attire, and El Alto neo-Andean architecture ("cholet" buildings by Freddy Mamani).',
        language: 'Spoken by over 2 million people, Aymara famously maps time with the past (nayra, "eye/front") visible in front and the unknown future (qhipa, "back") behind.',
      },
      timeline: [
        { date: '1781', event: 'Túpac Katari (Julián Apaza) and Bartolina Sisa lead a months-long Aymara siege of La Paz against Spanish colonial rule.' },
        { date: '1899', event: 'Pablo Zárate Willka leads Aymara communal ayllu forces demanding return of confiscated communal lands.' },
        { date: '2003–2009', event: 'Aymara mobilization in El Alto and the Altiplano shapes Bolivia’s 2009 Plurinational Constitution honoring Suma Qamaña ("Living Well") and the Wiphala flag.' },
      ],
      resistance:
        'In 1781 Túpac Katari and Bartolina Sisa led tens of thousands of Aymara fighters besieging La Paz; before his execution, Katari declared: "I die today, but I will return and be millions." In 2000–2005, Aymara blockades in El Alto overturned water/gas privatization and helped birth Bolivia’s Plurinational State.',
      contributions:
        'Andean freeze-drying (chuño) and sukakollu raised beds inspire modern climate-resilient high-altitude agriculture, while Suma Qamaña philosophy guides international ecological economics.',
      today:
        'Aymara merchants, scholars, architects, and farmers lead Bolivia’s bustling Altiplano cities like El Alto while preserving ayllu water rights and official national Wiphala recognition.',
      sources: [
        'Xavier Albó, Raíces de América: El Mundo Aymara (UNESCO, 1988).',
        'Rafael E. Núñez & Eve Sweetser, With the Future Behind Them: Convergent Evidence From Aymara Language and Gesture, Cognitive Science (2006).',
        'Sinclair Thomson, We Alone Will Rule: Native Andean Politics in the Age of Insurgency (2002).',
      ],
    },
  },
  {
    id: 'yanomami',
    verified: true,
    name: 'Yanomami',
    selfName: 'Yanomamö / Sanöma / Ninam',
    continent: 'South America',
    arctic: false,
    country: 'Brazil & Venezuela (Amazonia)',
    locationLabel: 'Orinoco–Amazon Watershed Highlands',
    lat: 2.4,
    lng: -63.8,
    languages: ['Yanomamö', 'Yanomae', 'Sanöma', 'Ninam (Yanomaman)'],
    themes: ['ENVIRONMENT AND TRADITIONAL KNOWLEDGE', 'LAND AND TERRITORY', 'RESISTANCE AND SOVEREIGNTY'],
    shortIntro:
      'Largest relatively isolated Amazonian forest people living in circular communal shabono dwellings and leading forest defense against illegal gold mining.',
    heroImage: communityHero('yanomami', 'Yanomami', 'Brazil & Venezuela'),
    artefact: {
      title: 'Circular Shabono Communal Ring & "The Falling Sky" Testimony',
      category: 'Communal Rainforest Architecture & Ecological Philosophy',
      communityOrigin: 'Yanomami, Roraima & Amazonas',
      description:
        'Constructed from forest poles and woven palm-frond thatch around an open sunlit central plaza, a single shabono houses an entire extended community of 50 to 400 people under one continuous oval roof. Shaman-spokesperson Davi Kopenawa’s landmark book The Falling Sky translates Yanomami forest cosmology into an urgent global warning.',
    },
    sections: {
      introBackground:
        'Numbering around 38,000 people across the forested highlands straddling northern Brazil (Roraima and Amazonas) and southern Venezuela (Alto Orinoco), the Yanomami live in decentralized villages linked by forest trails and trading feasts. Speaking four closely related Yanomaman languages, they combine shifting garden clearings with vast rainforest foraging.',
      lifeCulture: {
        knowledge: 'Soil-enriching polyculture forest gardens that regenerate into hyper-diverse fruit orchards, ecological xapiri spirit cosmology, and medicinal bark pharmacology.',
        food: 'Sweet and bitter manioc, cooked plantains, peach-palm fruits (pupunha), wild forest honey, river fish, and curassow.',
        architecture: 'Open-center oval palm-thatched shabono ring houses fostering constant acoustic visibility, shared hearths, and rapid organic recycling into the soil.',
        arts: 'Woven geometric vine baskets (wii), crimson urucum (annatto) body painting, carved wooden bows, and ritual reahu funerary chants.',
        language: 'Yanomaman languages thrive as primary daily tongues across villages, backed by Hutukara Yanomami Association radio and bilingual health-worker schools.',
      },
      timeline: [
        { date: '1970s', event: 'Brazil’s Perimetral Norte highway cuts through southern Yanomami territory, bringing deadly measles epidemics.' },
        { date: '1992', event: 'After global campaigning led by Davi Kopenawa and Claudia Andujar, Brazil demarcates the 9.6-million-hectare Yanomami Indigenous Territory.' },
        { date: '1993', event: 'Haximu Massacre: Illegal gold miners murder Yanomami villagers; Brazilian courts convict perpetrators for genocide.' },
        { date: '2019–2023', event: 'Over 20,000 illegal garimpeiros invade the territory causing malaria and mercury crisis; emergency eviction and health operations begin in 2023.' },
      ],
      resistance:
        'Spokesperson Davi Kopenawa (co-founder of Hutukara Yanomami Association, Right Livelihood Award 2019) spearheaded the campaign winning formal 1992 demarcation of Brazil’s largest forested Indigenous territory—and continues leading international alerts against armed illegal gold mining and mercury poisoning.',
      contributions:
        'The Yanomami Indigenous Territory and Alto Orinoco Biosphere protect nearly 18 million hectares of intact Amazonian carbon sink and headwaters, while The Falling Sky is hailed globally as an Indigenous philosophical classic.',
      today:
        'Yanomami health agents, teachers, and women weavers work via Hutukara and Urihi associations to expel illegal miners, monitor river mercury contamination, and strengthen autonomous schools.',
      sources: [
        'Davi Kopenawa & Bruce Albert, The Falling Sky: Words of a Yanomami Shaman (Harvard University Press, 2013).',
        'Hutukara Yanomami Association (HAY) Monitoring Reports.',
        'Survival International & Instituto Socioambiental (ISA) Terras Indígenas Archives.',
      ],
    },
  },
  {
    id: 'kayapo',
    verified: true,
    name: 'Kayapó (Mebêngôkre)',
    selfName: 'Mebêngôkre ("People of the Wellspring")',
    continent: 'South America',
    arctic: false,
    country: 'Brazil (Pará & Mato Grosso)',
    locationLabel: 'Xingu River Basin, Southeastern Amazon',
    lat: -7.8,
    lng: -51.9,
    languages: ['Mebêngôkre (Jê)', 'Portuguese'],
    themes: ['ENVIRONMENT AND TRADITIONAL KNOWLEDGE', 'RESISTANCE AND SOVEREIGNTY', 'LAND AND TERRITORY'],
    shortIntro:
      'Amazonian stewards protecting millions of hectares of Cerrado-Amazon transition forest and famous for opposing destructive mega-dams at Altamira (1989).',
    heroImage: communityHero('kayapo', 'Kayapó (Mebêngôkre)', 'Brazil'),
    artefact: {
      title: 'Jenipapo Geometric Body Painting & Yellow Macaw Headdresses (Kroktire)',
      category: 'Ecological Cosmology & Visual Diplomacy',
      communityOrigin: 'Mebêngôkre, Xingu Basin',
      description:
        'Painted across skin in crisp black jenipapo berry juice mixed with charcoal, Kayapó geometric motifs mirror turtle-shell hexagons, fish scales, and forest beehives—transforming the body into a living diagram of social order and ecosystem kinship during political assemblies and naming rituals.',
    },
    sections: {
      introBackground:
        'Calling themselves Mebêngôkre ("people who came from the deep water hole"), the Kayapó inhabit the southeastern margin of the Amazon across Pará and Mato Grosso along Xingu tributaries. Living in circular villages centered on the ngàbe men’s meeting house, Kayapó leaders turned traditional warrior solidarity and strategic video activism into a shield protecting over 11 million hectares of rainforest.',
      lifeCulture: {
        knowledge: 'Creation of apêtê ("forest islands")—deliberately enriched agroforestry patches planted across open Cerrado savanna using termite-mound mulch and 50+ fruit species.',
        food: 'Brazil nuts (castanha-do-pará), wild and cultivated sweet potatoes, manioc flour, smoked river pacu fish, and wild forest fruits.',
        architecture: 'Circular perimeter villages ringing a central ceremonial plaza (kà) and council hall.',
        arts: 'Radiant macaw and parrot feather headdresses (akrà), jenipapo geometric body art, beaded bands, and the Kayapó Video Collective documentaries.',
        language: 'Mebêngôkre (Northern Jê) serves as primary everyday language across villages, supported by indigenous schools and community radio.',
      },
      timeline: [
        { date: '1988', event: 'Paulinho Paiakan and Chief Raoni Metuktire help ensure explicit Indigenous land rights inside Brazil’s new democratic 1988 Constitution.' },
        { date: '1989', event: 'First Altamira Gathering: Tuíra Kayapó’s iconic machete gesture against a state energy official halts the World Bank–backed Kararaô Dam.' },
        { date: '2000s–Present', event: 'Kayapó patrols use satellite imagery, drones, and sustainable Brazil-nut cooperatives to defend borders against deforestation.' },
      ],
      resistance:
        'In February 1989 at Altamira, hundreds of painted Kayapó warriors led by Chief Raoni Metuktire and Tuíra confronted Brazilian dam planners in front of international cameras, forcing cancellation of the original Xingu dam plan and winning demarcation of contiguous protected territories.',
      contributions:
        'Darrell Posey and Kayapó elders revolutionized tropical ecology by proving Amazonian "natural" forest patches (apêtê) were actively cultivated by Indigenous hands; today Kayapó territories form an unmistakable green island on Amazon deforestation satellite maps.',
      today:
        'Protected by Indigenous territorial guards alongside organizations like Instituto Kabu and Floresta Protegida, Mebêngôkre communities harvest non-timber Brazil nuts and cumaru beans while opposing Amazon highways and illegal logging.',
      sources: [
        'Darrell A. Posey, Indigenous Management of Tropical Forest Ecosystems: The Case of the Kayapó Indians of the Brazilian Amazon, Agroforestry Systems (1985).',
        'Terence Turner, The Kayapo of Southeastern Para (1992).',
        'Instituto Raoni & Instituto Kabu Territorial Conservation Reports.',
      ],
    },
  },
  {
    id: 'guarani',
    verified: true,
    name: 'Guarani (Ava Guarani / Mbyá)',
    selfName: 'Ava / Mbyá / Kaiowá',
    continent: 'South America',
    arctic: false,
    country: 'Paraguay, Brazil, Argentina, Bolivia',
    locationLabel: 'Paraná–Paraguay Basin & Atlantic Forest',
    lat: -25.5,
    lng: -56.0,
    languages: ['Guarani / Avañe’ẽ (Tupian)', 'Spanish', 'Portuguese'],
    themes: ['LANGUAGE AND KNOWLEDGE', 'LAND AND TERRITORY', 'CULTURE AND IDENTITY'],
    shortIntro:
      'Tupian peoples whose language is spoken by a majority of Paraguayans alongside ongoing struggles by Kaiowá and Mbyá communities for ancestral tekoha territories.',
    heroImage: communityHero('guarani', 'Guarani (Ava Guarani / Mbyá)', 'Paraguay, Brazil, Argentina, Bolivia'),
    artefact: {
      title: 'Tekoha Sacred Forest Model & Yerba Mate (Ka’a) Tradition',
      category: 'Botanical Heritage & Spiritual Geography',
      communityOrigin: 'Mbyá & Kaiowá Guarani, Atlantic Forest',
      description:
        'First cultivated and infused from wild rainforest holly (Ilex paraguariensis / ka’a) by Guarani communities long before European contact, yerba mate remains South America’s defining communal social ritual. Spiritual life centers on the tekoha—the living forest territory where Guarani ethics (teko porã, "good way of being") can exist.',
    },
    sections: {
      introBackground:
        'Spanning southern Brazil, eastern Paraguay, northeastern Argentina, and southeastern Bolivia, the Guarani (comprising Mbyá, Nhandeva/Ava, and Kaiowá groups alongside Paraguayan Guarani-speakers) are renowned for poetic sacred philosophy, Atlantic Forest horticulture, and historic resistance to Jesuit mission enclosures and colonial slavery.',
      lifeCulture: {
        knowledge: 'Yerba mate agroforestry beneath shade canopy, traditional honey bee stewardship (jateí stingless bees), and sacred seasonal maize rituals (Avati Kyry).',
        food: 'Multi-colored flint and flour maize, cassava chipa bread, yerba mate (tereré and mate), sweet potatoes, and palm heart.',
        architecture: 'Timber-and-red-clay Opy sacred prayer houses aligned eastward toward the rising sun.',
        arts: 'Carved soft cedarwood animal sculptures (jaguar, toucan, armadillo), woven tacuara bamboo baskets coated with beeswax, and choral children’s prayer songs accompanied by bamboo takuapú rhythm tubes and mbaraká rattles.',
        language: 'Guarani (Avañe’ẽ) holds co-official national status alongside Spanish in Paraguay—spoken daily by roughly 90% of Paraguayans, unique among colonial-era American nations.',
      },
      timeline: [
        { date: '1754–1756', event: 'Guarani War: Sepé Tiaraju leads Guarani resistance against Spanish-Portuguese treaty partitions partitioning their seven towns.' },
        { date: '1988–1992', event: 'Brazil’s 1988 Constitution and Paraguay’s 1992 Constitution formally recognize Guarani language and Indigenous land rights.' },
        { date: '2000s–Present', event: 'Guarani-Kaiowá communities in Mato Grosso do Sul conduct retomadas (reoccupations) to reclaim tiny fragments of soy-converted ancestral tekoha.' },
      ],
      resistance:
        'From Sepé Tiaraju’s 1756 cry "This land has an owner!" to the 21st-century Guarani-Kaiowá Aty Guasu general assemblies resisting agribusiness expansion and paramilitary eviction in Mato Grosso do Sul, Guarani families insist that survival cannot be separated from ancestral forest land.',
      contributions:
        'Guarani ethnobotany introduced yerba mate, stevia (ka’a he’ẽ), and dozens of medicinal plants to the global table, while Paraguayan bilingualism stands unmatched in the Americas.',
      today:
        'Mbyá, Kaiowá, and Ava Guarani communities restore Atlantic Forest springs, perform traveling youth choirs, defend demarcation through Aty Guasu, and teach heirloom maize seeds.',
      sources: [
        'Bartomeu Melià, El Guaraní Conquistado y Reducido (Asunción, 1988).',
        'Pierre Clastres, Society Against the State (Zone Books, 1987).',
        'Conselho Indigenista Missionário (CIMI) & Aty Guasu Archives.',
      ],
    },
  },
  {
    id: 'ashaninka',
    verified: true,
    name: 'Asháninka',
    selfName: 'Asháninka ("Our Kinspeople")',
    continent: 'South America',
    arctic: false,
    country: 'Peru & Brazil (Upper Amazon)',
    locationLabel: 'Ene, Perené, Tambo & Amônia River Basins',
    lat: -11.2,
    lng: -74.3,
    languages: ['Asháninka (Arawakan)', 'Spanish', 'Portuguese'],
    themes: ['LAND AND TERRITORY', 'RESISTANCE AND SOVEREIGNTY', 'ENVIRONMENT AND TRADITIONAL KNOWLEDGE'],
    shortIntro:
      'Amazonian Arawakan nation of Peru’s central rainforest who defended their territories during the rubber boom and late-20th-century armed conflicts.',
    heroImage: communityHero('ashaninka', 'Asháninka', 'Peru & Brazil'),
    artefact: {
      title: 'Woven Kushma Cotton Tunic & Apiwtxa Forest Reserve',
      category: 'Amazonian Textile & Transboundary Stewardship',
      communityOrigin: 'Asháninka, Upper Ucayali & Rio Amônia',
      description:
        'Handspun from native brown and white wild Amazonian cotton and woven on backstrap looms into vertical stripes, the knee-length kushma tunic identifies Asháninka unity across river basins. Along the Acre–Peru border, Asháninka village Apiwtxa pioneered community river-turtle breeding and native agroforestry.',
    },
    sections: {
      introBackground:
        'With over 100,000 citizens in Peru’s central Selva Central (Ene, Perené, Tambo, and Pichis rivers) plus resilient villages in Acre, Brazil, the Asháninka are one of the largest Arawakan Indigenous nations of the Upper Amazon. Linked historically to Andean trade routes supplying salt and feathers, they resisted centuries of external conquest.',
      lifeCulture: {
        knowledge: 'Agroforestry enriching fallows with cacao, cedar, mahogany, and medicinal cat’s claw (uña de gato), plus river-turtle nest restoration.',
        food: 'Sweet cassava (kaniri), plantains, river bocachico fish, jungle cacao, and fermented masato cassava beverage.',
        architecture: 'Open-sided palm-thatched tambo houses elevated smoothly above river floods for cooling mountain-jungle breezes.',
        arts: 'Vertical-striped kushma cotton robes, woven chuspa shoulder bags, bamboo panpipes, and bright achiote facial geometry.',
        language: 'Asháninka (Campa Arawakan family) serves as official regional language in Peru’s Junín department and thrives in community schools.',
      },
      timeline: [
        { date: '1742–1756', event: 'Asháninka and allied Amazonian nations expel Spanish Franciscans and colonial forts in Juan Santos Atahualpa’s rebellion, keeping Selva Central free for a century.' },
        { date: '1880s–1912', event: 'Communities survive and resist violent rubber-boom slave raids across the Upper Ucayali.' },
        { date: '1988–1995', event: 'Asháninka self-defense assemblies resist Shining Path guerrilla kidnappings and reclaim river valleys.' },
        { date: '2014–2020', event: 'Ruth Buendía (Goldman Prize) halts destructive Pakitzapango dam; cross-border Asháninka win Brazil’s historic 2020 illegal-logging settlement.' },
      ],
      resistance:
        'Unconquered after the 1742 uprising, Asháninka communities rebuilt after Shining Path violence in the 1990s. In 2014 Ruth Buendía led Ene communities to halt the Pakitzapango mega-dam; across the border, Benki Piyãko’s Apiwtxa community won a multi-million-dollar landmark court settlement for illegal logging damages.',
      contributions:
        'Asháninka agroforestry cooperatives produce globally celebrated fine-aroma shade-grown cacao, while their cross-border patrols protect an intact biodiversity corridor linking Andes foothills to Amazon lowlands.',
      today:
        'Led by organizations like CARE (Central Asháninka del Río Ene) and Apiwtxa, Asháninka communities run organic coffee and cacao enterprises, schools, and armed legal opposition to narcotraficking and highways.',
      sources: [
        'Stefano Varese, Salt of the Mountain: Campa Asháninka History and Resistance in the Peruvian Jungle (2002).',
        'Goldman Environmental Prize Citation: Ruth Buendía, Peru (2014).',
        'Peru Truth and Reconciliation Commission (CVR) Chapter on Asháninka Communities.',
      ],
    },
  },
  {
    id: 'kogi',
    verified: true,
    name: 'Kogi (Kággaba) & Arhuaco',
    selfName: 'Kággaba / Iku ("Elder Brothers")',
    continent: 'South America',
    arctic: false,
    country: 'Colombia (Sierra Nevada de Santa Marta)',
    locationLabel: 'Sierra Nevada de Santa Marta Coastal Massif',
    lat: 10.9,
    lng: -73.7,
    languages: ['Kogi (Kouguian)', 'Ika (Arhuaco — Chibchan)', 'Spanish'],
    themes: ['ENVIRONMENT AND TRADITIONAL KNOWLEDGE', 'CULTURE AND IDENTITY', 'ART AND ARCHITECTURE'],
    shortIntro:
      'Guardians of the Sierra Nevada de Santa Marta coastal massif ("Heart of the World"), maintaining unbroken Tairona spiritual and terraced mountain stewardship.',
    heroImage: communityHero('kogi', 'Kogi (Kággaba) & Arhuaco', 'Colombia'),
    artefact: {
      title: 'Poporo Lime Gourd & Tairona Sacred Stone Terraces',
      category: 'Living Philosophy & Pre-Columbian Urbanism',
      communityOrigin: 'Kággaba & Iku, Sierra Nevada de Santa Marta',
      description:
        'Woven from dried bottle gourds crowned with crusty sea-shell lime rings built over a lifetime, the poporo accompanies adult men’s meditative reflection on Aluna (thought-spirit) and cosmic balance. In the high cloud forests, Kogi mamos still honor the ancient stone-paved terraces of Teyuna (Ciudad Perdida).',
    },
    sections: {
      introBackground:
        'Along with Wiwa and Kankuamo neighbors, the Kogi (Kággaba, "Jaguar") and Arhuaco (Iku) are direct descendants of the ancient Tairona civilization inhabiting the dramatic Sierra Nevada de Santa Marta—the tallest coastal mountain massif on Earth, rising from Caribbean beaches to 5,775-meter glaciers in just 42 kilometers. Referring to themselves as "Elder Brothers" of humanity, they steward the sacred "Black Line" (Línea Negra) encircling the entire mountain.',
      lifeCulture: {
        knowledge: 'Vertical multi-elevation farming across tropical lowlands to glacial páramo, sacred water-spring offerings (pagamento) balancing river basins, and nine-year dark-cave training for mamo priests.',
        food: 'Highland potatoes, malanga tubers, plantains, mountain beans, cacao, and avocados harvested across tiered altitudinal plots.',
        architecture: 'Circular stone-foundation nuhué temples and thatched family dwellings reflecting the spindle of cosmic creation.',
        arts: 'White handspun agave-fiber (fique) and cotton mochila shoulder bags woven by women, undyed cotton tunics, and bamboo kuisi flutes.',
        language: 'Kogi and Ika belong to the Chibchan family, encoding complex spiritual geography and ecological stewardship obligations.',
      },
      timeline: [
        { date: '1500s–1600s', event: 'Retreating upward into high cloud-forest valleys, Kággaba and Iku communities preserve Tairona cosmology out of Spanish colonial reach.' },
        { date: '1990 & 2012', event: 'Kogi mamos collaborate on landmark documentaries ("From the Heart of the World" & "Aluna") warning industrial society of ecological collapse.' },
        { date: '2018', event: 'Colombia expands legal recognition of the ancestral Línea Negra ("Black Line") encircling 348 sacred sites of the Sierra Nevada.' },
      ],
      resistance:
        'Through sustained legal diplomacy via the Confederación Indígena Tayrona and Consejo Territorial de Cabildos, the four Sierra Nevada nations blocked ports, coal expansions, and mining concessions inside the sacred Black Line—resulting in Colombia’s landmark 2018 Decree 1500 protecting 348 sacred coastal and mountain sites.',
      contributions:
        'Their "Elder Brother / Younger Brother" environmental message has shaped global watershed restoration movements, and in 2024 the Sierra Nevada nations partnered with scientists to map glacial loss and coastal recovery.',
      today:
        'Kogi and Arhuaco communities patiently repurchase lowland coffee farms along the mountain base to let ancient cloud forest regenerate naturally while hosting diplomatic climate exchanges.',
      sources: [
        'Gerardo Reichel-Dolmatoff, Los Kogi: Una Tribu de la Sierra Nevada de Santa Marta (1950 / 1985).',
        'Alan Ereira, The Elder Brothers’ Warning (Tairona Heritage Trust, 2009).',
        'Republic of Colombia Decree 1500 of 2018 (Línea Negra Recognition).',
      ],
    },
  },
  {
    id: 'wayuu',
    verified: true,
    name: 'Wayuu',
    selfName: 'Wayuu ("People")',
    continent: 'South America',
    arctic: false,
    country: 'Colombia & Venezuela (La Guajira)',
    locationLabel: 'La Guajira Desert Peninsula',
    lat: 11.7,
    lng: -72.0,
    languages: ['Wayuunaiki (Arawakan)', 'Spanish'],
    themes: ['ART AND ARCHITECTURE', 'CULTURE AND IDENTITY', 'RESISTANCE AND SOVEREIGNTY'],
    shortIntro:
      'Matrilineal desert peninsula nation of La Guajira celebrated for intricate mochila woven bags and customary conflict mediation (pütchipü’üi).',
    heroImage: communityHero('wayuu', 'Wayuu', 'Colombia & Venezuela'),
    artefact: {
      title: 'Kanaas Geometric Mochila & Pütchipü’üi Palabrero Staff',
      category: 'UNESCO Conflict Mediation & Desert Textile Craft',
      communityOrigin: 'Wayuu, La Guajira Peninsula',
      description:
        'Crocheted in vibrant spirals taught in traditional coming-of-age seclusion, Wayuu mochila bags carry ancient kanaas geometric patterns depicting cactus spines, constellations, and desert tracks. Meanwhile, Wayuu law rests on the pütchipü’üi ("word-carrier"), an elder mediator honored by UNESCO for resolving disputes through dialogue and restitution rather than bloodshed.',
    },
    sections: {
      introBackground:
        'Numbering over 600,000 people across the arid Caribbean peninsula of La Guajira straddling Colombia and Venezuela, the Wayuu are the largest Indigenous nation in both countries. Never militarily subdued during Spanish colonial campaigns, Wayuu society centers on matrilineal clans (eirükü) linked by maternal aunts, uncles, and ancestral cemeteries.',
      lifeCulture: {
        knowledge: 'Desert casimba subterranean water-well excavation, salt-pan harvesting at Manaure, and restorative conflict law guided by pütchipü’üi word-carriers.',
        food: 'Friche (spiced fried goat), dried salted goat meat, cactus-fruit preserves (yosú), white corn chicha, and coastal fish.',
        architecture: 'Open-breeze yotojoro cactus-heart wood rancherías fitted with broad woven chinchorro hammocks that breathe through tropical nights.',
        arts: 'Intricate kanaas-patterned mochilas and chinchorro hammocks, crimson-and-black traditional flowing dresses (manta), and ceremonial Yonna courtship dance.',
        language: 'Wayuunaiki is an Arawakan language thriving across radio, bilingual education, and daily market commerce across Riohacha and Maracaibo.',
      },
      timeline: [
        { date: '1769', event: 'Major Wayuu uprising forces Spanish garrisons to retreat from Upper Guajira, preserving peninsula autonomy into the 19th century.' },
        { date: '1980s–Present', event: 'Open-pit coal mining (Cerrejón) and prolonged droughts impact Wayuu rivers, sparking human rights court defenses.' },
        { date: '2010 & 2017', event: 'UNESCO proclaims Wayuu Normative System (Palabrero) Intangible Heritage; Colombia’s Constitutional Court orders emergency water/nutrition rights (T-302).' },
      ],
      resistance:
        'Wayuu women’s associations like Fuerza de Mujeres Wayuu defend Ranchería river water rights against mega-coal extraction and wind-energy enclosures, winning Colombia’s landmark Constitutional Court ruling T-302 affirming fundamental rights to water, food, and culturally appropriate healthcare.',
      contributions:
        'The Wayuu Palabrero (pütchipü’üi) restorative justice system is enshrined by UNESCO as a global peacebuilding heritage, while Wayuu crochet textiles sustain tens of thousands of women artisans.',
      today:
        'Wayuu communities lead direct-trade artisan cooperatives, renewable solar water pumps, bilingual Wayuunaiki broadcasting, and international advocacy for just energy transitions in La Guajira.',
      sources: [
        'UNESCO Intangible Cultural Heritage: Wayuu Normative System applied by the Pütchipü’üi (2010).',
        'Constitutional Court of Colombia Sentence T-302 (2017).',
        'Weilder Guerra Curvelo, La Disputa y la Palabra: La Ley en la Sociedad Wayuu (2002).',
      ],
    },
  },
  {
    id: 'shipibo',
    verified: true,
    name: 'Shipibo-Konibo',
    selfName: 'Jonikon ("Real People")',
    continent: 'South America',
    arctic: false,
    country: 'Peru (Ucayali River Basin)',
    locationLabel: 'Ucayali River Floodplain, Peruvian Amazon',
    lat: -8.3,
    lng: -74.5,
    languages: ['Shipibo-Konibo (Panoan)', 'Spanish'],
    themes: ['ART AND ARCHITECTURE', 'CULTURE AND IDENTITY', 'ENVIRONMENT AND TRADITIONAL KNOWLEDGE'],
    shortIntro:
      'Amazonian riverine artists famous for Kené geometric cosmic patterns embroidered on textiles and painted on ceramics.',
    heroImage: communityHero('shipibo', 'Shipibo-Konibo', 'Peru (Ucayali River Basin)'),
    artefact: {
      title: 'Kené Luminous Labyrinth Textiles & Ceramic Vessels',
      category: 'Synesthetic Pattern Art & Sacred Design',
      communityOrigin: 'Shipibo-Konibo, Ucayali Basin',
      description:
        'Recognized as Cultural Heritage of the Peruvian Nation (2008), Kené consists of unbroken rectangular and cross-labyrinthine lines painted with clay pigments or embroidered by Shipibo women. Elders explain that Kené lines represent healing icaros songs made visible—connecting river bends, anaconda skins, and cosmic paths.',
    },
    sections: {
      introBackground:
        'Living along the broad oxbow lakes and shifting meanders of the Ucayali River in Peru’s Amazon lowlands, the Shipibo, Konibo, and Xetebo peoples united closely over centuries into a cultural confederation renowned as master canoeists, potters, and botanical healers.',
      lifeCulture: {
        knowledge: 'Floodplain silt farming timed precisely to Andean snowmelt river crests, Amazonian plant-diet healing traditions (onanya/meraya), and white-kaolin ceramic tempering.',
        food: 'River paiche and boquichico fish roasted in bijao leaves (patarashca), sweet plantains (ingiri), cassava, and camu-camu fruit.',
        architecture: 'Elevated hardwood palm-thatch river houses built above annual high-water flood marks along Ucayali oxbow lagoons.',
        arts: 'Kené geometric embroidery, painted polychrome manioc-beer fermentation jars (chomo), beaded bracelets, and acclaimed contemporary artists like Sara Flores and Harry Pinedo.',
        language: 'Shipibo-Konibo is the most widely spoken Panoan language, used vibrantly across river communities, urban Cantagallo in Lima, and bilingual schools.',
      },
      timeline: [
        { date: '1766', event: 'Shipibo-Konibo alliance expels Spanish mission posts along the Ucayali River, securing extended autonomy.' },
        { date: '2000–2008', event: 'Urban Shipibo artists establish the Cantagallo community in Lima; Kené art declared National Cultural Heritage of Peru (2008).' },
        { date: '2012–Present', event: 'Ucayali leaders oppose oil-palm deforestation and assert community-titled riverside concessions.' },
      ],
      resistance:
        'Following the 1766 Ucayali uprising that reclaimed autonomous river navigation, modern Shipibo-Konibo federations (such as FECONAU) have fought industrial oil-palm land clearing (notably at Santa Clara de Uchunya) and defended urban Indigenous rights in Lima’s Cantagallo neighborhood.',
      contributions:
        'Shipibo-Konibo Kené has entered international contemporary art museums from Paris to New York as a singular visualization of sound-and-pattern synesthesia.',
      today:
        'From Ucayali river villages around Yarinacocha to the Cantagallo artisan community in Lima, Shipibo women artists sustain family livelihoods through global exhibitions while mentoring youth in bilingual literacy.',
      sources: [
        'Angelika Gebhart-Sayer, The Geometric Designs of the Shipibo-Conibo in Ritual Context (1985).',
        'Ministry of Culture of Peru: Declaratoria del Kené como Patrimonio Cultural de la Nación (2008).',
        'Luisa Elvira Belaunde, Kené: Arte, Ciencia y Tradición en Diseño (2009).',
      ],
    },
  },
];
