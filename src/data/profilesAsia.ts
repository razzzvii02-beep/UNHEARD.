import type { CommunityRecord } from '../types/atlas';
import { communityHero } from './communityHelper';

export const ASIA_EXTENDED_PROFILES: CommunityRecord[] = [
  {
    id: 'bhil',
    verified: true,
    name: 'Bhil',
    selfName: 'Bhil / Bhilala',
    continent: 'Asia',
    arctic: false,
    country: 'India (Rajasthan, MP, Gujarat, Maharashtra)',
    locationLabel: 'Aravalli, Vindhya & Satpura Ranges',
    lat: 23.4,
    lng: 74.4,
    languages: ['Bhili (Indo-Aryan)', 'Wagdi', 'Hindi', 'Gujarati', 'Marathi'],
    themes: ['RESISTANCE AND SOVEREIGNTY', 'ART AND ARCHITECTURE', 'CULTURE AND IDENTITY'],
    shortIntro:
      'One of western India’s largest Adivasi groups, noted for Pithora ritual wall paintings and the 1913 Mangarh Hill resistance led by Govind Guru.',
    heroImage: communityHero('bhil', 'Bhil', 'India (Rajasthan, MP, Gujarat, Maharashtra)'),
    artefact: {
      title: 'Pithora Ritual Wall Murals & Bhil Stipple Art',
      category: 'Sacred Painting & Visual Narrative',
      communityOrigin: 'Bhil & Bhilala, Madhya Pradesh & Gujarat',
      description:
        'Painted across mud walls in thanksgiving ceremonies (Lakhara), Pithora murals depict sacred horses, agricultural scenes, sun, and moon enclosed in a ritual threshold. Pioneered onto paper and canvas by Bhuri Bai, contemporary Bhil painting uses rhythmic dots of natural mineral and acrylic pigments to chronicle forest folklore.',
    },
    sections: {
      introBackground:
        'Numbering over 17 million people across western and central India, the Bhil are among India’s largest Indigenous Adivasi nations, deeply rooted in the Aravalli, Vindhya, and Satpura hill ranges. Historically renowned archers and autonomous forest stewards, Bhil chieftaincies maintained distinct territory-guardian treaties with neighboring Rajput and Maratha polities.',
      lifeCulture: {
        knowledge: 'Dryland hill-terrace farming, bamboo architecture, mahua preservation, and medicinal roots of the Vindhya dry deciduous forests.',
        food: 'Maize flatbreads (makki ki roti), jowar and bajra millets, chana pulses, wild forest greens, and mango chutney.',
        architecture: 'Dispersed hillside mud-and-bamboo homesteads (tapra) built overlooking family fields to safeguard soil and pasture.',
        arts: 'Pithora sacred murals, Padma Shri artist Bhuri Bai’s dot-pattern storytelling, Ghoomar and Bhagoria festival songs, and bamboo mandri flutes.',
        language: 'Bhili comprises a rich dialect continuum (including Wagdi, Bareli, and Rathwi) sustained across oral epics and regional literature.',
      },
      timeline: [
        { date: '1818–1858', event: 'Bhil uprisings across Khandesh and Mewar oppose British timber monopolies and forced toll taxes under leaders like Tantya Bhil.' },
        { date: '1913', event: 'Mangarh Massacre: Over 1,500 Bhil followers of social reformer Govind Guru are killed by British-princely forces on Mangarh Hill.' },
        { date: '1980s–Present', event: 'Bhuri Bai, Lado Bai, and Subhash Amaliyar bring Bhil visual art onto national and international museum stages.' },
      ],
      resistance:
        'From Tantya Bhil’s guerrilla resistance in Nimar (1878–1889) to Govind Guru’s Bhagat temperance and anti-bonded-labor movement culminating at Mangarh Hill in November 1913, Bhil communities fought colonial taxation, forest bans, and feudal coercion.',
      contributions:
        'Bhil contemporary painters transformed ritual wall traditions into a globally recognized school of Indian modern art, while Tantya Bhil and Mangarh Hill hold prominent places in India’s anti-colonial history.',
      today:
        'Bhil communities advance Fifth Schedule Panchayat (PESA) self-governance, tribal education initiatives, organic millet cooperatives, and cultural tourism around Bhagoria festivals.',
      sources: [
        'L.S. Bhalla & V.S. Vyas, The Bhils of Rajasthan & Central India.',
        'Jyotindra Jain, Painted Myths of Creation: Art and Ritual of an Indian Tribe (1984).',
        'Rajasthan & Madhya Pradesh State Archives on the 1913 Mangarh Resistance.',
      ],
    },
  },
  {
    id: 'santhal',
    verified: true,
    name: 'Santhal (Hor)',
    selfName: 'Hor Hopon ("Children of Humanity")',
    continent: 'Asia',
    arctic: false,
    country: 'India, Bangladesh, Nepal',
    locationLabel: 'Santhal Pargana, Jharkhand, Odisha & Bengal',
    lat: 24.3,
    lng: 87.2,
    languages: ['Santali (Austroasiatic, Ol Chiki script)', 'Bengali', 'Hindi'],
    themes: ['RESISTANCE AND SOVEREIGNTY', 'LANGUAGE AND KNOWLEDGE', 'CULTURE AND IDENTITY'],
    shortIntro:
      'Austroasiatic Adivasi nation who launched the 1855 Santhal Hul rebellion led by Sidhu and Kanhu Murmu and created the Ol Chiki alphabet (Raghunath Murmu).',
    heroImage: communityHero('santhal', 'Santhal (Hor)', 'India, Bangladesh, Nepal'),
    artefact: {
      title: 'Ol Chiki Alphabet & Sohrai Wall Paintings',
      category: 'Indigenous Script & Harvest Mural Craft',
      communityOrigin: 'Santhal (Hor), Odisha & Jharkhand',
      description:
        'Devised by Pandit Raghunath Murmu in 1925 specifically to capture Santali glottalized consonants and vowels, the 30-letter Ol Chiki alphabet unified Santali publishing across state lines. Alongside it, Santhal women paint geometric ochre-and-kaolin Sohrai murals across mud walls after the autumn harvest.',
    },
    sections: {
      introBackground:
        'Calling themselves Hor ("People"), the Santhal are India’s third-largest Scheduled Tribe and one of the largest Austroasiatic-speaking nations in South Asia. Settling densely across the Rajmahal hills (Damin-i-koh) and surrounding Chota Nagpur plains, Santhal villages follow Manjhi-Pargana self-governance centered around sacred Jaher Than sal groves.',
      lifeCulture: {
        knowledge: 'Manjhi village council consensus law, monsoon paddy seed selection, sal-forest medicinal botany, and lunar Sohrai agricultural festivals.',
        food: 'Boiled and fermented rice, handia rice beverage, seasonal leafy saag, mahua blossoms, and forest mushrooms.',
        architecture: 'Cleanly plastered mud houses painted with layered black, red ochre, and white earth pigments framed around sunlit courtyards.',
        arts: 'Sohrai harvest murals, Chadar Badar wooden string puppetry, Banam bowed fiddles, and Lagre and Don festival dances.',
        language: 'Santali became one of the first Adivasi languages added to India’s Eighth Schedule (2003), with Ol Chiki recognized in digital Unicode and university curricula.',
      },
      timeline: [
        { date: '1855–1856', event: 'Santhal Hul: Over 30,000 Santhals led by Sidhu, Kanhu, Chand, and Bhairav Murmu (alongside Phulo and Jhano) rise against colonial landlords.' },
        { date: '1855', event: 'Creation of the separate Santhal Parganas district and protective tenancy laws barring land sale to outsiders.' },
        { date: '1925', event: 'Pandit Raghunath Murmu invents the Ol Chiki alphabet, catalyzing modern Santali print and drama.' },
        { date: '2003', event: 'Santali included in the Eighth Schedule of the Constitution of India.' },
      ],
      resistance:
        'Two years before India’s 1857 rebellion, the 1855 Santhal Hul challenged British revenue courts, railway coercion, and predatory moneylenders across eastern India. Though suppressed militarily, the Hul forced passage of the Santhal Parganas Tenancy Act, safeguarding community land.',
      contributions:
        'Santhal Hul stands as a landmark anti-colonial peasant-Indigenous uprising, while Ol Chiki represents one of modern Asia’s most successful Indigenous-authored writing systems.',
      today:
        'Santhal scholars, writers, teachers, and civic leaders publish newspapers, digital media, and Wikipedia in Ol Chiki while defending community forests and tenancy rights across India, Bangladesh, and Nepal.',
      sources: [
        'Ranajit Guha, Elementary Aspects of Peasant Insurgency in Colonial India (1983).',
        'P.O. Bodding, Traditions and Institutions of the Santals (1942).',
        'Constitution (Ninety-Second Amendment) Act, 2003 (India).',
      ],
    },
  },
  {
    id: 'garo',
    verified: true,
    name: 'Garo (A·chik)',
    selfName: 'A·chik Mande ("Hill People")',
    continent: 'Asia',
    arctic: false,
    country: 'India (Meghalaya) & Bangladesh',
    locationLabel: 'Garo Hills, Meghalaya Plateau',
    lat: 25.5,
    lng: 90.2,
    languages: ['Garo / A·chik Ku·sik (Tibeto-Burman)'],
    themes: ['CULTURE AND IDENTITY', 'ENVIRONMENT AND TRADITIONAL KNOWLEDGE', 'LAND AND TERRITORY'],
    shortIntro:
      'Matrilineal Tibeto-Burman society of the Garo Hills known for Nokpante community halls, Wangala harvest drums, and village biodiversity reserves.',
    heroImage: communityHero('garo', 'Garo (A·chik)', 'India (Meghalaya) & Bangladesh'),
    artefact: {
      title: 'Wangala Hundred Drums & Nokpante Longhouse',
      category: 'Matrilineal Architecture & Harvest Music',
      communityOrigin: 'A·chik Mande, West & South Garo Hills',
      description:
        'Each autumn after millet harvest, A·chik villages gather for the Wangala Hundred Drums festival playing long cylindrical dama drums and buffalo-horn adil trumpets to honor Saljong, giver of sunlight and crops. Historically, village youths trained in craft, song, and governance inside towering Nokpante bamboo halls.',
    },
    sections: {
      introBackground:
        'Known among themselves as A·chik Mande ("people of the hills"), the Garo inhabit the heavily forested Garo Hills of western Meghalaya and neighboring districts of Bangladesh. Organized through matrilineal clans (chatchi and ma·chong), women inherit ancestral homesteads (nokna) while maternal uncles and clan councils steward communal A·king land.',
      lifeCulture: {
        knowledge: 'Community-conserved forest reserves (like the Nokrek biosphere habitat for wild citrus), rotational jhum polyculture, and multi-crop seed banks.',
        food: 'Upland millet and hill rice, dried fish (nakam), smoked pork with bamboo shoots, wild citrus varieties, and sesame greens.',
        architecture: 'Elevated split-bamboo houses (nok) built along steep ridges without iron nails, anchored by woven cane lashings.',
        arts: 'Wangala synchronized drum-and-gong (rang) ensembles, dakmanda handwoven wrapskirts, and bamboo mouth-organs.',
        language: 'Garo belongs to the Bodo-Garo branch of Tibeto-Burman and supports active publishing, gospel/folk literature, and radio.',
      },
      timeline: [
        { date: '1820s–1873', event: 'A·chik warriors under Pa Togan Nengminja Sangma resist British expeditionary forces entering the Garo Hills.' },
        { date: '1952', event: 'Garo Hills Autonomous District Council established under the Sixth Schedule of India’s Constitution, safeguarding A·king customary tenure.' },
        { date: '1972', event: 'Meghalaya attains full statehood, empowering Garo, Khasi, and Jaintia autonomous institutions.' },
      ],
      resistance:
        'Heroic 19th-century resistance led by Pa Togan Nengminja Sangma (1872) defended Garo Hills autonomy until British annexation; subsequent Garo leaders negotiated Sixth Schedule constitutional protections guaranteeing traditional Nokma stewardship over A·king lands.',
      contributions:
        'Garo matrilineal A·king land governance protected dense sacred groves and the wild genetic ancestor of citrus (Citrus indica) in the Nokrek range.',
      today:
        'Today, Garo communities combine Sixth Schedule autonomous council governance with sustainable ecotourism around Balpakram and Nokrek, community forest preservation, and modern A·chik media.',
      sources: [
        'Robbins Burling, Rengsanggri: Family and Kinship in a Garo Village (1963).',
        'Milton S. Sangma, History and Culture of the Garos (1981).',
        'Garo Hills Autonomous District Council (Sixth Schedule) Records.',
      ],
    },
  },
  {
    id: 'naga',
    verified: true,
    name: 'Naga Peoples',
    selfName: 'Ao, Angami, Sumi, Lotha, Tangkhul & allied tribes',
    continent: 'Asia',
    arctic: false,
    country: 'India (Nagaland, Manipur, Arunachal) & Myanmar',
    locationLabel: 'Patkai & Naga Hills Borderlands',
    lat: 26.1,
    lng: 94.5,
    languages: ['30+ Tibeto-Burman Naga languages', 'Nagamese'],
    themes: ['ART AND ARCHITECTURE', 'RESISTANCE AND SOVEREIGNTY', 'LAND AND TERRITORY'],
    shortIntro:
      'Confederation of Naga nations famed for terraced hillside rice engineering, carved morung community halls, and symbolic woven shawls.',
    heroImage: communityHero('naga', 'Naga Peoples', 'India (Nagaland, Manipur, Arunachal) & Myanmar'),
    artefact: {
      title: 'Carved Morung Log Drums & Identity Shawls',
      category: 'Communal Woodcarving & Textile Heraldry',
      communityOrigin: 'Naga Hills (Angami, Ao, Konyak, Tangkhul)',
      description:
        'Every traditional Naga village centered civic life around the morung (bachelor hall and council house), housing massive single-trunk hollowed log drums (sungkong) carved with hornbill and mithun motifs. Handwoven loin-loom shawls encode clan lineage, merit feasts, and village identity through crimson, black, and white cotton bands.',
    },
    sections: {
      introBackground:
        'Comprising over 30 distinct Tibeto-Burman-speaking tribes across the rugged Patkai mountains of northeastern India and northwestern Myanmar—including Angami, Ao, Sumi, Lotha, Chakhesang, Konyak, and Tangkhul—the Naga peoples developed fiercely independent village-states with diverse democratic and hereditary chieftaincy systems.',
      lifeCulture: {
        knowledge: 'Intricate wet-rice stone terraces carved into steep mountain slopes (notably by Angami and Chakhesang farmers) paired with alder-tree nitrogen-fixing agroforestry.',
        food: 'Glutinous highland rice, smoked pork, fermented bamboo shoots, akhuni fermented soybeans, Raja Mircha (ghost pepper), and wild mountain herbs.',
        architecture: 'Stone-walled hilltop villages entered through monolithic wooden gates (kharu), featuring soaring thatched morung gables.',
        arts: 'Backstrap loin-loom ceremonial shawls (Tsungkotepsu, Chakhesang warrior wraps), horn-and-bead regalia, bamboo basketry, and polyphonic seasonal field songs.',
        language: 'Over 30 distinct Naga languages span multiple Tibeto-Burman branches, linked regionally by Nagamese and active community orthographies.',
      },
      timeline: [
        { date: '1879–1880', event: 'Battle of Khonoma: Angami warriors defend the stone-fortified village of Khonoma against British colonial forces.' },
        { date: '1929', event: 'Naga Club submits landmark memorandum to the Simon Commission asserting Naga historical distinctness.' },
        { date: '1963', event: 'Nagaland becomes a state of India with Article 371A protecting Naga customary law, religious practices, and ownership of land and resources.' },
        { date: '1997–Present', event: 'Ceasefire frameworks and civic peace forums advance dialogue across border-divided Naga communities.' },
      ],
      resistance:
        'From the 1879 Battle of Khonoma to the 1929 Naga Club Memorandum and decades of political mobilization, Naga communities consistently asserted customary sovereignty, securing Article 371A constitutional safeguards over ancestral land and Village Councils.',
      contributions:
        'Chakhesang and Angami alder-assisted terraced agriculture and Khonoma’s transition to India’s first Green Village wildlife sanctuary offer acclaimed models of mountain conservation.',
      today:
        'Across Nagaland, Manipur, and Sagaing, Naga youth lead independent music, contemporary literature, Hornbill heritage exchanges, and village forest conservation.',
      sources: [
        'J.H. Hutton, The Angami Nagas (1921) & The Sema Nagas (1921).',
        'Constitution of India, Article 371A Special Provisions for Nagaland.',
        'Julian Jacobs, The Nagas: Hill Peoples of Northeast India (1990).',
      ],
    },
  },
  {
    id: 'toda',
    verified: true,
    name: 'Toda',
    selfName: 'Olas / Toda',
    continent: 'Asia',
    arctic: false,
    country: 'India (Nilgiri Hills, Tamil Nadu)',
    locationLabel: 'Upper Nilgiri Plateau, Western Ghats',
    lat: 11.4,
    lng: 76.7,
    languages: ['Toda (Southern Dravidian)', 'Tamil'],
    themes: ['ART AND ARCHITECTURE', 'ENVIRONMENT AND TRADITIONAL KNOWLEDGE', 'CULTURE AND IDENTITY'],
    shortIntro:
      'Pastoral community of the Nilgiri Biosphere Reserve known for vaulted barrel-roof temples, sacred buffalo dairies, and geometric poothkuli embroidery.',
    heroImage: communityHero('toda', 'Toda', 'India (Nilgiri Hills, Tamil Nadu)'),
    artefact: {
      title: 'Poothkuli Embroidered Shawl & Vaulted Dogles Dwellings',
      category: 'Sacred Textile & Barrel-Vault Architecture',
      communityOrigin: 'Toda, Nilgiri Plateau',
      description:
        'Toda women embroider thick unbleached cotton cloth with red and black wool threads using needle counting to mimic weaving—creating the sacred poothkuli shawl (awarded Geographical Indication status). Alongside it, arched split-bamboo and rattan temples (boa and tirieri) rise seamlessly from highland grasslands without mortar.',
    },
    sections: {
      introBackground:
        'Numbering around 2,000 people across small highland hamlets (munds) on the misty Nilgiri Plateau ("Blue Mountains") at 2,000 meters elevation, the Toda are a unique pastoral Dravidian community. For centuries, Toda sacred buffalo herders formed an interdependent ecological and trade network with neighboring Kota artisans, Badaga cultivators, and Kurumba forest dwellers.',
      lifeCulture: {
        knowledge: 'High-altitude shola-grassland grazing stewardship preserving rare Nilgiri wetland marshes and endemic grasses through controlled dry-season burning.',
        food: 'Strictly lacto-vegetarian traditional diet centered on buffalo butter, buttermilk, rice, millet, wild honey, and jungle fruits.',
        architecture: 'Distinctive half-barrel vaulted bamboo, rattan, and grass-thatched huts (ars) entered through low wooden portals to retain warmth.',
        arts: 'GI-tagged poothkuli red-and-black embroidery, poetic improvised song duels, and four-hole bamboo flutes (buguri).',
        language: 'Toda is an independent, phonologically intricate Southern Dravidian language preserving archaic consonant clusters and poetic paired-word verse.',
      },
      timeline: [
        { date: 'Pre-1820s', event: 'Toda munds and sacred buffalo dairies coexist within the four-community Nilgiri plateau exchange economy.' },
        { date: '1820s–1940s', event: 'British hill-station development (Ooty/Udhagamandalam) and monoculture tea/eucalyptus plantations convert Toda grasslands.' },
        { date: '1986 & 2013', event: 'Nilgiri Biosphere Reserve established; Toda poothkuli embroidery earns Geographical Indication protection.' },
      ],
      resistance:
        'When colonial plantations and invasive wattle/eucalyptus trees replaced native Nilgiri grasslands, Toda elders (notably through the Toda Nalavaazhvu Sangam) campaigned for patta grassland protection, wetland restoration, and control over sacred dairy sites.',
      contributions:
        'Toda shola-grassland stewardship safeguards headwaters of the Bhavani and Moyar rivers, while poothkuli embroidery stands as an iconic textile tradition of southern India.',
      today:
        'Today, Toda youth combine careers in medicine, engineering, and conservation with sacred temple renewals, wetland marsh restoration, and women-led embroidery cooperatives.',
      sources: [
        'M.B. Emeneau, Toda Songs (Oxford University Press, 1971).',
        'Anthony R. Walker, The Toda of South India: A New Look (1986).',
        'Geographical Indications Registry (India): Toda Embroidery (2013).',
      ],
    },
  },
  {
    id: 'hmong',
    verified: true,
    name: 'Hmong',
    selfName: 'Hmoob / Miao',
    continent: 'Asia',
    arctic: false,
    country: 'China, Vietnam, Laos, Thailand & Diaspora',
    locationLabel: 'Highland Mainland Southeast Asia & Global Diaspora',
    lat: 20.4,
    lng: 103.5,
    languages: ['Hmong (Hmong-Mien)', 'Pahawh Hmong', 'Romanized Popular Alphabet (RPA)'],
    themes: ['ART AND ARCHITECTURE', 'COLONISATION AND DISPLACEMENT', 'LANGUAGE AND KNOWLEDGE'],
    shortIntro:
      'Highland Southeast Asian community celebrated for paj ntaub (story-cloth embroidery), qeej bamboo mouth-organs, and resilient diaspora histories.',
    heroImage: communityHero('hmong', 'Hmong', 'China, Vietnam, Laos, Thailand & Diaspora'),
    artefact: {
      title: 'Paj Ntaub Story Cloths & Qeej Free-Reed Mouth Organ',
      category: 'Embroidered History & Tonal Instrument',
      communityOrigin: 'Hmong (Hmoob), Laos, Thailand & Diaspora',
      description:
        'Originally geometric reverse-appliqué patterns sewn onto indigo hemp tunics, paj ntaub evolved in refugee camps during the 1970s–80s into narrative tapestries chronicling mountain homelands, Mekong crossings, and displacement. Paired with the six-pipe bamboo qeej, which speaks tonal Hmong words through breath and finger stops, both preserve collective memory.',
    },
    sections: {
      introBackground:
        'Originating in southern China before centuries of southward migration into the mountain ridges of northern Vietnam, Laos, and Thailand, the Hmong (Hmoob) are an egalitarian, clan-organized highland people. Cultivating mountain rice, maize, and indigo hemp above 1,000 meters, Hmong communities built transnational kinship bonds resilient across borders.',
      lifeCulture: {
        knowledge: 'Mountain agroforestry, indigo dye chemistry, batik beeswax-resist hemp weaving, and tonal-speech translation through wind instruments.',
        food: 'Upland sticky and steamed rice, mustard greens, ginger-infused poultry broths, purple rice cakes during Hmong New Year (Noj Peb Caug), and roasted chilies.',
        architecture: 'Single-story split-timber and packed-earth homes centered around ancestral altars and dual hearth hearths.',
        arts: 'Paj ntaub needlework and cross-stitch, silver neck-rings (xauv), qeej acrobatic pipe dancing, and improvised kwv txhiaj sung poetry.',
        language: 'Hmong (with White and Green varieties) is written in Romanized Popular Alphabet (1953) as well as the Pahawh Hmong script revealed by Shong Lue Yang in 1959.',
      },
      timeline: [
        { date: '18th–19th c.', event: 'Migrations from Guizhou and Yunnan establish autonomous Hmong mountain villages across northern Vietnam, Laos, and Thailand.' },
        { date: '1959', event: 'Shong Lue Yang develops the indigenous Pahawh Hmong script in Laos to promote universal Hmong literacy.' },
        { date: '1975–1990s', event: 'Following the Secret War in Laos, hundreds of thousands flee across the Mekong to Thai camps and resettle in the US, France, and Australia.' },
      ],
      resistance:
        'Across history, Hmong communities resisted imperial taxation (notably the 1918–21 Pa Chay Vue revolt against French colonial corvée in Laos and Vietnam) and later rebuilt communities after devastating wartime displacement.',
      contributions:
        'Hmong paj ntaub tapestries serve as enduring visual archives of wartime refugee history, while diaspora farmers in California, Minnesota, and Wisconsin transformed regional specialty agriculture.',
      today:
        'Global Hmong communities thrive across Asia and diaspora cities like Saint Paul and Fresno, advancing Hmong studies, bilingual education, Pahawh digital fonts, and cultural festivals.',
      sources: [
        'Anne Fadiman, The Spirit Catches You and You Fall Down (1997).',
        'William A. Smalley, Chia Koua Vang & Gnia Yee Yang, Mother of Writing: Shong Lue Yang and Pahawh Hmong (1990).',
        'Mai Na M. Lee, Dreams of the Hmong Kingdom (2015).',
      ],
    },
  },
  {
    id: 'karen',
    verified: true,
    name: "Karen (Pga K'nyau)",
    selfName: "Pga K'nyau / Karen",
    continent: 'Asia',
    arctic: false,
    country: 'Myanmar & Thailand',
    locationLabel: 'Salween Basin & Dawna-Tenasserim Hills',
    lat: 17.2,
    lng: 97.6,
    languages: ['Sgaw Karen', 'Pwo Karen (Tibeto-Burman)'],
    themes: ['ENVIRONMENT AND TRADITIONAL KNOWLEDGE', 'RESISTANCE AND SOVEREIGNTY', 'CULTURE AND IDENTITY'],
    shortIntro:
      'Indigenous peoples of the Salween river basin and Dawna hills leading community-managed Salween Peace Park conservation.',
    heroImage: communityHero('karen', "Karen (Pga K'nyau)", 'Myanmar & Thailand'),
    artefact: {
      title: 'Salween Peace Park Charter & Karens’ Hta Oral Poetry',
      category: 'Community Peace Conservation & Verse',
      communityOrigin: "Pga K'nyau, Mutraw / Salween Basin",
      description:
        'Established in 2018 by 340+ Karen villages across 5,485 square kilometers of the Salween River basin, the Salween Peace Park protects endangered tigers, gibbons, and free-flowing rivers under indigenous customary governance (kaw). Traditional hta poetic couplets encode ancestral ecological ethics: "Drink from the stream, protect the spring."',
    },
    sections: {
      introBackground:
        'Known in Sgaw as Pga K’nyau ("Human Beings"), the Karen encompass diverse highland and delta communities spanning eastern and southern Myanmar and northern/western Thailand. Maintaining multi-year rotational farming (ku) and deeply sacred watershed taboos, Karen societies preserve intricate oral knowledge linking forest continuity to peace.',
      lifeCulture: {
        knowledge: 'Long-fallow ku rotational agriculture leaving seed trees standing, sacred umbilical tree groves (de hpaw), and community river fish sanctuaries.',
        food: 'Upland sticky and fragrant rice varieties, fermented fish paste (nya u), wild bamboo shoots, sesame, and forest-foraged greens.',
        architecture: 'Elevated teak and bamboo stilt houses with open woven-split-bamboo verandas welcoming guests and woven storage granaries.',
        arts: 'T’na five-stringed wooden harps, bronze frog drums (klo), woven tunic textiles striped by age and village, and hta improvised ballads.',
        language: 'Sgaw and Pwo Karen are Tibeto-Burman languages written in Lik Hto Lih (19th-century Burmese-derived orthographies) and indigenous Buddhist/animist scripts.',
      },
      timeline: [
        { date: '1830s', event: 'Lik Hto Lih Karen orthography spreads rapidly across highland and Irrawaddy delta communities.' },
        { date: '1949–Present', event: 'Karen communities struggle for federal autonomy and cultural survival amid Myanmar’s decades-long civil conflicts.' },
        { date: '2018 & 2020', event: 'Salween Peace Park wins the UNDP Equator Prize and Goldman Environmental Prize (co-founder Paul Sein Twa).' },
      ],
      resistance:
        'Faced with military offensives, forced displacement, and proposed mega-dams on the Salween River, Karen environmental defenders and village networks created the Salween Peace Park—an internationally lauded grassroots territory combining self-determination with biodiversity protection.',
      contributions:
        'Karen rotational ku systems preserve hundreds of distinct heirloom rice varieties, and the Salween Peace Park Charter offers a pioneering Indigenous blueprint for transboundary river conservation.',
      today:
        'Karen communities in Thailand, Myanmar’s borderlands, and refugee-resettlement diasporas coordinate community schools, native seed banks, environmental monitoring, and textile cooperatives.',
      sources: [
        'Paul Sein Twa & Salween Peace Park Charter (KESAN, 2018).',
        'Goldman Environmental Prize Citation: Paul Sein Twa, Myanmar (2020).',
        'Mikael Gravers (ed.), Exploring Ethnic Diversity in Burma (2007).',
      ],
    },
  },
  {
    id: 'dayak',
    verified: true,
    name: 'Dayak Peoples',
    selfName: 'Iban, Ngaju, Kayan, Kenyah & allied groups',
    continent: 'Asia',
    arctic: false,
    country: 'Indonesia (Kalimantan), Malaysia (Sarawak/Sabah), Brunei',
    locationLabel: 'Borneo Rainforests & River Basins',
    lat: 0.5,
    lng: 113.9,
    languages: ['Iban', 'Ngaju', 'Kayan', 'Kenyah (Austronesian)'],
    themes: ['ART AND ARCHITECTURE', 'ENVIRONMENT AND TRADITIONAL KNOWLEDGE', 'LAND AND TERRITORY'],
    shortIntro:
      'Diverse Indigenous peoples of Borneo living in monumental multi-family longhouses and defending tropical peatlands and rainforests.',
    heroImage: communityHero('dayak', 'Dayak Peoples', 'Borneo (Indonesia, Malaysia, Brunei)'),
    artefact: {
      title: 'Pua Kumbu Ikat Textiles & Rumah Betang Longhouses',
      category: 'Monumental Timber Architecture & Sacred Weaving',
      communityOrigin: 'Iban & Kenyah Dayak, Borneo',
      description:
        'Spanning up to 200 meters on ironwood stilts above tropical riverbanks, Dayak longhouses (rumah panjai / lamin) unite dozens of families beneath one shared roof and communal gallery (ruai). Inside, master weavers craft ceremonial pua kumbu warp-ikat blankets whose natural-dyed spiral motifs embody ancestral dreams and spiritual guardianship.',
    },
    sections: {
      introBackground:
        'An umbrella term encompassing over 200 riverine and highland subgroups across Borneo—such as Iban, Bidayuh, Kenyah, Kayan, Ngaju, and Penan—Dayak peoples navigated Borneo’s vast river networks for centuries. Before coastal states divided the island, Dayak societies developed Adat customary land law governing primary forests, fruit orchards (tembawang), and swidden fallows.',
      lifeCulture: {
        knowledge: 'Tembawang agroforest polycultures blending wild durians, illipe nuts, rattan, and medicinal trees; river-rapid canoe navigation and soil-rest rotation.',
        food: 'Aromatic hill rice (beras adan), smoked wild boar or river fish, fermented tempoyak durian paste, midin jungle ferns, and tuak rice wine for Gawai harvest feasts.',
        architecture: 'Ironwood (belian) elevated multi-family longhouses with carved dragon-hornbill murals and spacious social galleries.',
        arts: 'Sape boat-shaped lute music (popularized by Kenyah virtuosos), pua kumbu ikat weaving, intricate hornbill woodcarving, and traditional hand-tapped tattoos (pantang).',
        language: 'Dozens of Austronesian Dayak languages span Land Dayak, Ibanic, Barito, and Kayan-Murik subgroups.',
      },
      timeline: [
        { date: '1840s–1915', event: 'Rentap and allied Iban leaders resist Brooke Raj expansion in Sarawak ("Agi Idup Agi Ngelaban").' },
        { date: '1987–1990s', event: 'Penan and Kayan communities erect peaceful timber blockades in Baram and Limbang against industrial rainforest logging.' },
        { date: '2013', event: 'Indonesian Constitutional Court Decree MK 35 affirms Indigenous (Adat) forests are not state forest property.' },
      ],
      resistance:
        'From Rentap’s 19th-century fortress at Bukit Sadok to Penan logging blockades in Sarawak and AMAN/Dayak participatory mapping in Kalimantan, Borneo communities pioneered Indigenous cartography to win customary forest recognition under Adat law.',
      contributions:
        'Dayak tembawang agroforestry sustains Borneo’s highest levels of wild fruit biodiversity, while Kenyah sape lute music has become a globally acclaimed acoustic emblem of Southeast Asia.',
      today:
        'Across Kalimantan, Sarawak, and Sabah, Dayak lawyers, rangers, and elders secure official Hutan Adat (Customary Forest) titles, manage peatland fire patrols, and celebrate annual Gawai Dayak festivals.',
      sources: [
        'Derek Freeman, Report on the Iban (Athlone Press, 1970).',
        'Wade Davis & Thom Henley, Nomads of the Dawn: The Penan of the Borneo Rain Forest (1990).',
        'Constitutional Court of Indonesia Decision No. 35/PUU-X/2012 (Customary Forests).',
      ],
    },
  },
  {
    id: 'igorot',
    verified: true,
    name: 'Igorot (Cordillera Peoples)',
    selfName: 'Ifugao, Bontoc, Kankanaey, Ibaloi',
    continent: 'Asia',
    arctic: false,
    country: 'Philippines (Luzon Cordillera)',
    locationLabel: 'Gran Cordillera Central, Luzon',
    lat: 16.9,
    lng: 121.0,
    languages: ['Ifugao', 'Bontoc', 'Kankanaey', 'Ibaloi (Cordilleran)'],
    themes: ['ART AND ARCHITECTURE', 'RESISTANCE AND SOVEREIGNTY', 'ENVIRONMENT AND TRADITIONAL KNOWLEDGE'],
    shortIntro:
      'Mountain peoples of northern Luzon whose 2,000-year-old stone rice terraces and opposition to the Chico River Dam shaped Philippine Indigenous law.',
    heroImage: communityHero('igorot', 'Igorot (Cordillera Peoples)', 'Philippines (Luzon Cordillera)'),
    artefact: {
      title: 'Muyong Watershed Forest & Cordillera Stone Rice Terraces',
      category: 'Hydro-Ecological Engineering & UNESCO Heritage',
      communityOrigin: 'Ifugao & Bontoc, Northern Luzon',
      description:
        'Rising up steep 70-degree mountain slopes at 1,500 meters, the Ifugao and Bontoc payo stone-and-mud rice terraces are sustained from above by privately and clan-managed muyong forests that trap monsoon mist and feed gravity-flow bamboo and stone irrigation canals.',
    },
    sections: {
      introBackground:
        'Collectively referred to as Igorot ("People of the Mountains"), the Ifugao, Bontoc, Kankanaey, Kalinga, Ibaloi, and Isneg nations inhabit the steep Gran Cordillera Central of northern Luzon. Never conquered during three centuries of Spanish colonial rule, Cordillera societies preserved independent ili village councils, bilateral peace pacts (bodong), and extraordinary terrace hydrology.',
      lifeCulture: {
        knowledge: 'Muyong watershed forest management, integrated mudfish-and-snail terrace ecology, heirloom tinawon rice breeding, and soil-retaining stone dry-walling.',
        food: 'Red and violet heirloom tinawon mountain rice, etag cured mountain pork, sweet potato tubers, and fermented tapuy rice wine.',
        architecture: 'Steep-roofed elevated timber fale houses constructed without nails atop four rat-guarded hardwood posts.',
        arts: 'Ifugao Hudhud epic chants (UNESCO Intangible Heritage), gangsa flat bronze gongs, carved bulul rice guardians, and handwoven ikat loincloths and tapis skirts.',
        language: 'Cordilleran Austronesian languages maintain rich agricultural poetry and bodong legal terminology.',
      },
      timeline: [
        { date: 'Pre-1600s', event: 'Cordillera communities engineer extensive mountain stone terrace systems and sustain copper and gold trade with lowland Luzon.' },
        { date: '1570s–1898', event: 'Repeated Spanish military expeditions fail to subjugate interior Cordillera provinces.' },
        { date: '1974–1981', event: 'Kalinga and Bontoc elders led by Macli-ing Dulag halt the World Bank–backed Chico River Dam project.' },
        { date: '1997', event: 'Philippine Indigenous Peoples’ Rights Act (IPRA) enacts ancestral domain protections inspired directly by Cordillera struggles.' },
      ],
      resistance:
        'During the 1970s Marcos dictatorship, Kalinga elder Macli-ing Dulag united Bontoc and Kalinga villages through bodong peace pacts to oppose the Chico River Dam that would submerge ancestral rice terraces and graves. Despite his 1980 assassination, the dam was canceled and inspired the 1997 Indigenous Peoples’ Rights Act.',
      contributions:
        'The Ifugao Rice Terraces and Hudhud Chants are recognized by UNESCO as masterworks of sustainable human engineering and oral literature.',
      today:
        'Cordillera elders, youth cooperatives, and farmers restore quake- and typhoon-damaged terraces, defend free prior informed consent against mining, and revitalize heirloom rice exports.',
      sources: [
        'Harold C. Conklin, Ethnographic Atlas of Ifugao (Yale University Press, 1980).',
        'UNESCO World Heritage Centre: Rice Terraces of the Philippine Cordilleras.',
        'Cordillera Peoples Alliance & Republic Act No. 8371 (IPRA 1997).',
      ],
    },
  },
  {
    id: 'orang-asli',
    verified: true,
    name: 'Orang Asli',
    selfName: 'Semang, Senoi & Aboriginal Malay groups',
    continent: 'Asia',
    arctic: false,
    country: 'Peninsular Malaysia',
    locationLabel: 'Titiwangsa Range & Peninsular Rainforests',
    lat: 4.2,
    lng: 101.9,
    languages: ['Aslian (Austroasiatic: Semai, Temiar, Jahai)', 'Jakun / Temuan (Malayic)'],
    themes: ['LAND AND TERRITORY', 'ENVIRONMENT AND TRADITIONAL KNOWLEDGE', 'CULTURE AND IDENTITY'],
    shortIntro:
      'Oldest Indigenous inhabitants of Peninsular Malaysia preserving rainforest botany, bamboo blowpipe craft, and customary land defense.',
    heroImage: communityHero('orang-asli', 'Orang Asli', 'Peninsular Malaysia'),
    artefact: {
      title: 'Carved Bamboo Blowpipe (Sumpit) & Mah Meri Woodcarvings',
      category: 'Acoustic Craft & Forest Sculpture',
      communityOrigin: 'Temiar, Semai & Mah Meri, Peninsular Malaysia',
      description:
        'Crafted from straight internodes of rare Wray’s mountain bamboo (Bambusa wrayi), the Orang Asli sumpit blowpipe combines natural botanical resins with silent accuracy in dense canopy forests. Meanwhile, coastal Mah Meri artisans carve intricate nyireh wood ancestral masks recognized by UNESCO.',
    },
    sections: {
      introBackground:
        'Comprising 18 officially recognized ethnic subgroups grouped into Semang (Negrito), Senoi (such as Semai and Temiar), and Aboriginal Malay (such as Temuan and Jakun), the Orang Asli ("Original Peoples") have inhabited Peninsular Malaysia’s rainforests, rivers, and mangrove coasts for tens of thousands of years.',
      lifeCulture: {
        knowledge: 'Extensive rainforest ethnobotany (including ipoh dart-sap pharmacology and Tongkat Ali medicinal harvesting), dream-guided song healing, and gentle forest horticulture.',
        food: 'Wild hill tubers, river fish, bamboo-steamed rice and cassava, petai beans, durian, and forest ferns.',
        architecture: 'Elevated split-bamboo and bertam-palm thatched dwellings engineered for airflow above humid tropical forest floors.',
        arts: 'Temiar sewang nose-flute and bamboo-stamping trance dances, woven pandanus pandan mats, and Mah Meri sculptural spirit masks.',
        language: 'Aslian languages form a deep, ancient branch of Austroasiatic unrelated to Malay, alongside southern Aboriginal Malay varieties.',
      },
      timeline: [
        { date: '1954', event: 'Aboriginal Peoples Act enacted during the Malayan Emergency, creating state-administered reserves without full freehold land title.' },
        { date: '1997–2005', event: 'Adong bin Kuwau and Sagong Tasi landmark High Court & Federal Court rulings recognize common-law Orang Asli native title.' },
        { date: '2016–Present', event: 'Temiar and Jahai communities mount peaceful forest blockades in Kelantan and Perak to halt clear-cut logging.' },
      ],
      resistance:
        'Orang Asli communities won watershed Malaysian legal victories in Adong bin Kuwau (1997) and Sagong Tasi (2002), compelling courts to recognize pre-existing common-law customary rights over ancestral tanah adat lands.',
      contributions:
        'Senoi peaceful social conflict-resolution traditions and deep Aslian botanical knowledge have enriched global anthropology and tropical conservation research.',
      today:
        'Through the Network of Orang Asli Villages of Peninsular Malaysia (JKOASM), youth and elders map ancestral boundaries using GPS and advocate for freehold community land deeds.',
      sources: [
        'Colin Nicholas, The Orang Asli and the Contest for Resources (IWGIA, 2000).',
        'Kirk Endicott (ed.), Malaysia’s Original People: Past, Present and Future of the Orang Asli (2016).',
        'Federal Court of Malaysia: Kerajaan Negeri Selangor v. Sagong bin Tasi (2005).',
      ],
    },
  },
];
