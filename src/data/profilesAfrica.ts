import type { CommunityRecord } from '../types/atlas';
import { communityHero } from './communityHelper';

export const AFRICA_EXTENDED_PROFILES: CommunityRecord[] = [
  {
    id: 'amazigh',
    verified: true,
    name: 'Amazigh (Imazighen)',
    selfName: 'Imazighen ("Free People")',
    continent: 'Africa',
    arctic: false,
    country: 'Morocco, Algeria, Tunisia, Libya',
    locationLabel: 'Atlas Mountains, Rif, Kabylia & Sahara',
    lat: 31.5,
    lng: -5.5,
    languages: ['Tamazight (Afroasiatic)', 'Tashelhit', 'Kabyle', 'Tifinagh script'],
    themes: ['CULTURE AND IDENTITY', 'LANGUAGE AND KNOWLEDGE', 'ART AND ARCHITECTURE', 'CULTURAL REVIVAL AND CONTEMPORARY RIGHTS'],
    shortIntro:
      'Indigenous peoples of North Africa preserving the ancient Tifinagh alphabet, communal Atlas stone granaries (igoudar), and desert oasis foggara irrigation.',
    heroImage: communityHero('amazigh', 'Amazigh (Imazighen)', 'Morocco, Algeria, Tunisia, Libya'),
    artefact: {
      title: 'Tifinagh Script & Igoudar Communal Granaries',
      category: 'Epigraphy & Collective Mountain Architecture',
      communityOrigin: 'Imazighen, High & Anti-Atlas',
      description:
        'Descended from ancient Libyco-Berber rock inscriptions over 2,500 years old, Neo-Tifinagh encodes Tamazight across road signs, literature, and schools. In the Atlas Mountains, fortified hilltop stone granaries (igoudar) safeguarded grain, almond harvests, and family land deeds under collective village guardianship.',
    },
    sections: {
      introBackground:
        'The Imazighen ("free people") are the Indigenous inhabitants of Tamazgha—North Africa stretching from the Atlantic coast and Canary Islands to Siwa Oasis in Egypt. Predating Phoenician, Roman, and Arab arrivals by millennia, Amazigh societies developed confederated village assemblies (tajmaat), terraced mountain agriculture, and oasis hydrology adapted to Mediterranean peaks and Saharan basins.',
      lifeCulture: {
        knowledge: 'Foggara gravity-fed underground oasis canals, seasonal mountain transhumance (agdal grazing reserves), and astronomical agricultural calendars (yennayer).',
        food: 'Barley couscous, argan oil pressed by women’s cooperatives in Souss, mountain almonds, figs, olives, and mint tea.',
        architecture: 'Rammed-earth tighremt fortified dwellings, hilltop stone igoudar collective granaries, and subterranean Matmata courtyard homes.',
        arts: 'Geometric flat-woven kilim textiles, silver fibula brooches with enamelled coral, Ahwash and Ahidus choral dances, and ancient rock engravings.',
        language: 'Tamazight encompasses mutually intelligible Amazigh branches across North Africa; standardized Neo-Tifinagh (IRCAM) gained official constitutional status in Morocco (2011) and Algeria (2016).',
      },
      timeline: [
        { date: 'c. 3000–200 BCE', event: 'Libyco-Berber inscriptions carved across North Africa; Numidian and Mauretanian kingdoms flourish under leaders like Masinissa.' },
        { date: '1921–1926', event: 'Rif Republic founded under Abd el-Krim al-Khattabi in northern Morocco defeats Spanish colonial forces at Annual before Franco-Spanish intervention.' },
        { date: '1980', event: 'Tafsut Imazighen ("Berber Spring") in Kabylia sparks mass civic mobilization for Amazigh linguistic and cultural recognition.' },
        { date: '2011 & 2016', event: 'Morocco (2011) and Algeria (2016) elevate Tamazight to official national language status.' },
      ],
      resistance:
        'Amazigh resistance spans anti-colonial campaigns in the Rif, High Atlas (Battle of Bougafer, 1933), and Kabylia (1871 Mokrani Revolt) as well as decades of peaceful linguistic advocacy. Following the 1980 Berber Spring and 2001 Black Spring, civil society organizations secured constitutional recognition for Tamazight and cultural institutions.',
      contributions:
        'Amazigh agdal community-enforced grazing closures and foggara desert canals represent globally cited models of arid-land ecological governance, while argan forest agroforestry sustains vital endemic biodiversity.',
      today:
        'Millions of Imazighen maintain Tamazight in daily life across cities, rural valleys, and a large European diaspora, expanding Neo-Tifinagh publishing, music, cinema, and bilingual public schooling.',
      sources: [
        'Michael Brett & Elizabeth Fentress, The Berbers (Blackwell, 1996).',
        'Bruce Maddy-Weitzman, The Berber Identity Movement and the Challenge to North African States (2011).',
        'UNESCO Intangible Cultural Heritage: Practices and knowledge linked to the Argan tree (2014).',
      ],
    },
  },
  {
    id: 'tuareg',
    verified: true,
    name: 'Tuareg (Kel Tamasheq)',
    selfName: 'Kel Tamasheq',
    continent: 'Africa',
    arctic: false,
    country: 'Mali, Niger, Algeria, Libya, Burkina Faso',
    locationLabel: 'Central Sahara & Sahelian Borderlands',
    lat: 20.5,
    lng: 6.5,
    languages: ['Tamasheq (Berber / Afroasiatic)', 'Tifinagh (Shifinagh) script'],
    themes: ['ENVIRONMENT AND TRADITIONAL KNOWLEDGE', 'LAND AND TERRITORY', 'CULTURE AND IDENTITY'],
    shortIntro:
      'Saharan pastoralists and trans-Saharan navigators preserving Tifinagh writing, indigo tagelmust textiles, and arid-zone camel husbandry.',
    heroImage: communityHero('tuareg', 'Tuareg (Kel Tamasheq)', 'Mali, Niger, Algeria, Libya, Burkina Faso'),
    artefact: {
      title: 'Indigo Tagelmust & Tifinagh Inscriptions',
      category: 'Saharan Navigation Dress & Epigraphy',
      communityOrigin: 'Kel Tamasheq, Hoggar & Aïr Massifs',
      description:
        'The indigo-dyed cotton tagelmust wraps around the head and face to shield travelers from Saharan dust, glare, and spiritual vulnerability while transferring deep blue pigment onto the skin. Alongside it, Kel Tamasheq women and artisans transmit Tifinagh geometric letters on leatherwork, silver crosses of Agadez, and desert rock faces.',
    },
    sections: {
      introBackground:
        'Known among themselves as Kel Tamasheq ("Speakers of Tamasheq"), Tuareg confederations—including the Kel Ahaggar, Kel Ajjer, and Kel Aïr—have crossed the central Sahara and Sahel for centuries. Organized around matrilineal social inheritance in several confederations, they linked Mediterranean ports to West African trade centers like Timbuktu and Agadez.',
      lifeCulture: {
        knowledge: 'Celestial desert navigation by star alignments, wind-dune reading, deep well engineering, and multi-species camel-goat grazing ecology.',
        food: 'Millet porridge, sour camel milk, dates from oasis groves, dried cheese (tikomart), and slow-ember flatbread (taguella).',
        architecture: 'Portable wooden-framed leather tents (ehe) and red-dyed camel-skin awnings designed for rapid seasonal migration.',
        arts: 'Tende mortar-drum vocal gatherings, anzad single-string fiddle songs played by women, inlaid silver Crosses of Agadez, and engraved sword hilts.',
        language: 'Tamasheq preserves one of the oldest continuous traditions of everyday Tifinagh writing, learned traditionally through verse and stone-carved messages.',
      },
      timeline: [
        { date: '11th–16th c.', event: 'Kel Tamasheq confederations steward trans-Saharan salt, gold, and scholarly routes into Timbuktu and Takedda.' },
        { date: '1916–1917', event: 'Kaocen Revolt: Ag Mohammed Wau Teguidda Kaocen leads siege of Agadez against French colonial rule in the Aïr Mountains.' },
        { date: '1960s–1980s', event: 'Post-colonial borders divide Kel Tamasheq grazing corridors across five states amid severe 1973 and 1984 Sahelian droughts.' },
        { date: '1990s–Present', event: 'Peace accords and cultural festivals in Mali and Niger address autonomy, ecological restoration, and nomadic schooling.' },
      ],
      resistance:
        'Kel Tamasheq resisted French Saharan conquest into the 1910s, notably during the 1916–17 Kaocen Uprising in Niger and Firhoun ag El Insar’s campaigns in Mali. Subsequent decades saw recurring mobilizations over drought relief, political marginalization, and cross-border pastoral rights.',
      contributions:
        'Kel Tamasheq desert music (tishoumaren, popularized globally by bands like Tinariwen and Bombino) has reshaped contemporary African rock, while oasis agro-pastoral systems demonstrate resilient adaptation to hyper-arid climates.',
      today:
        'Tuareg communities balance semi-sedentary oasis towns, artisan silversmith cooperatives in Agadez, and mobile pastoralism amid climate stress and regional security challenges.',
      sources: [
        'Susan J. Rasmussen, Spirit Possession and Personhood among the Kel Ewey Tuareg (1995).',
        'Baz Lecocq, Disputed Desert: Decolonisation, Competing Nationalisms and Tuareg Rebellions in Mali (2010).',
        'UNESCO Intangible Cultural Heritage: Practices and knowledge linked to the Imzad of the Tuareg communities (2013).',
      ],
    },
  },
  {
    id: 'nama',
    verified: true,
    name: 'Nama',
    selfName: 'Nama / Khoekhoe',
    continent: 'Africa',
    arctic: false,
    country: 'Namibia, South Africa',
    locationLabel: 'Great Namaqualand & Richtersveld',
    lat: -26.5,
    lng: 17.8,
    languages: ['Khoekhoegowab (Khoe-Kwadi)', 'Afrikaans'],
    themes: ['COLONISATION AND DISPLACEMENT', 'RESISTANCE AND SOVEREIGNTY', 'LAND AND TERRITORY'],
    shortIntro:
      'Khoekhoe pastoralist nation of southern Namibia who mounted organized resistance under Hendrik Witbooi against German colonial expansion.',
    heroImage: communityHero('nama', 'Nama', 'Namibia, South Africa'),
    artefact: {
      title: 'Matjieshuis Dome & Hendrik Witbooi’s Diplomatic Journals',
      category: 'Pastoral Architecture & Anti-Colonial Archive',
      communityOrigin: 'Namaqua / Great Namaqualand',
      description:
        'Traditional Nama matjieshuise (mat-houses) use arched tamarisk frames covered in woven Cyperus reed mats that swell in rare desert rain to seal out water and breathe in summer heat. Alongside them, Captain Hendrik Witbooi’s preserved Cape Dutch letterbooks (1884–1905, UNESCO Memory of the World) document early African anti-colonial diplomacy.',
    },
    sections: {
      introBackground:
        'The Nama are the largest surviving Khoekhoe pastoralist nation of southern Africa, inhabiting arid plateaus across southern Namibia (Great Namaqualand) and South Africa’s Richtersveld. Organized into autonomous clans led by elected Captains and councils, Nama herders combined fat-tailed sheep and cattle pastoralism with seasonal wild plant harvesting.',
      lifeCulture: {
        knowledge: 'Arid-rangeland rotational grazing across Nama Karoo succulents, medicinal buchu and hoodia botany, and spring-tracking across ephemeral riverbeds.',
        food: 'Mutton, fermented milk, wild narra melon seeds, desert truffles (nabba), and roasted acacia gums.',
        architecture: 'Portable reed-mat dome dwellings (haru oms / matjieshuise) dismantled and loaded onto pack oxen during seasonal moves.',
        arts: 'Nama Stap dance choreography, reed-flute ensembles (ǂāb), polyphonic choir hymns, and patchwork kaross skin cloaks.',
        language: 'Khoekhoegowab (with four distinct click consonants and tonal distinctions) is taught in Namibian schools and recognized in national broadcasting.',
      },
      timeline: [
        { date: '1884–1894', event: 'Captain Hendrik Witbooi refuses German protection treaties and writes prophetic letters warning southern African leaders of colonial dispossession.' },
        { date: '1904–1908', event: 'Nama and Ovaherero Genocide: Following Nama uprisings under Witbooi, Morenga, and Cornelius Frederiks, German forces imprison survivors on Shark Island.' },
        { date: '1990', event: 'Namibian independence opens renewed communal land registration and genocide restitution advocacy.' },
        { date: '2007 & 2021', event: 'Richtersveld Cultural and Botanical Landscape earns UNESCO World Heritage listing; Germany formally acknowledges the 1904–08 atrocities as genocide.' },
      ],
      resistance:
        'From 1889 until his death in battle in 1905, Hendrik Witbooi mounted sustained guerrilla diplomacy and armed defense against German Imperial troops, joined by Jakob Morenga and Simon Kooper. Nearly half of the Nama population perished during the 1904–08 colonial war and Shark Island concentration camp.',
      contributions:
        'Hendrik Witbooi’s diplomatic archive stands as one of Africa’s premier primary anti-colonial texts, while the Richtersveld community co-management park models Indigenous-led conservation of succulent biodiversity.',
      today:
        'Nama traditional authorities across southern Namibia and Namaqualand lead ongoing advocacy with Ovaherero organizations for direct ancestral land restoration, reparations, and Khoekhoegowab media revitalization.',
      sources: [
        'Brigitte Lau (ed.), The Hendrik Witbooi Papers (National Archives of Namibia, 1995).',
        'Jeremy Silvester & Jan-Bart Gewald, Words Cannot Be Found: German Colonial Rule in Namibia (2003).',
        'UNESCO Memory of the World Register: Letter Journals of Hendrik Witbooi.',
      ],
    },
  },
  {
    id: 'himba',
    verified: true,
    name: 'Himba (Ovahimba)',
    selfName: 'Ovahimba',
    continent: 'Africa',
    arctic: false,
    country: 'Namibia (Kunene Region)',
    locationLabel: 'Kaokoland / Kunene River Basin',
    lat: -18.0,
    lng: 13.8,
    languages: ['Otjiherero (Bantu)'],
    themes: ['ENVIRONMENT AND TRADITIONAL KNOWLEDGE', 'CULTURE AND IDENTITY', 'LAND AND TERRITORY'],
    shortIntro:
      'Semi-nomadic cattle and goat pastoralists of arid northwestern Namibia renowned for otjize ochre skincare and resilient desert grazing practices.',
    heroImage: communityHero('himba', 'Himba (Ovahimba)', 'Namibia (Kunene Region)'),
    artefact: {
      title: 'Otjize Ochre Paste & Okuruwo Ancestral Fire',
      category: 'Desert Hygiene & Bilateral Kinship Tradition',
      communityOrigin: 'Ovahimba, Kaokoland',
      description:
        'Made from pulverized red hematite iron oxide, clarified butterfat, and aromatic myrrh resin (omumbiri), otjize protects skin and braided hair from UV radiation, desiccation, and biting insects in Kaokoland. At the heart of each homestead, the okuruwo sacred fire links living patrilineal and matrilineal clans to ancestors.',
    },
    sections: {
      introBackground:
        'Closely related historically to the Ovaherero, the Ovahimba inhabit the rugged, semi-arid Kaokoland mountains along the Kunene River in northwestern Namibia and southern Angola. Unlike many neighbors displaced southward during early 20th-century wars, Ovahimba clans rebuilt vast cattle and goat herds through double-descent kinship (both patrilineal oruzo and matrilineal eanda inheritance).',
      lifeCulture: {
        knowledge: 'Bilateral herd redistribution between maternal and paternal kin that insures families against localized droughts and cattle losses.',
        food: 'Soured milk (omaere), maize porridge (oruhere), slow-cooked goat and beef on ceremonial occasions, and wild desert berries.',
        architecture: 'Circular mopane-wood and cattle-dung plastered homesteads (onganda) enclosing central livestock kraals and the ancestral okuruwo hearth.',
        arts: 'Intricate clay-and-ochre sculptural hairstyles marking age and social milestones, iron-bead anklets, and carved wooden milk pails.',
        language: 'Otjiherero is spoken across Kunene alongside bilingual schooling via mobile solar-powered outreach classrooms.',
      },
      timeline: [
        { date: '1900s–1920s', event: 'Following rinderpest and colonial border upheavals, Kaokoland families rebuild pastoral autonomy in the Kunene valleys.' },
        { date: '1990s', event: 'Ovahimba traditional leaders campaign against the proposed Epupa hydroelectric dam that would flood ancestral graves and dry-season pastures.' },
        { date: '1998–Present', event: 'Kunene community conservancies integrate wildlife stewardship with pastoral grazing rights across northwestern Namibia.' },
      ],
      resistance:
        'Throughout the 1990s and 2000s, Ovahimba chiefs including Hikuminue Kapika mobilized international legal solidarity and community assemblies against hydroelectric mega-dam proposals on the Kunene River that threatened winter grazing lands and sacred ancestral cemeteries.',
      contributions:
        'Ovahimba dual-descent cattle insurance and mobile pastoralism illustrate sophisticated dryland adaptation in one of southern Africa’s driest inhabited landscapes.',
      today:
        'Today, Ovahimba communities balance pastoralism with community-run wildlife conservancies, mobile education initiatives (Ondao Mobile School), and careful negotiation of cultural tourism.',
      sources: [
        'Margaret Jacobsohn, Himba: Nomads of Namibia (Struik, 1998).',
        'Michael Bollig, Risk Management in a Hazardous Environment: A Comparative Study of Two Pastoral Societies (2006).',
        'Namibian Association of CBNRM Support Organisations (NACSO) Conservancy Reports.',
      ],
    },
  },
  {
    id: 'hadza',
    verified: true,
    name: 'Hadza (Hadzabe)',
    selfName: 'Hadzabe',
    continent: 'Africa',
    arctic: false,
    country: 'Tanzania (Lake Eyasi)',
    locationLabel: 'Yaeda Valley & Lake Eyasi Basin',
    lat: -3.6,
    lng: 35.2,
    languages: ['Hadza (Language Isolate)'],
    themes: ['ENVIRONMENT AND TRADITIONAL KNOWLEDGE', 'LANGUAGE AND KNOWLEDGE', 'LAND AND TERRITORY'],
    shortIntro:
      'One of East Africa’s remaining small-scale foraging societies around Lake Eyasi, speaking a distinct language isolate and collaborating with wild honeyguide birds.',
    heroImage: communityHero('hadza', 'Hadza (Hadzabe)', 'Tanzania (Lake Eyasi)'),
    artefact: {
      title: 'Honeyguide Partnership & Carbon-Credit Rangeland Deeds',
      category: 'Interspecies Foraging & Land Title',
      communityOrigin: 'Hadzabe, Yaeda Chini',
      description:
        'Hadzabe honey gatherers communicate using specific rhythmic whistles with wild greater honeyguides (Indicator indicator), which lead them to high baobab beehives in exchange for discarded beeswax. In 2011, Hadzabe villages in the Yaeda Valley secured landmark Certificates of Customary Right of Occupancy (CCROs) protecting communal savanna.',
    },
    sections: {
      introBackground:
        'Living around the salt-lake basin of Lake Eyasi in northern Tanzania, the Hadzabe (roughly 1,200–1,300 people) maintain one of the oldest continuous hunting-and-gathering ways of life in East Africa. Genetic and linguistic studies indicate their ancestors inhabited the East African Rift for tens of thousands of years, speaking Hadzane—a rare click language unrelated to Bantu, Nilotic, or Cushitic neighbors.',
      lifeCulture: {
        knowledge: 'Intimate taxonomy of seasonal wild tubers, baobab ecology, non-toxic arrow craft, and documented mutualistic communication with wild honeyguide birds.',
        food: 'Wild baobab fruit pulp, Grewia berries, starchy ekwa and makalita tubers, wild honey, and responsibly shared game.',
        architecture: 'Light, circular domed grass-and-acacia branch shelters (etsa) built in under an hour to shift cleanly with seasonal waterholes.',
        arts: 'Epeme sacred night dances, egalitarian sharing songs, carved wooden pipes, and beaded leather ornaments.',
        language: 'Hadzane is a linguistic isolate featuring three click series and rich botanical vocabulary; oral storytelling transmits ecological law across generations.',
      },
      timeline: [
        { date: '1960s–1990s', event: 'Multiple external settlement schemes attempt to sedentarize Hadzabe camps; most families return to Yaeda bushland to maintain health and autonomy.' },
        { date: '2011', event: 'Hadzabe communities obtain collective Certificates of Customary Right of Occupancy (CCROs) over 20,000+ hectares in Yaeda Valley.' },
        { date: '2016', event: 'Scientific field studies document two-way vocal communication between Hadzabe foragers and wild honeyguide birds.' },
      ],
      resistance:
        'Facing encroachment from commercial farms and neighboring herders during the 20th century, Hadzabe elders partnered with Tanzanian land-rights advocates to secure formal legal title over core Yaeda Valley territories and defend wildlife corridors.',
      contributions:
        'Hadzabe society offers crucial insight into human egalitarianism, cooperative child-rearing, and sustainable savanna foraging, while their Yaeda carbon-finance model channels conservation funds directly to village assemblies.',
      today:
        'Through community scouts and women’s councils, the Hadzabe manage protected Yaeda Chini woodlands, share carbon-revenue dividends equitably, and advocate for recognition of non-agricultural land tenure.',
      sources: [
        'Frank Marlowe, The Hadza: Hunter-Gatherers of Tanzania (University of California Press, 2010).',
        'Claire N. Spottiswoode et al., Reciprocal signaling in honeyguide-human mutualism, Science (2016).',
        'Ujamaa Community Resource Team (UCRT) Yaeda Valley Land Rights Archives.',
      ],
    },
  },
  {
    id: 'ogiek',
    verified: true,
    name: 'Ogiek',
    selfName: 'Ogiek',
    continent: 'Africa',
    arctic: false,
    country: 'Kenya (Mau Forest & Mt. Elgon)',
    locationLabel: 'Mau Forest Complex, Kenyan Rift',
    lat: -0.4,
    lng: 35.6,
    languages: ['Ogiek (Southern Nilotic / Kalenjin)', 'Swahili'],
    themes: ['LAND AND TERRITORY', 'ENVIRONMENT AND TRADITIONAL KNOWLEDGE', 'RESISTANCE AND SOVEREIGNTY'],
    shortIntro:
      'Highland forest honey-gatherers who won landmark 2017 and 2022 rulings at the African Court on Human and Peoples’ Rights affirming ancestral Mau Forest rights.',
    heroImage: communityHero('ogiek', 'Ogiek', 'Kenya (Mau Forest & Mt. Elgon)'),
    artefact: {
      title: 'Hollowed-Log Forest Beehives & 2017 African Court Judgment',
      category: 'Montane Apiculture & Continental Legal Precedent',
      communityOrigin: 'Ogiek, Mau Forest Complex',
      description:
        'Ogiek families carve cylindrical cedar-and-bamboo beehives placed high in highland forest canopies, preserving flowering trees like Dombeya torrida as family bee-forage clans (konoito). Their decades-long legal petition culminated in the landmark 2017 African Court judgment affirming Indigenous forest ownership across Africa.',
    },
    sections: {
      introBackground:
        'The Ogiek ("caretakers of all plants and wild animals") are an Indigenous hunter-gatherer and apicultural people inhabiting Kenya’s highland Mau Forest and Mount Elgon slopes for centuries. Organized into patrilineal forest-lineages (ipinda), Ogiek clans divided montane ridge-lines to prevent over-harvesting and conserve Kenya’s largest closed-canopy water tower.',
      lifeCulture: {
        knowledge: 'Mountain apiculture tied to alternating flowering cycles of highland cedar, bamboo, and vernonia shrubs across altitude zones.',
        food: 'Wild highland forest honey (fundamental to ceremony, medicine, and trade), fermented honey mead, wild vegetables, and small-plot millet.',
        architecture: 'Circular cedar-bark and bamboo frame homes tucked discreetly beneath forest clearings without felling climax canopy trees.',
        arts: 'Ornamental beadwork, carved wooden honey-barrels (moinget), and ceremonial storytelling recounting clan ridge-boundaries.',
        language: 'Ogiek belongs to the Southern Nilotic Kalenjin cluster and preserves specialized botanical and topographic lexicon tied to montane ecosystems.',
      },
      timeline: [
        { date: '1930s–1950s', event: 'British colonial forestry ordinances declare the Mau Forest Crown land and repeatedly attempt to evict Ogiek families.' },
        { date: '1997–2009', event: 'Post-colonial evictions and illegal logging allocations trigger organized Ogiek court petitions inside Kenya and at the African Commission.' },
        { date: '2017', event: 'African Court on Human and Peoples’ Rights rules in favor of the Ogiek, finding Kenya violated collective land, religious, and cultural rights.' },
        { date: '2022', event: 'African Court issues historic reparations ruling ordering title restitution, compensation, and community recognition.' },
      ],
      resistance:
        'Represented by community elders and the Ogiek Peoples’ Development Program (OPDP), the Ogiek pursued domestic and continental litigation for nearly two decades after repeated evictions, winning two historic rulings at the African Court in Arusha.',
      contributions:
        'The 2017 and 2022 Ogiek judgments established Africa’s strongest continental legal precedent affirming that Indigenous stewardship is compatible with—and essential to—state forest conservation.',
      today:
        'Ogiek councils monitor Mau Forest restoration, press the Kenyan government for full implementation of the 2022 reparations decree, and partner with conservation scientists on indigenous tree nurseries.',
      sources: [
        'African Court on Human and Peoples’ Rights, African Commission v. Republic of Kenya (Ogiek Case, 2017 & Reparations 2022).',
        'Roderic H. Blackburn, The Okiek and Their History, Azania (1974).',
        'Ogiek Peoples’ Development Program (OPDP) Bio-Cultural Community Protocol.',
      ],
    },
  },
  {
    id: 'baka',
    verified: true,
    name: 'Baka',
    selfName: 'Baka',
    continent: 'Africa',
    arctic: false,
    country: 'Cameroon, Republic of Congo, Gabon',
    locationLabel: 'Western Congo Basin Rainforest',
    lat: 2.7,
    lng: 14.2,
    languages: ['Baka (Ubangian)'],
    themes: ['ENVIRONMENT AND TRADITIONAL KNOWLEDGE', 'CULTURE AND IDENTITY', 'ART AND ARCHITECTURE'],
    shortIntro:
      'Central African rainforest community celebrated for polyphonic yodeled singing, forest plant medicine, and sustainable wild yam harvesting.',
    heroImage: communityHero('baka', 'Baka', 'Cameroon, Republic of Congo, Gabon'),
    artefact: {
      title: 'Ngombi Harp-Zither & Yelli Polyphonic Song',
      category: 'Rainforest Polyphony & Acoustic Ecology',
      communityOrigin: 'Baka, Southeastern Cameroon',
      description:
        'Baka music blends interlocking yodeled vocal lines (yelli) led by women before forest expeditions with percussion and the eight-stringed raffia ngombi harp. Ethnomusicologists note that Baka vocal polyphony mirrors the layered canopy rhythms and cooperative structure of forest camps.',
    },
    sections: {
      introBackground:
        'Inhabiting the moist evergreen forests of southeastern Cameroon, northern Republic of Congo, and northern Gabon, the Baka are an Indigenous forest-specialist people speaking an Ubangian language. Historically mobile across deep rainforest trails (molongo), Baka bands maintain spiritual and material kinship with forest spirits such as Jengi, guardian of the deep woods.',
      lifeCulture: {
        knowledge: 'Comprehensive pharmacology of hundreds of medicinal forest lianas, barks, and resins, alongside careful replanting of wild yam crowns (para-cultivation).',
        food: 'Over ten varieties of wild yams, Irvingia bush mango kernels, forest honey, smoked fish caught via damming seasonal streams, and cassava.',
        architecture: 'Dome-shaped mongulu leaf shelters woven rapidly by women from overlapping Phrynium and Marantaceae broadleaves.',
        arts: 'Contrapuntal yelli vocal polyphony, water-drumming (liquindi) in forest rivers, Jengi spirit mask dances, and ngombi harp accompaniment.',
        language: 'Baka is an Ubangian language distinct from neighboring Bantu languages, rich in terms for bird calls, plant parts, and forest canopy strata.',
      },
      timeline: [
        { date: '1950s–1970s', event: 'Colonial and post-independence road building settles many Baka camps near roadside Bantu villages while preserving seasonal forest treks.' },
        { date: '1990s–2000s', event: 'Creation of protected national parks (Lobéké, Boumba Bek, Nki) restricts customary hunting access without prior consent.' },
        { date: '2019–Present', event: 'Baka community-mapping initiatives document sacred trails and push for Free, Prior and Informed Consent (FPIC) in Congo Basin forestry.' },
      ],
      resistance:
        'Following displacement from protected national parks and commercial logging concessions, Baka associations such as Gbabandi have partnered with legal allies to map ancestral trails, negotiate forest-access agreements, and assert equal citizenship.',
      contributions:
        'Baka polyphonic singing has inspired global composers and acoustic researchers, while Baka "para-cultivation" (leaving yam stems intact to regenerate) demonstrates forest enrichment rather than clearing.',
      today:
        'Baka communities navigate severe economic marginalization along logging roads while leading community radio broadcasts, participatory forest mapping, and legal advocacy for park co-management.',
      sources: [
        'Susanne Fürniss & Daou V. Joiris, A Dynamic Culture: Ritual and Musical Creation in the Baka Context (2011).',
        'Jerome Lewis, Forest People’s Rights in the Congo Basin (Minority Rights Group).',
        'Gbabandi Platform & Forest Peoples Programme Community Mapping Reports.',
      ],
    },
  },
  {
    id: 'mbuti',
    verified: true,
    name: 'Mbuti',
    selfName: 'Bambuti (Sua, Efe, Asua)',
    continent: 'Africa',
    arctic: false,
    country: 'Democratic Republic of Congo (Ituri Forest)',
    locationLabel: 'Ituri Rainforest, Northeastern DRC',
    lat: 1.4,
    lng: 28.5,
    languages: ['Bila / KiLese / Mamvu (Bantu & Central Sudanic)', 'KiNgwana'],
    themes: ['ENVIRONMENT AND TRADITIONAL KNOWLEDGE', 'ART AND ARCHITECTURE', 'CULTURE AND IDENTITY'],
    shortIntro:
      'Indigenous forest dwellers of the Ituri Rainforest renowned for painted barkcloth textiles and intricate vocal polyphony.',
    heroImage: communityHero('mbuti', 'Mbuti', 'Democratic Republic of Congo (Ituri Forest)'),
    artefact: {
      title: 'Painted Mulberry Barkcloth (Pongo)',
      category: 'Visual Abstraction & Rainforest Textile',
      communityOrigin: 'Bambuti, Ituri Forest',
      description:
        'Men pound inner bark strips of wild Ficus trees with grooved ivory or wooden mallets until supple, while Mbuti women paint bold asymmetrical charcoal and gardenia-dye lines across the cloth. Rather than symmetry, the patterns visually echo dappled forest light, spiderwebs, and polyphonic musical counterpoint.',
    },
    sections: {
      introBackground:
        'The Bambuti (including Sua, Efe, and Asua subgroups) are Indigenous inhabitants of the dense Ituri Rainforest in northeastern Democratic Republic of Congo. Celebrated in classic ethnomusicology and art history, Mbuti communities regard the forest (ndura) not as hostile wilderness but as an attentive parent requiring acoustic harmony and respectful restraint.',
      lifeCulture: {
        knowledge: 'Cooperative net-hunting (kuya) and bow-hunting synchronized with wind, animal tracks, and seasonal fruiting cycles across forest camps.',
        food: 'Wild forest mushrooms, land snails, forest honey, wild yams, plantains exchanged with village neighbors, and forest antelope.',
        architecture: 'Semi-circular arched sapling huts thatched swiftly with broad mongongo leaves arranged in socially fluid camp rings.',
        arts: 'Molimo nocturnal trumpet-and-song rituals rejoicing in the forest, painted barkcloth loincloths, and complex hocketed vocal polyphony.',
        language: 'Mbuti groups adopt languages of adjacent Bantu and Central Sudanic partners (such as KiBila and Lese) while retaining distinct prosody and forest vocabulary.',
      },
      timeline: [
        { date: '1950s–1960s', event: 'Ethnographic recordings of Mbuti molimo polyphony and painted barkcloth reach international museum collections.' },
        { date: '1992', event: 'Okapi Wildlife Reserve established in the Ituri Forest; Mbuti bands navigate shifting conservation zoning and regional conflicts.' },
        { date: '2000s–Present', event: 'Mbuti women’s barkcloth cooperatives and DRC Indigenous rights coalitions advocate for legal recognition under the 2022 DRC Indigenous Peoples Law.' },
      ],
      resistance:
        'Amidst decades of resource extraction, armed conflict in eastern DRC, and exclusionary conservation enforcement, Mbuti spokespersons joined national networks to pass the 2022 Democratic Republic of Congo Law on the Promotion and Protection of the Rights of Indigenous Pygmy Peoples.',
      contributions:
        'Mbuti barkcloth paintings have earned acclaim in major contemporary art institutions worldwide for their abstract spatial rhythm, while Mbuti polyphony remains a touchstone in world musicology.',
      today:
        'Bambuti elders and youth balance forest livelihoods in the Ituri basin with advocacy to ensure DRC’s 2022 Indigenous protection law translates into healthcare, documentation, and forest security.',
      sources: [
        'Colin M. Turnbull, The Forest People (Simon & Schuster, 1961).',
        'Robert Farris Thompson, Pygmy Barkcloth Paintings (1995).',
        'DRC Law No. 22/030 on the Promotion and Protection of the Rights of Indigenous Pygmy Peoples (2022).',
      ],
    },
  },
  {
    id: 'batwa',
    verified: true,
    name: 'Batwa',
    selfName: 'Batwa / Abatwa',
    continent: 'Africa',
    arctic: false,
    country: 'Rwanda, Burundi, Uganda, DRC',
    locationLabel: 'Albertine Rift Montane Forests',
    lat: -1.5,
    lng: 29.5,
    languages: ['Kinyarwanda', 'Kirundi', 'Rukiga', 'Mashi'],
    themes: ['COLONISATION AND DISPLACEMENT', 'LAND AND TERRITORY', 'CULTURAL REVIVAL AND CONTEMPORARY RIGHTS'],
    shortIntro:
      'Great Lakes forest peoples historically displaced during national park enclosures in Bwindi and Virunga, actively advocating for land security and housing.',
    heroImage: communityHero('batwa', 'Batwa', 'Rwanda, Burundi, Uganda, DRC'),
    artefact: {
      title: 'Batwa Burnished Terracotta Pottery & Bwindi Cultural Trail',
      category: 'Ceramic Craft & Heritage Advocacy',
      communityOrigin: 'Batwa, Albertine Rift',
      description:
        'Across Rwanda, Burundi, and southwestern Uganda, Batwa women potters craft distinctive thin-walled water jars and cooking vessels prized across the Great Lakes region. Following forest evictions, the Batwa-led Bwindi Cultural Trail preserves traditional fire-making, honey-gathering lore, and music on community terms.',
    },
    sections: {
      introBackground:
        'The Batwa are the oldest documented inhabitants of the Great Lakes montane bamboo and cloud forests spanning Rwanda, Burundi, southwestern Uganda, and eastern DRC. For generations they combined forest foraging, bamboo craft, and specialized terracotta pottery traded with surrounding agricultural kingdoms.',
      lifeCulture: {
        knowledge: 'Mountain bamboo harvesting, wild honey collection in steep volcanic gorges, herbal pharmacopeia, and high-temperature clay firing techniques.',
        food: 'Historically forest game, wild yams, tubers, and forest honey; today small-plot beans, sweet potatoes, and highland grains.',
        architecture: 'Traditional woven bamboo-and-fern forest shelters, transitioning today to clay-brick and community cooperative housing.',
        arts: 'Acclaimed Batwa terracotta ceramic vessels, rhythmic drum-and-song performances, and oral historical laments.',
        language: 'Batwa communities speak regional Great Lakes Bantu languages (Kinyarwanda, Kirundi, Rukiga) with distinct forest idioms and proverbs.',
      },
      timeline: [
        { date: '1930s–1991', event: 'Colonial and post-colonial gazetting of Virunga, Kahuzi-Biega, and Bwindi Impenetrable parks gradually expels Batwa without compensation.' },
        { date: '1994', event: 'Rwandan Genocide inflicts catastrophic losses on Rwandan Batwa communities alongside national devastation.' },
        { date: '2001–Present', event: 'UOBDU (Uganda), CAURWA/COPORWA (Rwanda), and PIDP (DRC) pursue land trusts, education scholarships, and Constitutional Court challenges.' },
      ],
      resistance:
        'Through organizations like the United Organisation for Batwa Development in Uganda (UOBDU), Batwa elders challenged uncompensated evictions from Bwindi and Mgahinga in the Ugandan Constitutional Court and secured land purchases through community trusts.',
      contributions:
        'Batwa pottery traditions anchored rural Great Lakes domestic trade for centuries, and their advocacy forced international conservation NGOs to reform "fortress conservation" policies toward rights-based park partnerships.',
      today:
        'Across Uganda, Rwanda, Burundi, and DRC, Batwa organizations build land security, secondary school access, artisan pottery cooperatives, and benefit-sharing agreements from gorilla-park ecotourism.',
      sources: [
        'Jerome Lewis, The Batwa Pygmies of the Great Lakes Region (Minority Rights Group, 2000).',
        'United Organisation for Batwa Development in Uganda (UOBDU) Land & Rights Archive.',
        'African Commission Working Group on Indigenous Populations/Communities Country Reports.',
      ],
    },
  },
];
