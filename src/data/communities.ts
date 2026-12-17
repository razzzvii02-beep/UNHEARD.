import type { CommunityRecord } from '../types/atlas';
import { communityHero } from './communityHelper';
import { AFRICA_EXTENDED_PROFILES } from './profilesAfrica';
import { ASIA_EXTENDED_PROFILES } from './profilesAsia';
import { EURASIA_ARCTIC_EXTENDED_PROFILES } from './profilesEurasia';
import { NORTH_AMERICA_EXTENDED_PROFILES } from './profilesNorthAmerica';
import { SOUTH_AMERICA_EXTENDED_PROFILES } from './profilesSouthAmerica';
import { OCEANIA_EXTENDED_PROFILES } from './profilesOceania';

export const VERIFIED_PROFILES: CommunityRecord[] = [
  {
    id: 'munda',
    verified: true,
    name: 'Munda (Horoko)',
    selfName: 'Horoko / Munda',
    continent: 'Asia',
    arctic: false,
    country: 'India (Jharkhand, Odisha, West Bengal)',
    locationLabel: 'Chota Nagpur Plateau, Eastern India',
    lat: 23.05,
    lng: 85.32,
    languages: ['Mundari (Austroasiatic / Munda branch)', 'Hindi', 'Sadri'],
    themes: [
      'LAND AND TERRITORY',
      'RESISTANCE AND SOVEREIGNTY',
      'ENVIRONMENT AND TRADITIONAL KNOWLEDGE',
      'CULTURAL REVIVAL AND CONTEMPORARY RIGHTS',
    ],
    shortIntro:
      'An Austroasiatic-speaking Adivasi nation of the Chota Nagpur plateau whose collective forest-clearing land system (Khuntkatti) and the 1899–1900 Ulgulan uprising reshaped colonial land law in India.',
    heroImage: communityHero('munda', 'Munda (Horoko)', 'Chota Nagpur Plateau, Eastern India'),
    artefact: {
      title: 'Khuntkatti Collective Tenure & Sarna Sacred Groves',
      category: 'Customary Land Law & Sacred Ecology',
      communityOrigin: 'Munda (Horoko), Chota Nagpur',
      description:
        'Under the traditional Khuntkatti system, descendants of the original forest-clearing families hold village land, forests, and pastures collectively rather than as alienable private property. Alongside this, Sarna groves—remnant patches of sal forest—are preserved as sacred spaces of Singbonga and village spirits, functioning as vital biodiversity refuges.',
    },
    sections: {
      introBackground:
        'Known among themselves as Horoko ("the people"), the Munda are one of the foundational Adivasi communities of eastern India’s Chota Nagpur plateau. Linguistic and archaeological evidence places Austroasiatic Munda speakers in eastern India for millennia. Organized historically into village federations called Parhas, Munda society developed decentralized council governance, collective forest stewardship, and seasonal agricultural festivals closely attuned to sal forest ecology.',
      lifeCulture: {
        knowledge:
          'Deep ethnobotanical knowledge of sal (Shorea robusta), mahua, and medicinal forest flora, alongside lunar-agricultural calendars and contour watershed bunding.',
        food: 'Rain-fed upland and terraced paddy cultivation, millets, pulses, forest tubers, mahua blossoms, and lac resin harvesting.',
        architecture:
          'Mud-walled, tiled-roof homesteads arranged around central village Akhras (communal dancing and council grounds) and stone Sasandiri ancestral burial slabs.',
        arts: 'Oral epic songs (Jadur, Mage, Karam), bamboo flute and mandar drum ensembles, and carved wooden architectural motifs.',
        language:
          'Mundari belongs to the Munda branch of the Austroasiatic family; it is written in Mundari Bani (devised by Rohidas Singh Nag in the 20th century), Devanagari, and regional scripts.',
      },
      timeline: [
        { date: 'Pre-1765', event: 'Autonomous Parha confederacies and Khuntkatti collective land villages govern the Chota Nagpur forests.' },
        { date: '1831–1832', event: 'Kol Insurrection: Munda, Ho, and Oraon communities rise against British tax farming and outsider zamindars.' },
        { date: '1858–1895', event: 'Sardari Larai (Agrarian Movement): Decades of legal petitions and resistance against forced labor (beth begari) and land alienation.' },
        { date: '1899–1900', event: 'Ulgulan ("The Great Tumult") led by Birsa Munda challenges colonial rule and landlord exploitation.' },
        { date: '1908', event: 'Chota Nagpur Tenancy Act enacted, legally recognizing Khuntkatti rights and restricting transfer of Adivasi land.' },
      ],
      resistance:
        'From the Kol uprising of 1831–32 to the Sardari petitions and Birsa Munda’s Ulgulan (1899–1900), Munda resistance centered on defending collective land rights (Khuntkatti) against zamindari landlords, moneylenders, and British colonial forest enclosures. Although Birsa Munda died in Ranchi Jail in June 1900 at age 24, the uprising compelled the colonial administration to enact the Chota Nagpur Tenancy Act of 1908—a landmark protective statute still invoked today.',
      contributions:
        'Munda governance models—especially the Parha council and collective Khuntkatti tenure—offer enduring lessons in decentralized democracy and community forestry. The movement for Jharkhand statehood (culminating in 2000) drew directly from Munda and allied Adivasi political traditions.',
      today:
        'Today, Munda communities live across Jharkhand, Odisha, and West Bengal, balancing higher education and civic participation with ongoing efforts to protect Fifth Schedule constitutional safeguards, community forest rights under the Forest Rights Act (2006), and Mundari language instruction.',
      sources: [
        'S.C. Roy, The Mundas and Their Country (1912, Calcutta).',
        'K.S. Singh, Birsa Munda and His Movement, 1874–1901 (Oxford University Press, 1983).',
        'Chota Nagpur Tenancy Act (Bengal Act VI of 1908) Legislative Archives.',
        'Jharkhand State Tribal Welfare Research Institute & Adivasi oral traditions.',
      ],
    },
  },
  {
    id: 'gond',
    verified: true,
    name: 'Gond (Koitur)',
    selfName: 'Koitur / Gond',
    continent: 'Asia',
    arctic: false,
    country: 'India (Madhya Pradesh, Chhattisgarh, Maharashtra, Telangana, Odisha)',
    locationLabel: 'Gondwana / Central Indian Highlands',
    lat: 21.8,
    lng: 80.1,
    languages: ['Gondi (South-Central Dravidian)', 'Hindi', 'Marathi', 'Telugu'],
    themes: [
      'CULTURE AND IDENTITY',
      'ART AND ARCHITECTURE',
      'RESISTANCE AND SOVEREIGNTY',
      'ENVIRONMENT AND TRADITIONAL KNOWLEDGE',
    ],
    shortIntro:
      'Calling themselves Koitur, one of India’s largest Indigenous Adivasi nations, renowned for medieval Gond kingdoms such as Garha-Mandla, oral Pardhan epics, and vibrant narrative visual art.',
    heroImage: communityHero('gond', 'Gond (Koitur)', 'Gondwana Highlands, Central India'),
    artefact: {
      title: 'Gond Narrative Painting & Pardhan Bana Fiddle',
      category: 'Visual Storytelling & Oral Epics',
      communityOrigin: 'Koitur / Gond, Central India',
      description:
        'Rooted in traditional Digna geometric floor motifs and Bhittichitra wall murals, modern Gond canvas painting (pioneered by Jangarh Singh Shyam) uses rhythmic dots and fine lines to depict trees, wildlife, and ancestral spirits. Traditionally, Pardhan bards preserve Gond mythology in song accompanied by the bowed three-stringed bana.',
    },
    sections: {
      introBackground:
        'The Koitur—widely known as the Gond—inhabit the forested highlands historically termed Gondwana across central India. Numbering over 12 million people across multiple states and clan phratries, Gond history spans both autonomous forest villages and powerful regional kingdoms (such as Garha-Mandla, Deogarh, and Chanda) between the 14th and 18th centuries.',
      lifeCulture: {
        knowledge: 'Clan-based totemic ecology (Saga and Pen systems) assigning sacred stewardship to specific trees, birds, and animals.',
        food: 'Kodo and kutki millets, forest mahua, tendu, bamboo shoots, wild honey, and diverse pulses.',
        architecture: 'Earth-plastered dwellings decorated with natural ochre, charcoal, and white clay murals.',
        arts: 'Pardhan oral mythology, Bana bowed lute, Karma and Saila dances, and internationally celebrated Gond narrative painting.',
        language: 'Gondi is a South-Central Dravidian language with rich dialectal diversity and historical Gunjala Gondi manuscripts.',
      },
      timeline: [
        { date: '15th–16th Century', event: 'Rise of the Garha-Mandla Gond kingdom; Sangram Shah expands governance across 52 garhs (forts).' },
        { date: '1564', event: 'Rani Durgavati of Garha-Mandla leads fierce military defense against Mughal expansion.' },
        { date: '18th–19th Century', event: 'Gond states are absorbed into Maratha and British spheres; colonial forest reservations restrict customary cultivation.' },
        { date: '1940s–Present', event: 'Komaram Bheem’s Jal-Jangal-Zameen struggle, PESA village self-rule advocacy, and global recognition of Gond art.' },
      ],
      resistance:
        'Gond resistance spans both sovereign state defense—most famously Rani Durgavati’s 1564 stand—and 19th–20th-century struggles led by Baburao Shedmake (1857) and Komaram Bheem (1940, raising the enduring call "Jal, Jangal, Zameen" — Water, Forest, Land) against colonial and feudal forest dispossession.',
      contributions:
        'Gond polities constructed enduring stone forts, step-wells, and irrigation tanks across central India. Today, Gond visual art and Koitur ecological ethics have gained worldwide recognition while conserving drought-resilient small-millet varieties.',
      today:
        'Gond communities actively champion Gram Sabha (village assembly) authority under India’s PESA Act and Forest Rights Act, alongside digital archiving of Gondi literature and Gunjala manuscripts.',
      sources: [
        'Verrier Elwin, The Muria and Their Ghotul (1947) & Songs of the Forest (1935).',
        'Christoph von Fürer-Haimendorf, The Gonds of Andhra Pradesh (1979).',
        'Indira Gandhi Rashtriya Manav Sangrahalaya (Bhopal) & Museum of Tribal Arts collections.',
      ],
    },
  },
  {
    id: 'khasi',
    verified: true,
    name: 'Khasi (Ki Hynñiewtrep)',
    selfName: 'Ki Hynñiewtrep (Khasi, Jaintia, Bhoi, War)',
    continent: 'Asia',
    arctic: false,
    country: 'India (Meghalaya) & Bangladesh (Sylhet)',
    locationLabel: 'Khasi & Jaintia Hills, Northeast India',
    lat: 25.46,
    lng: 91.74,
    languages: ['Khasi (Austroasiatic)', 'Pnar', 'War'],
    themes: [
      'CULTURE AND IDENTITY',
      'ART AND ARCHITECTURE',
      'ENVIRONMENT AND TRADITIONAL KNOWLEDGE',
      'RESISTANCE AND SOVEREIGNTY',
    ],
    shortIntro:
      'A matrilineal Austroasiatic Indigenous society of the Meghalaya highlands celebrated for living Ficus elastica root bridges, sacred forests (Law Kyntang), and anti-colonial resistance led by U Tirot Sing.',
    heroImage: communityHero('khasi', 'Khasi (Ki Hynñiewtrep)', 'Khasi & Jaintia Hills, Meghalaya'),
    artefact: {
      title: 'Jingkieng Jri — Living Root Bridges',
      category: 'Regenerative Bio-Engineering',
      communityOrigin: 'Khasi & Jaintia communities, Meghalaya',
      description:
        'Developed over centuries to cross monsoon-swollen gorges where cut timber rots rapidly, living root bridges are grown by guiding aerial roots of the rubber fig (Ficus elastica) across streams through hollowed betel-nut trunks—growing stronger across generations.',
    },
    sections: {
      introBackground:
        'Referring to themselves collectively as Ki Hynñiewtrep ("The Seven Huts"), the Khasi and allied Jaintia (Pnar) peoples inhabit the cloud-wrapped hills of Meghalaya and neighboring areas of Sylhet. Khasi forms an Austroasiatic linguistic enclave surrounded by Tibeto-Burman and Indo-Aryan languages. Historically organized into democratic states called Himas led by elected Syiems (chiefs) and Dorbars (councils), Khasi society follows a matrilineal lineage system where clan names pass through the mother and the youngest daughter (Ka Khadduh) serves as custodian of ancestral property.',
      lifeCulture: {
        knowledge: 'Bio-engineering of living root bridges (Jingkieng Jri), sacred grove conservation (Law Kyntang, e.g., Mawphlang), and hill agroforestry.',
        food: 'Rice, smoked meats, tungrymbai (fermented soybean), bay leaves, wild mushrooms, citrus, and kwai (betel nut).',
        architecture: 'Traditional oval timber-and-stone homes alongside megalithic memorial monoliths (Mawbynna).',
        arts: 'Bamboo and cane basketry, Ryndia (Eri silk) weaving, Duitara string instruments, and Shad Suk Mynsiem festivals.',
        language: 'Khasi uses a Latin-based script adopted in the 19th century with active print journalism, literature, and cinema.',
      },
      timeline: [
        { date: 'Pre-1826', event: 'Autonomous Khasi Himas and Jaintia kingdoms flourish along hill-valley trade routes.' },
        { date: '1829–1833', event: 'Anglo-Khasi War: U Tirot Sing Syiem of Nongkhlaw leads four years of guerrilla defense against British annexation.' },
        { date: '1952 / 1972', event: 'Khasi Hills Autonomous District Council formed under the Sixth Schedule; Meghalaya attains statehood in 1972.' },
        { date: '2022', event: 'Jingkieng Jri Living Root Bridge Cultural Landscapes placed on India’s UNESCO World Heritage Tentative List.' },
      ],
      resistance:
        'When British officials sought to force a military road through Nongkhlaw in 1829, U Tirot Sing rallied a confederation of Khasi Himas in a four-year hill campaign (1829–1833). Captured through betrayal in 1833, he refused freedom in exchange for vassalage and died in confinement in Dhaka in 1835.',
      contributions:
        'Khasi living root bridges are studied internationally by architects and ecologists as a pinnacle of regenerative infrastructure, while Law Kyntang sacred groves preserve rare Himalayan-Indo-Burma biodiversity.',
      today:
        'Contemporary Khasi society pairs Dorbar Shnong village councils and Sixth Schedule constitutional protections with environmental advocacy against unregulated mining and UNESCO heritage conservation.',
      sources: [
        'Hamlet Bareh, The History and Culture of the Khasi People (1967).',
        'P.R.T. Gurdon, The Khasis (1907, archival monograph).',
        'UNESCO World Heritage Tentative List Dossier: Jingkieng Jri Cultural Landscapes (2022).',
      ],
    },
  },
  {
    id: 'ainu',
    verified: true,
    name: 'Ainu',
    selfName: 'Ainu ("Human")',
    continent: 'Asia',
    arctic: false,
    country: 'Japan (Hokkaido) & Historical Sakhalin / Kuril Islands',
    locationLabel: 'Ainu Mosir (Hokkaido, Northern Japan)',
    lat: 42.56,
    lng: 141.36,
    languages: ['Ainu (Language Isolate)', 'Japanese'],
    themes: [
      'LANGUAGE AND KNOWLEDGE',
      'COLONISATION AND DISPLACEMENT',
      'CULTURAL REVIVAL AND CONTEMPORARY RIGHTS',
      'ENVIRONMENT AND TRADITIONAL KNOWLEDGE',
    ],
    shortIntro:
      'The Indigenous people of Ainu Mosir (Hokkaido, Sakhalin, and the Kuril Islands), whose distinct language isolate, river-salmon stewardship, and wood-carving artistry endured forced assimilation policies.',
    heroImage: communityHero('ainu', 'Ainu', 'Ainu Mosir (Hokkaido), Northern Japan'),
    artefact: {
      title: 'Attush Elm-Bark Robes & Ikupasuy Prayer Sticks',
      category: 'Textile Engineering & Ceremonial Craft',
      communityOrigin: 'Ainu, Hokkaido',
      description:
        'Woven from inner fibers of the ohyo (elm) tree on backstrap looms, attush garments are durable, breathable, and embroidered with spiraling protective geometric patterns (morew and ayus-i) guarding sleeve and hem openings.',
    },
    sections: {
      introBackground:
        'For centuries, the Ainu inhabited Ainu Mosir ("The Quiet Land of Humans") encompassing Hokkaido, southern Sakhalin, the Kuril Islands, and northern Honshu. Living in river-basin settlements called kotan, Ainu worldview perceives nature as inhabited by kamuy (spiritual beings) such as the bear, Blakiston’s fish owl, and salmon, sustained through reciprocal respect.',
      lifeCulture: {
        knowledge: 'Selective seasonal salmon harvesting, winter hunting, and detailed hydrographic place-naming (many modern Hokkaido place names—like Sapporo—stem from Ainu).',
        food: 'Chum salmon (kamuy cep), sika deer, wild mountain greens (pukusa), dried berries, and millet.',
        architecture: 'Cise (rectangular thatch-and-reed houses) centered on a sacred hearth (ape) and east-facing sacred window (rorun-puyar).',
        arts: 'Curvilinear wood carving, elm-bark attush robes, tonkori five-stringed zither, and mukkuri bamboo mouth harp.',
        language: 'Ainu is a language isolate unrelated to Japanese; its oral epic tradition (yukar) was preserved by elders including Imekanu and Yukie Chiri.',
      },
      timeline: [
        { date: '1457 & 1669', event: 'Koshamain’s War and Shakushain’s War: Major Ainu resistance against Matsumae domain trade monopolies.' },
        { date: '1869', event: 'Meiji government renames Ezo to Hokkaido, colonizing Ainu Mosir as state land.' },
        { date: '1899', event: 'Hokkaido Former Aborigines Protection Act restricts traditional hunting/fishing and enforces Japanese assimilation.' },
        { date: '1997', event: 'Nibutani Dam court decision legally recognizes the Ainu as an Indigenous people; Ainu Culture Promotion Act enacted.' },
        { date: '2019', event: 'Japanese Diet passes the Ainu Policy Promotion Act, formally recognizing the Ainu in statute as an Indigenous people of Japan.' },
      ],
      resistance:
        'During the Edo era, leaders like Koshamain (1457) and Shakushain (1669) formed wide coalitions against coercive trading posts. After Meiji annexation in 1869 and the 1899 assimilation law, figures such as Yukie Chiri (who transcribed yukar epics at age 19) and Kayano Shigeru (the first Ainu member of Japan’s Parliament) championed cultural survival, river rights, and repatriation of ancestral remains.',
      contributions:
        'Ainu oral literature (yukar), sustainable watershed governance, and intricate textile and carving designs form an irreplaceable pillar of Northeast Asian heritage.',
      today:
        'With the opening of Upopoy (National Ainu Museum and Park) in Shiraoi (2020) and grassroots language nests, younger Ainu generations are reclaiming language, contemporary music, and cultural pride while continuing to advocate for collective fishing and land rights.',
      sources: [
        'Kayano Shigeru, Our Land Was a Forest: An Ainu Memoir (Westview Press, 1994).',
        'Yukie Chiri, Ainu Shin’yōshū (1923).',
        'Richard Siddle, Race, Resistance and the Ainu of Japan (Routledge, 1996).',
      ],
    },
  },
  {
    id: 'sami',
    verified: true,
    name: 'Sámi',
    selfName: 'Sápmelaš / Sámi',
    continent: 'Europe',
    arctic: true,
    country: 'Norway, Sweden, Finland, Russia (Kola Peninsula)',
    locationLabel: 'Sápmi, Northern Europe & Arctic',
    lat: 68.9,
    lng: 23.04,
    languages: ['Northern Sámi', 'Lule Sámi', 'Southern Sámi', 'Inari Sámi', 'Skolt Sámi', 'Kildin Sámi'],
    themes: [
      'LAND AND TERRITORY',
      'LANGUAGE AND KNOWLEDGE',
      'ENVIRONMENT AND TRADITIONAL KNOWLEDGE',
      'CULTURAL REVIVAL AND CONTEMPORARY RIGHTS',
    ],
    shortIntro:
      'The Indigenous people of Sápmi—spanning northern Norway, Sweden, Finland, and Russia’s Kola Peninsula—known for semi-nomadic reindeer herding, coastal fishing, duodji craftsmanship, and the vocal art of joik.',
    heroImage: communityHero('sami', 'Sámi', 'Sápmi, Northern Europe'),
    artefact: {
      title: 'Gákti Dress & Goavddis (Ceremonial Drum)',
      category: 'Identity Text & Cosmological Map',
      communityOrigin: 'Sámi, Sápmi',
      description:
        'The traditional Sámi gákti conveys the wearer’s home region, family lineage, and social standing through its cut, woven bands (vuoddagat), and silver brooches. Historically, shamans (noaidi) used oval reindeer-hide drums (goavddis) painted with alder-bark cosmological maps—hundreds confiscated in the 17th–18th centuries and now subjects of museum repatriation.',
    },
    sections: {
      introBackground:
        'The Sámi are the Indigenous people of Sápmi, a circumpolar homeland spanning four modern states across northern Fennoscandia and the Kola Peninsula. Organized historically into siida (cooperative seasonal territorial units), Sámi livelihoods diversified into mountain and forest reindeer herding, fjord fishing, river salmon trapping, and overland trade.',
      lifeCulture: {
        knowledge: 'Extensive snow and ice terminology (over 180 terms describing snow stratigraphy and grazing conditions) essential for Arctic climate resilience.',
        food: 'Reindeer meat (boazobiergu), Arctic char, cloudberries (luopmán), angelica, and cured coastal fish.',
        architecture: 'The portable lavvu (conical tent) and turf-and-timber goahti dwellings engineered for sub-zero winds.',
        arts: 'Duodji (functional craftsmanship in birch burl, reindeer antler, pewter thread, and wool) and joik—a vocal art evoking a person, animal, or landscape directly.',
        language: 'Nine living Finno-Ugric Sámi languages exist today; Northern Sámi is the widest spoken, while Inari and Skolt Sámi have seen remarkable community revitalization.',
      },
      timeline: [
        { date: '1751', event: 'Lapp Codicil (annex to Border Treaty between Denmark-Norway and Sweden) affirms cross-border Sámi reindeer migration rights.' },
        { date: '1852', event: 'Kautokeino Rebellion: Sámi uprising against exploitative trade and state/church coercion in northern Norway.' },
        { date: '1917', event: 'First pan-Sámi congress held in Tråante (Trondheim), organized by pioneer Elsa Laula Renberg.' },
        { date: '1979–1981', event: 'Alta Controversy: Sámi civil disobedience against the Alta hydroelectric dam catalyzes Nordic constitutional reforms.' },
        { date: '1989 / 1993 / 1996', event: 'Elected Sámi Parliaments (Sámediggi) established in Norway, Sweden, and Finland.' },
      ],
      resistance:
        'After centuries of forced Christianization, boarding schools, and state "Norwegianization" and "Swedification" policies banning Sámi languages, the 1979–1981 Alta river protests became a watershed. Hunger strikes outside Oslo’s parliament shifted public law, leading to constitutional recognition and elected Sámi Parliaments.',
      contributions:
        'Sámi siida resource sharing, snow-and-ice climate science, duodji design, and international Indigenous diplomacy (helping establish the UN Permanent Forum on Indigenous Issues) have shaped global Arctic governance.',
      today:
        'Contemporary Sámi communities defend calving pastures against industrial wind turbines, mines, and railways ("green colonialism"), winning Norway’s Supreme Court Fosen decision (2021), while thriving in film, literature, and Sámi-language broadcasting.',
      sources: [
        'Veli-Pekka Lehtola, The Sámi People: Traditions in Transition (University of Alaska Press, 2004).',
        'Sámediggi (Sámi Parliament of Norway) Historical Archives.',
        'RiddoDuottarMuseat & Ájtte Swedish Mountain and Sámi Museum.',
      ],
    },
  },
  {
    id: 'san',
    verified: true,
    name: 'San (Ju|’hoansi / Basarwa / Khwe)',
    selfName: 'Ju|’hoansi, !Xóõ, Khwe, Naro, G|ui & allied groups',
    continent: 'Africa',
    arctic: false,
    country: 'Botswana, Namibia, South Africa, Angola, Zimbabwe, Zambia',
    locationLabel: 'Kalahari Basin, Southern Africa',
    lat: -21.6,
    lng: 21.8,
    languages: ['Khoe-Kwadi', "Kx'a", 'Tuu (click-consonant language families)'],
    themes: [
      'ENVIRONMENT AND TRADITIONAL KNOWLEDGE',
      'LAND AND TERRITORY',
      'ART AND ARCHITECTURE',
      'CULTURAL REVIVAL AND CONTEMPORARY RIGHTS',
    ],
    shortIntro:
      'Among the earliest continuous inhabitants of Southern Africa, San peoples preserve millennia-old rock-art traditions and extraordinary botanical, tracking, and water-finding knowledge across the Kalahari.',
    heroImage: communityHero('san', 'San (Ju|’hoansi / Basarwa / Khwe)', 'Kalahari Basin, Southern Africa'),
    artefact: {
      title: 'Ostrich-Eggshell Water Flasks & Rock Engravings',
      category: 'Arid Survival Technology & Visual Archive',
      communityOrigin: 'San Communities, Southern Africa',
      description:
        'Hollowed ostrich eggshells stoppered with grass plugs were buried at strategic desert caches to store water for months across arid Kalahari pans. Tens of thousands of rock paintings and engravings across Tsodilo Hills, Cederberg, and uKhahlamba-Drakensberg record spiritual healing dances and historical encounters.',
    },
    sections: {
      introBackground:
        '"San" is an umbrella term covering diverse foraging and former-foraging peoples of Southern Africa—including Ju|\'hoansi, Naro, !Xóõ, Khwe, G|ui, and G||ana—who speak languages across three distinct families noted for click consonants. Archaeological layers in Border Cave and Wonderwerk Cave reflect deep human continuity across Southern Africa.',
      lifeCulture: {
        knowledge: 'Mastery of animal spoor tracking, desert botany (water-bearing bi tubers and hoodia), and egalitarian hxaro reciprocal gift exchange.',
        food: 'Mongongo nuts, tsamma melons, wild tubers, baobab fruit, honey, and seasonal game.',
        architecture: 'Light hemispherical grass-and-branch shelters built rapidly to align with seasonal mobility and social harmony.',
        arts: 'Polychrome rock art across Southern Africa, ostrich-eggshell beadwork, healing trance dances, and musical bows.',
        language: 'San languages span three distinct families (Tuu, Kx’a, and Khoe-Kwadi), preserving some of the richest consonant inventories on Earth.',
      },
      timeline: [
        { date: '20,000+ BCE – 1800s', event: 'Continuous rock art traditions across Southern Africa, including Tsodilo Hills and uKhahlamba-Drakensberg.' },
        { date: '17th–19th Century', event: 'Colonial frontier expansion in the Cape Colony leads to violent dispossession of |Xam and allied communities.' },
        { date: '1997–2002', event: 'Relocation of G|ui and G||ana San communities from Botswana’s Central Kalahari Game Reserve (CKGR).' },
        { date: '2006', event: 'Botswana High Court affirms CKGR San communities’ legal right to return to their ancestral lands.' },
        { date: '2017 / 2019', event: 'San leaders launch the San Code of Research Ethics—Africa’s first Indigenous-led research ethics protocol.' },
      ],
      resistance:
        'After surviving centuries of colonial frontier violence and exclusion from fenced conservation parks, San organizations such as First People of the Kalahari, WIMSA, and the South African San Council secured landmark legal victories—including the 2006 Botswana High Court return ruling and benefit-sharing agreements.',
      contributions:
        'San ecological tracking science, egalitarian conflict-resolution practices, and Southern African rock art are foundational treasures of human cultural heritage. Their San Code of Research Ethics sets a global standard against extractive scholarship.',
      today:
        'San communities today advocate for secure ancestral land tenure, access to education in mother tongues, preservation of critically endangered languages like N|uu, and equitable community-led conservation.',
      sources: [
        'South African San Institute (SASI), San Code of Research Ethics (2017).',
        'Richard B. Lee, The Dobe Ju/’hoansi (1984 / 2013).',
        'Digital Bleek and Lloyd Archive (University of Cape Town) documenting |Xam oral literature.',
      ],
    },
  },
  {
    id: 'maasai',
    verified: true,
    name: 'Maasai',
    selfName: 'Ilmaasai (Maa-speakers)',
    continent: 'Africa',
    arctic: false,
    country: 'Kenya & Tanzania',
    locationLabel: 'East African Rift Valley',
    lat: -2.4,
    lng: 36.2,
    languages: ['Maa (Eastern Nilotic)', 'Swahili', 'English'],
    themes: [
      'ENVIRONMENT AND TRADITIONAL KNOWLEDGE',
      'LAND AND TERRITORY',
      'CULTURE AND IDENTITY',
      'CULTURAL REVIVAL AND CONTEMPORARY RIGHTS',
    ],
    shortIntro:
      'Semi-nomadic pastoralists of the Kenyan and Tanzanian Rift Valley whose rotational grazing systems co-evolved with East Africa’s savanna wildlife corridors.',
    heroImage: communityHero('maasai', 'Maasai', 'East African Rift Valley'),
    artefact: {
      title: 'Orkararu Beaded Collars & Age-Set Governance',
      category: 'Visual Language & Social Architecture',
      communityOrigin: 'Maasai, Kenya & Tanzania',
      description:
        'Maasai women’s intricate glass beadwork encodes social age-set, marital standing, parental status, and community blessings through deliberate color symbolism—red for unity and courage, blue for sky and rain, white for milk and peace, green for pasture nourishment.',
    },
    sections: {
      introBackground:
        'Migrating southward along the Nile corridor into the East African Rift Valley between the 15th and 18th centuries, the Maasai built a resilient pastoral society organized around age-sets (ilporrori) and clan lineages. Cattle (inkishu) stand at the heart of Maasai spiritual, economic, and diplomatic life.',
      lifeCulture: {
        knowledge: 'Rotational wet- and dry-season pasture management (olopololi) that prevents soil degradation and preserves wildlife migration corridors.',
        food: 'Milk, fermented sour milk, cattle pastoral products, and grains obtained via regional trade.',
        architecture: 'Inkajijik (loaf-shaped timber, mud, and cow-dung homes) arranged inside protective thorn-branch enkang enclosures.',
        arts: 'Adumu (jumping dance), polyphonic call-and-response vocal music, and symbolic beadwork crafted by women’s collectives.',
        language: 'Maa is an Eastern Nilotic language spoken across southern Kenya and northern Tanzania.',
      },
      timeline: [
        { date: '1904 & 1911', event: 'Anglo-Maasai Agreements: British colonial authorities coerce Maasai leaders into ceding vast Rift Valley pastures for settler ranching.' },
        { date: '1959', event: 'Creation of Serengeti National Park displaces Maasai from central grazing plains into the Ngorongoro Conservation Area.' },
        { date: '2000s–Present', event: 'Maasai legal challenges at the East African Court of Justice defend ancestral grazing rights in Loliondo and Ngorongoro.' },
      ],
      resistance:
        'Despite the devastating 1904 and 1911 land treaties and post-colonial exclusionary conservation boundaries, Maasai elders, women’s collectives, and youth organizations have mounted sustained legal and international advocacy against forced evictions.',
      contributions:
        'Ecological research increasingly confirms that mobile Maasai pastoralism enhances savanna biodiversity and maintains open grassland corridors vital for migratory wildlife.',
      today:
        'Maasai communities lead community wildlife conservancies, solar energy enterprises, women’s beadwork cooperatives, and legal defense of communal land titles.',
      sources: [
        'Dorothy L. Hodgson, Being Maasai, Becoming Indigenous (Indiana University Press, 2011).',
        'Lotte Hughes, Moving the Maasai: A Colonial Misadventure (Palgrave, 2006).',
        'International Work Group for Indigenous Affairs (IWGIA) East Africa dossiers.',
      ],
    },
  },
  {
    id: 'haida',
    verified: true,
    name: 'Haida (Xaad / Xaayda)',
    selfName: 'Xaad / Xaayda',
    continent: 'North America',
    arctic: false,
    country: 'Canada (Haida Gwaii, BC) & USA (Prince of Wales Island, Alaska)',
    locationLabel: 'Haida Gwaii, Pacific Northwest Coast',
    lat: 53.25,
    lng: -132.07,
    languages: ['Xaad Kíl / Xaayda Kil (Language Isolate)', 'English'],
    themes: [
      'ART AND ARCHITECTURE',
      'LAND AND TERRITORY',
      'RESISTANCE AND SOVEREIGNTY',
      'CULTURAL REVIVAL AND CONTEMPORARY RIGHTS',
    ],
    shortIntro:
      'A maritime nation of Haida Gwaii ("Islands of the People") famed for monumental cedar totem poles, ocean-going canoes, formline art, and landmark recognition of Indigenous land title.',
    heroImage: communityHero('haida', 'Haida (Xaad / Xaayda)', 'Haida Gwaii, Pacific Northwest Coast'),
    artefact: {
      title: 'Formline Art & Monumental Cedar Poles',
      category: 'Visual Heraldry & Maritime Engineering',
      communityOrigin: 'Haida Gwaii, Pacific Northwest',
      description:
        'Haida formline design uses ovoids, U-forms, and S-forms in black, red, and blue-green pigments to record clan crests (Eagle and Raven moieties), ancestral treaties, and histories on monumental cedar poles, bentwood boxes, and woven spruce-root hats.',
    },
    sections: {
      introBackground:
        'Positioned off Canada’s Pacific coast on Haida Gwaii, the Haida built one of North America’s great maritime societies through deep-sea cedar-canoe voyaging, salmon and halibut fisheries, and potlatch governance. Haida society is structured into two matrilineal moieties—Raven and Eagle—governing marriage, inheritance, and stewardship.',
      lifeCulture: {
        knowledge: 'Red and yellow cedar stewardship, Pacific navigation, intertidal clam-garden tending, and sustainable forestry.',
        food: 'Chinook and sockeye salmon, halibut, herring roe on kelp (k’aaw), shellfish, berries, and seaweeds.',
        architecture: 'Monumental post-and-beam red cedar plank houses fronted by heraldic, memorial, and mortuary poles (gyáa’aang).',
        arts: 'Cedar carving, argillite slate carving, spruce-root basketry, button-blanket regalia, and potlatch ceremony.',
        language: 'Xaad Kíl / Xaayda Kil is a language isolate actively supported by fluent Elder-apprentice immersion programs.',
      },
      timeline: [
        { date: '1862–1880s', event: 'Smallpox epidemics devastate Haida Gwaii; survivors consolidate primarily at Skidegate and Old Massett.' },
        { date: '1884–1951', event: 'Canadian Indian Act criminalizes the Potlatch ceremony, forcing governance and regalia traditions underground.' },
        { date: '1985', event: 'Lyell Island (Athlii Gwaii) blockade: Haida Elders and youth halt old-growth clear-cut logging, creating Gwaii Haanas co-management.' },
        { date: '2024', event: 'Gaayhllxid • Gíihlagalgang "Rising Tide" Haida Title Lands Agreement formally recognizes Haida Aboriginal title across all of Haida Gwaii.' },
      ],
      resistance:
        'In 1985, Haida Elders dressed in button blankets stood on the logging road at Athlii Gwaii (Lyell Island) to defend old-growth cedars—a watershed victory that birthed the Gwaii Haanas co-management model and culminated in the 2024 recognition of Haida Aboriginal title across the archipelago.',
      contributions:
        'Haida artists—including Charles Edenshaw, Bill Reid, and Robert Davidson—kept Pacific Northwest formline traditions vibrant globally, while Haida Watchmen programs pioneered Indigenous-led heritage conservation.',
      today:
        'The Council of the Haida Nation governs land stewardship, marine protection, and language immersion across Haida Gwaii alongside Kaigani Haida communities in southeast Alaska.',
      sources: [
        'Council of the Haida Nation Official Heritage & Title Archives.',
        'George F. MacDonald, Haida Monumental Art (UBC Press, 1983).',
        'Gwaii Haanas National Park Reserve & Haida Heritage Site Co-management Records.',
      ],
    },
  },
  {
    id: 'inuit',
    verified: true,
    name: 'Inuit (incl. Kalaallit & Inuvialuit)',
    selfName: 'Inuit ("The People")',
    continent: 'North America',
    arctic: true,
    country: 'Canada (Inuit Nunangat), Greenland (Kalaallit Nunaat), USA (Alaska), Russia (Chukotka)',
    locationLabel: 'Circumpolar Arctic (Inuit Nunangat & Greenland)',
    lat: 68.5,
    lng: -78.0,
    languages: ['Inuktitut', 'Inuinnaqtun', 'Kalaallisut (Greenlandic)', 'Iñupiatun'],
    themes: [
      'ENVIRONMENT AND TRADITIONAL KNOWLEDGE',
      'LAND AND TERRITORY',
      'CULTURE AND IDENTITY',
      'CULTURAL REVIVAL AND CONTEMPORARY RIGHTS',
    ],
    shortIntro:
      'Circumpolar Indigenous peoples across Alaska, northern Canada, and Greenland who engineered sea-ice navigation, the qajaq, and Arctic self-governance—including creating Nunavut in 1999.',
    heroImage: communityHero('inuit', 'Inuit (incl. Kalaallit & Inuvialuit)', 'Circumpolar Arctic'),
    artefact: {
      title: 'Qajaq (Kayak), Ulu & Snow Goggles (Ilgaak)',
      category: 'Polar Hydrodynamics & Optics',
      communityOrigin: 'Inuit Nunangat & Kalaallit Nunaat',
      description:
        'Constructed from driftwood and bone lashed with sinew and covered in oiled sealskin, the Inuit qajaq is an aerodynamic marine craft tailored precisely to its paddler’s body. Slitted bone or wood snow goggles (ilgaak) prevented Arctic snow blindness centuries before modern eyewear.',
    },
    sections: {
      introBackground:
        'Descendants of the Thule culture who expanded rapidly eastward from Alaska across the Canadian Arctic to Greenland around 1000–1300 CE, the Inuit developed unmatched technological mastery of snow, sea ice, and polar marine ecosystems.',
      lifeCulture: {
        knowledge: 'Inuit Qaujimajatuqangit (IQ)—holistic knowledge of sea-ice formation, ocean currents, animal behavior, weather reading, and community sharing.',
        food: 'Ringed seal, bowhead and beluga whale, caribou, Arctic char, muskox, and tundra berries.',
        architecture: 'Iglu (compressed snow-block dome shelters), qarmaq (stone-and-turf winter dwellings), and summer sealskin tupiq tents.',
        arts: 'Soapstone and whalebone sculpture, Kinngait (Cape Dorset) printmaking, throat singing (katajjaq), and caribou-skin amauti parkas.',
        language: 'Eskaleut / Inuit languages spoken from Alaska to Greenland; Inuktitut syllabics are widely used in Nunavut and Nunavik.',
      },
      timeline: [
        { date: 'c. 1000–1300 CE', event: 'Thule ancestors establish maritime hunting communities across the North American Arctic to Kalaallit Nunaat.' },
        { date: '1953–1955', event: 'High Arctic Relocation: Canadian government forcibly relocates Inuit families from Inukjuak to Resolute and Grise Fiord.' },
        { date: '1979 / 2009', event: 'Greenland achieves Home Rule (1979) and expanded Self-Government (2009), recognizing Kalaallisut as sole official language.' },
        { date: '1999', event: 'Creation of Nunavut ("Our Land") as a self-governing Canadian territory following the 1993 Nunavut Land Claims Agreement.' },
      ],
      resistance:
        'Facing forced sedentarization, sled-dog slaughters, residential schools, and High Arctic relocations in the mid-20th century, Inuit leaders founded Inuit Tapiriit Kanatami (1971) and the Inuit Circumpolar Council (1977), securing modern self-determination agreements including Nunavut (1999) and Greenlandic self-rule.',
      contributions:
        'Inuit inventions—the qajaq, hooded parka, snow goggles, and toggle-head harpoon—transformed polar exploration globally, while Inuit sea-ice observations now anchor Arctic climate science.',
      today:
        'Inuit governments and youth lead polar conservation, Inuktitut digital publishing, cinema (including Zacharias Kunuk’s Atanarjuat: The Fast Runner), and climate-justice advocacy.',
      sources: [
        'Inuit Tapiriit Kanatami (ITK) & Inuit Circumpolar Council (ICC) archives.',
        'Nunavut Tunngavik Incorporated historical dossiers.',
        'National Museum of the American Indian & Greenland National Museum.',
      ],
    },
  },
  {
    id: 'dine',
    verified: true,
    name: 'Diné (Navajo)',
    selfName: 'Diné ("The People")',
    continent: 'North America',
    arctic: false,
    country: 'United States (Arizona, New Mexico, Utah)',
    locationLabel: 'Diné Bikéyah (Colorado Plateau)',
    lat: 36.06,
    lng: -109.54,
    languages: ['Diné Bizaad (Southern Athabaskan)', 'English'],
    themes: [
      'LANGUAGE AND KNOWLEDGE',
      'COLONISATION AND DISPLACEMENT',
      'CULTURE AND IDENTITY',
      'ART AND ARCHITECTURE',
    ],
    shortIntro:
      'Stewards of Diné Bikéyah between the Four Sacred Mountains, whose resilience after the 1864 Long Walk, weaving artistry, and WWII Diné Bizaad Code Talkers shaped world history.',
    heroImage: communityHero('dine', 'Diné (Navajo)', 'Diné Bikéyah, Colorado Plateau'),
    artefact: {
      title: 'Diné Bizaad WWII Code & Upright-Loom Textiles',
      category: 'Linguistic Cryptography & Weaving Art',
      communityOrigin: 'Diné Bikéyah, American Southwest',
      description:
        'During World War II, 29 original Diné Marines created an unbreakable battlefield code rooted in the tonal complexity and specialized vocabulary of Diné Bizaad—transmitting thousands of critical messages without error. Equally celebrated, Diné weavers craft intricate geometric tapestries dyed with desert plants and Churro wool.',
    },
    sections: {
      introBackground:
        'Living within Diné Bikéyah—bounded by four sacred mountains on the Colorado Plateau—the Diné integrate Apachean heritage with dryland maize farming and Churro sheep pastoralism into a matrilineal clan society guided by Hózhó (harmony, beauty, and balance).',
      lifeCulture: {
        knowledge: 'Dryland floodwater maize agriculture, herbal medicine, Navajo-Churro sheep husbandry, and ceremonial astronomy.',
        food: 'Blue corn (naadą́ą́ʼ dootłʼizh), squash, mutton stew, wild greens, and commodity-era frybread.',
        architecture: 'The octagonal Hooghan (hogan), built with its entrance facing the rising eastern sun as both dwelling and sacred ceremonial space.',
        arts: 'Upright-loom wool weaving, silver-and-turquoise metalwork (developed since the 1860s), and chantway traditions.',
        language: 'Diné Bizaad is the most widely spoken Native American language north of Mexico.',
      },
      timeline: [
        { date: '1864–1868', event: 'The Long Walk (Hwéeldi): U.S. Army forces ~9,000 Diné on a brutal march to internment at Bosque Redondo, New Mexico.' },
        { date: '1868', event: 'Treaty of Bosque Redondo enables the Diné to return to their sacred homeland—rare among U.S. treaties.' },
        { date: '1942–1945', event: 'Over 400 Diné Code Talkers serve in the Pacific; their code remains unbroken and classified until 1968.' },
        { date: '1968', event: 'Diné College (originally Navajo Community College) founded as the first tribally controlled college in the United States.' },
      ],
      resistance:
        'Led in the 1860s by Barboncito and Manuelito, Diné negotiators secured the Treaty of 1868 enabling return from Bosque Redondo. In the 20th century, Diné leaders opposed coercive livestock reductions, established Diné College (1968), and banned uranium mining on Navajo lands (2005) while advocating for mine remediation.',
      contributions:
        'Diné Code Talkers played a decisive role in Allied WWII Pacific communications; Diné weavers and silversmiths set global standards in textile and metal arts; Diné College pioneered tribal higher education.',
      today:
        'The Navajo Nation encompasses the largest Indigenous land base in the United States, advancing Diné language immersion schools, renewable solar projects, and water-rights sovereignty.',
      sources: [
        'Jennifer Nez Denetdale, Reclaiming Diné History (University of Arizona Press, 2007).',
        'Chester Nez & Judith Schiess Avila, Code Talker (2011).',
        'Navajo Nation Museum & Library of Congress Veterans History Project.',
      ],
    },
  },
  {
    id: 'quechua',
    verified: true,
    name: 'Quechua (Runakuna)',
    selfName: 'Runakuna ("The People")',
    continent: 'South America',
    arctic: false,
    country: 'Peru, Bolivia, Ecuador, Chile, Argentina, Colombia',
    locationLabel: 'Central Andes',
    lat: -13.52,
    lng: -71.97,
    languages: ['Quechua (Runasimi / Kichwa)', 'Spanish'],
    themes: [
      'ENVIRONMENT AND TRADITIONAL KNOWLEDGE',
      'ART AND ARCHITECTURE',
      'RESISTANCE AND SOVEREIGNTY',
      'LANGUAGE AND KNOWLEDGE',
    ],
    shortIntro:
      'Speakers of Runasimi across the Andes—heirs to Tawantinsuyu engineering, agricultural terracing, knotted khipu record-keeping, and Túpac Amaru II’s historic anti-colonial rebellion.',
    heroImage: communityHero('quechua', 'Quechua (Runakuna)', 'Central Andes, Peru'),
    artefact: {
      title: 'Khipu Knotted Cords & Andenes Terraces',
      category: 'Information Technology & Alpine Agronomy',
      communityOrigin: 'Quechua / Andean Highlands',
      description:
        'Khipu (quipu) are multi-colored cotton and camelid-fiber cord assemblies using decimal knot positions to encode census, tribute, calendar, and narrative records across Tawantinsuyu. Meanwhile, stone-walled andenes capture solar warmth and prevent erosion above 3,500 meters.',
    },
    sections: {
      introBackground:
        'Numbering over 8–10 million people across six Andean republics, Quechua-speaking communities (Runakuna) represent the living continuation of pre-Columbian Andean civilizations including Tawantinsuyu (the Inca state). Anchored by the reciprocity ethic of Ayni ("today for you, tomorrow for me") and Ayllu kin-territorial units, Quechua society links ecological zones from coastal valleys to high puna grasslands.',
      lifeCulture: {
        knowledge: 'Vertical archipelago agriculture cultivating over 3,000 native potato varieties, quinoa, and maize across altitude belts; freeze-drying ch’uñu.',
        food: 'Potatoes (papa), quinoa, kiwicha, olluco, maize, guinea pig (quwi), and alpaca.',
        architecture: 'Earthquake-resistant ashlar dry-stone masonry and hand-woven ichu-grass suspension bridges such as Q’eswachaka.',
        arts: 'Backstrap-loom pallay textiles encoding community cosmology, charango and quena music, and seasonal solstice festivals.',
        language: 'Runasimi (Quechua) holds official language recognition in Peru, Bolivia, and Ecuador across dozens of regional varieties.',
      },
      timeline: [
        { date: '1438–1532', event: 'Tawantinsuyu connects the Andes via a 40,000-km Qhapaq Ñan road network and qullqa food storage depots.' },
        { date: '1536–1572', event: 'Manco Inca and Túpac Amaru I lead 36 years of Neo-Inca resistance from Vilcabamba.' },
        { date: '1780–1781', event: 'José Gabriel Condorcanqui (Túpac Amaru II) and Micaela Bastidas lead the largest anti-colonial uprising in 18th-century South America.' },
        { date: '1975–Present', event: 'Quechua gains official language status in Peru (1975) and plurinational recognition in Bolivia and Ecuador.' },
      ],
      resistance:
        'From Vilcabamba’s Neo-Inca state (1536–1572) to Túpac Amaru II and Micaela Bastidas’s 1780–81 insurrection against Spanish forced labor (mita), Quechua communities repeatedly challenged colonial exploitation. In modern times, Andean movements secured agrarian reform and constitutional linguistic rights.',
      contributions:
        'Andean Indigenous farmers domesticated the potato, quinoa, and critical frost-tolerant crop genetics that feed billions globally today, alongside seismic stone architecture and community water governance.',
      today:
        'Quechua communities lead native seed sanctuaries (such as Parque de la Papa near Pisaq), bilingual intercultural education, contemporary Runasimi music, and glacier-watershed protection.',
      sources: [
        'Charles F. Walker, The Tupac Amaru Rebellion (Harvard University Press, 2014).',
        'Parque de la Papa (Potato Park, Pisaq) Indigenous Biocultural Heritage Archive.',
        'UNESCO Qhapaq Ñan Andean Road System & Q’eswachaka Intangible Heritage dossiers.',
      ],
    },
  },
  {
    id: 'mapuche',
    verified: true,
    name: 'Mapuche',
    selfName: 'Mapuche ("People of the Land")',
    continent: 'South America',
    arctic: false,
    country: 'Chile & Argentina',
    locationLabel: 'Wallmapu (Araucanía & Patagonia)',
    lat: -38.74,
    lng: -72.6,
    languages: ['Mapudungun (Language Isolate)', 'Spanish'],
    themes: [
      'RESISTANCE AND SOVEREIGNTY',
      'LAND AND TERRITORY',
      'CULTURAL REVIVAL AND CONTEMPORARY RIGHTS',
      'CULTURE AND IDENTITY',
    ],
    shortIntro:
      '"People of the Land" of Wallmapu—one of the few Indigenous nations in the Americas to repel both Inca expansion and Spanish conquest for more than three centuries.',
    heroImage: communityHero('mapuche', 'Mapuche', 'Wallmapu (Araucanía & Patagonia)'),
    artefact: {
      title: 'Kultrun Ceremonial Drum & Rütrafe Silverwork',
      category: 'Cosmological Map & Sacred Metalwork',
      communityOrigin: 'Mapuche, Wallmapu',
      description:
        'The kultrun—a shallow wooden bowl drum played by the machi (spiritual healer)—is painted with the four cardinal quadrants of the Mapuche cosmos (Meli Witran Mapu), symbolizing equilibrium between earthly and ancestral dimensions.',
    },
    sections: {
      introBackground:
        'Inhabiting Wallmapu—spanning southern Chile (Gulumapu) and Argentine Patagonia (Puelmapu)—the Mapuche maintained decentralized autonomous lineages (lof) led by lonkos and wartime toquis. Through tactical adaptation during the Arauco War, the Mapuche compelled the Spanish Crown to sign formal treaties recognizing Mapuche sovereignty south of the Biobío River.',
      lifeCulture: {
        knowledge: 'Agroforestry around the sacred pewén (Araucaria araucana), herbal medicine led by machis, and consensus parliament assemblies (koyagtun).',
        food: 'Piñones (pewén pine nuts), potatoes, merkén smoked chili seasoning, quinoa, and mudai fermented grain beverage.',
        architecture: 'The ruka, a spacious oval reed-and-timber home oriented toward the eastern sunrise (puel).',
        arts: 'Silver pectoral jewelry (trapelakucha), geometric poncho weaving (makuñ), and trutruka horn music.',
        language: 'Mapudungun ("Speech of the Land") is a language isolate actively taught in intercultural Mapuche schools.',
      },
      timeline: [
        { date: '1553–1598', event: 'Arauco War: Lautaro, Caupolicán, and Pelantaro defeat Spanish forces; Destruction of the Seven Cities secures the Biobío frontier.' },
        { date: '1641', event: 'Treaty of Quillín: Spain formally recognizes Mapuche independence south of the Biobío River.' },
        { date: '1861–1883', event: 'Chile’s "Pacification of Araucanía" and Argentina’s "Conquest of the Desert" forcibly annex Wallmapu.' },
        { date: '1990s–Present', event: 'Mapuche land recovery movements, Mapudungun revival, and civic participation in constitutional debates.' },
      ],
      resistance:
        'Few anti-colonial military campaigns match the Mapuche defense of Wallmapu: studying Spanish cavalry tactics firsthand, young strategist Lautaro transformed Mapuche infantry and cavalry, defeating Pedro de Valdivia in 1553 and safeguarding independent Mapuche nationhood until the 1880s.',
      contributions:
        'Mapuche diplomacy forged over 30 formal treaties (parlamentos) with Spain, establishing major precedents in Indigenous treaty law, while Mapuche stewardship preserved ancient Araucaria forests.',
      today:
        'Over 1.7 million Mapuche live across urban centers like Santiago and rural communities in Araucanía and Patagonia, asserting land restitution against industrial timber plantations and advancing Mapudungun revitalization.',
      sources: [
        'José Bengoa, Historia del pueblo mapuche (1985).',
        'Fernando Pairican, Malón: La rebelión del movimiento mapuche (2014).',
        'Museo Mapuche de Cañete archives.',
      ],
    },
  },
  {
    id: 'aboriginal-australian',
    verified: true,
    name: 'Aboriginal Australian Peoples',
    selfName: 'Over 250 Distinct Nations (e.g. Yolŋu, Arrernte, Bunuba, Wiradjuri, Gunditjmara)',
    continent: 'Oceania',
    arctic: false,
    country: 'Australia',
    locationLabel: 'Mainland Australia & Tasmania',
    lat: -23.7,
    lng: 133.88,
    languages: ['250+ Indigenous Language Groups (e.g. Yolŋu Matha, Pitjantjatjara, Warlpiri, Wiradjuri)'],
    themes: [
      'ENVIRONMENT AND TRADITIONAL KNOWLEDGE',
      'LAND AND TERRITORY',
      'ART AND ARCHITECTURE',
      'RESISTANCE AND SOVEREIGNTY',
    ],
    shortIntro:
      'Comprising hundreds of distinct First Nations with more than 60,000 years of continuous connection to Country—creating humanity’s oldest continuing living cultures, fire-stick land management, and Songlines.',
    heroImage: communityHero('aboriginal-australian', 'Aboriginal Australian Peoples', 'Mainland Australia & Tasmania'),
    artefact: {
      title: 'Budj Bim Stone Aquaculture & Cool-Burning Stewardship',
      category: 'Ancient Hydro-Engineering & Savanna Ecology',
      communityOrigin: 'Gunditjmara & Australian First Nations',
      description:
        'Over 6,600 years ago, Gunditjmara people engineered basalt stone channels, weirs, and holding ponds at Budj Bim (UNESCO World Heritage site) to farm kooyang (short-finned eels) year-round. Across the continent, systematic cool-season cultural burning prevented catastrophic wildfires and nurtured native grasslands.',
    },
    sections: {
      introBackground:
        'Aboriginal Australians are not a single culture but over 250 distinct linguistic nations—such as the Yolŋu of Arnhem Land, Arrernte of Central Australia, Gunditjmara of Victoria, Bunuba of the Kimberley, and Gadigal of Sydney—united by complex kinship and The Dreaming (Tjukurpa / Altjeringa), a spiritual-ecological law linking people, ancestors, and Country.',
      lifeCulture: {
        knowledge: 'Cultural fire-stick land management, astronomical star maps (such as Emu in the Sky), and Budj Bim stone aquaculture.',
        food: 'Bush foods including wattleseed, finger lime, kangaroo, barramundi, bogong moths, and wild yams.',
        architecture: 'Seasonal domed shelters, stone fish traps (Brewarrina, Budj Bim), and rock shelter galleries.',
        arts: 'Bark painting (Arnhem Land), Western Desert dot painting, carved boab nuts, and yidaki (didgeridoo) music.',
        language: 'Over 250 distinct languages historically; community revival programs are actively restoring sleeping languages such as Kaurna and Palawa Kani.',
      },
      timeline: [
        { date: '65,000+ Years BP', event: 'Archaeological records (e.g., Madjedbebe rock shelter) demonstrate deep continuous human presence across Australia.' },
        { date: '1788–1900s', event: 'British colonization under the false doctrine of terra nullius triggers frontier resistance led by Pemulwuy, Windradyne, Yagan, and Jandamarra.' },
        { date: '1910s–1970s', event: 'Stolen Generations: Tens of thousands of Aboriginal and Torres Strait Islander children forcibly separated from families.' },
        { date: '1963 & 1967', event: 'Yirrkala Bark Petitions assert Yolŋu land rights; 1967 Referendum removes discriminatory constitutional exclusions.' },
        { date: '1992', event: 'Mabo v Queensland (No 2) overturns terra nullius, recognizing Native Title in Australian law.' },
      ],
      resistance:
        'Resistance began in 1788 with warriors like Pemulwuy around Sydney and continued across frontiers with Jandamarra in the Kimberley (1894–97). In the 20th century, the 1938 Day of Mourning, the 1963 Yirrkala Bark Petitions, the 1966 Wave Hill Walk-Off led by Vincent Lingiari, and the 1972 Aboriginal Tent Embassy transformed Australian law.',
      contributions:
        'Aboriginal cultural fire management is widely adopted today to cut wildfire carbon emissions; Budj Bim stands as one of Earth’s oldest aquaculture complexes; contemporary First Nations art is celebrated globally.',
      today:
        'First Nations ranger programs steward over 40% of Australia’s conservation estate while communities advance state-level treaties, truth-telling commissions, and language revitalization.',
      sources: [
        'Australian Institute of Aboriginal and Torres Strait Islander Studies (AIATSIS).',
        'Bill Gammage, The Biggest Estate on Earth (2011).',
        'UNESCO World Heritage Centre: Budj Bim Cultural Landscape (2019).',
      ],
    },
  },
  {
    id: 'maori',
    verified: true,
    name: 'Māori (Tangata Whenua)',
    selfName: 'Tangata Whenua / Ngāi Māori',
    continent: 'Oceania',
    arctic: false,
    country: 'Aotearoa / New Zealand',
    locationLabel: 'Aotearoa (North & South Islands)',
    lat: -38.14,
    lng: 176.24,
    languages: ['Te Reo Māori (Eastern Polynesian)', 'English'],
    themes: [
      'ART AND ARCHITECTURE',
      'RESISTANCE AND SOVEREIGNTY',
      'LANGUAGE AND KNOWLEDGE',
      'CULTURAL REVIVAL AND CONTEMPORARY RIGHTS',
    ],
    shortIntro:
      'Polynesian ocean navigators who settled Aotearoa centuries ago, crafting intricate carved marae architecture, kaitiakitanga environmental guardianship, and global benchmarks in language revitalization.',
    heroImage: communityHero('maori', 'Māori (Tangata Whenua)', 'Aotearoa / New Zealand'),
    artefact: {
      title: 'Wharenui (Carved Ancestral House) & Te Tiriti o Waitangi',
      category: 'Architectural Cosmology & Founding Treaty',
      communityOrigin: 'Aotearoa / New Zealand',
      description:
        'A wharenui is the physical embodiment of an eponymous ancestor: the ridgepole forms the spine, rafters form the ribs, and carved poupou line the interior walls recording whakapapa (genealogy). Alongside this, the 1840 Māori-language Te Tiriti o Waitangi remains Aotearoa’s foundational constitutional compact.',
    },
    sections: {
      introBackground:
        'Navigating double-hulled waka hourua across the Pacific from Hawaiki around 1250–1300 CE, Māori ancestors adapted Polynesian horticulture and oceanic traditions to temperate Aotearoa. Organized by whānau (extended family), hapū (sub-tribe), and iwi (nation), Māori society centers on mana, whakapapa (genealogy), and kaitiakitanga (intergenerational guardianship).',
      lifeCulture: {
        knowledge: 'Celestial ocean navigation, maramataka (lunar ecological calendar), and rāhui (temporary resource bans for ecosystem recovery).',
        food: 'Kūmara (sweet potato) stored in subterranean pits, fernroot, eel (tuna), coastal shellfish, and hāngī earth-oven cooking.',
        architecture: 'Fortified hilltop pā settlements and ceremonial marae complexes featuring carved wharenui.',
        arts: 'Whakairo (wood and pounamu jade carving), tā moko (sacred skin tattooing), raranga (harakeke flax weaving), and kapa haka.',
        language: 'Te Reo Māori is an official language of New Zealand, revitalized from steep decline by Kōhanga Reo (language nests) launched in 1982.',
      },
      timeline: [
        { date: 'c. 1250–1300 CE', event: 'Polynesian ocean-going waka fleets settle Aotearoa, establishing diverse iwi across both islands.' },
        { date: '1840', event: 'Signing of Te Tiriti o Waitangi / Treaty of Waitangi between the British Crown and over 500 rangatira (chiefs).' },
        { date: '1845–1872', event: 'New Zealand Wars: Iwi coalitions including Ngāpuhi, Tainui (Kīngitanga), and Taranaki defend land and sovereignty.' },
        { date: '1975', event: 'Dame Whina Cooper leads the 1,000-km Māori Land March; Waitangi Tribunal established.' },
        { date: '2017', event: 'Te Awa Tupua Act grants legal personhood to the Whanganui River—a global milestone in Indigenous environmental law.' },
      ],
      resistance:
        'From Hōne Heke and Te Ruki Kawiti’s tactical pā fortifications in the 1840s and the non-violent resistance of Parihaka (1881) led by Te Whiti o Rongomai and Tohu Kākahi, to Dame Whina Cooper’s 1975 Land March, Māori leadership reshaped Treaty jurisprudence.',
      contributions:
        'Kōhanga Reo immersion nests became the world’s premier blueprint for Indigenous language recovery, while the 2017 legal personhood of the Whanganui River inspired rights-of-nature legislation worldwide.',
      today:
        'Māori culture is integral to Aotearoa’s civic life, broadcasting (Whakaata Māori), literature, and science, while ongoing Waitangi Tribunal work addresses remaining land and marine claims.',
      sources: [
        'Te Ara – The Encyclopedia of New Zealand (Government of New Zealand).',
        'Ranginui Walker, Ka Whawhai Tonu Matou: Struggle Without End (1990).',
        'Waitangi Tribunal Official Reports & Archives New Zealand.',
      ],
    },
  },
];

export const DIRECTORY_COMMUNITIES: CommunityRecord[] = [
  ...AFRICA_EXTENDED_PROFILES,
  ...ASIA_EXTENDED_PROFILES,
  ...EURASIA_ARCTIC_EXTENDED_PROFILES,
  ...NORTH_AMERICA_EXTENDED_PROFILES,
  ...SOUTH_AMERICA_EXTENDED_PROFILES,
  ...OCEANIA_EXTENDED_PROFILES,
];

export const ALL_COMMUNITIES: CommunityRecord[] = [
  ...VERIFIED_PROFILES,
  ...DIRECTORY_COMMUNITIES,
];
