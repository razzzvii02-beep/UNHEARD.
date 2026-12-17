import type { CommunityRecord } from '../types/atlas';
import { communityHero } from './communityHelper';

export const EURASIA_ARCTIC_EXTENDED_PROFILES: CommunityRecord[] = [
  {
    id: 'nenets',
    verified: true,
    name: 'Nenets',
    selfName: 'Neney Nenets',
    continent: 'Europe',
    arctic: true,
    country: 'Russia (Yamal & Nenets Autonomous Okrugs)',
    locationLabel: 'Yamal & Gydan Tundra Peninsulas',
    lat: 68.8,
    lng: 70.2,
    languages: ['Tundra Nenets (Samoyedic / Uralic)', 'Forest Nenets', 'Russian'],
    themes: ['ENVIRONMENT AND TRADITIONAL KNOWLEDGE', 'LAND AND TERRITORY', 'CULTURE AND IDENTITY'],
    shortIntro:
      'Arctic tundra reindeer herders of Siberia’s Yamal Peninsula migrating over 1,000 km annually across frozen river estuaries.',
    heroImage: communityHero('nenets', 'Nenets', 'Russia (Yamal & Nenets Autonomous Okrugs)'),
    artefact: {
      title: 'Conical Chum & Reindeer Sled Caravan (Argiš)',
      category: 'Arctic Pastoral Architecture & Mobility',
      communityOrigin: 'Neney Nenets, Yamal Peninsula',
      description:
        'Anchored by 30 to 40 larch poles draped in stitched reindeer-hide covers (nyuk), the Nenets chum resists hurricane Arctic blizzards at −50°C while packing smoothly onto wooden narty sleds for annual 1,000-kilometer seasonal caravans between southern taiga winter camps and Kara Sea summer pastures.',
    },
    sections: {
      introBackground:
        'Speaking Samoyedic languages related distantly to Finnish and Hungarian, the Nenets number over 49,000 people inhabiting the vast Arctic coastal tundra from the White Sea to the Yenisei Gulf. On the Yamal Peninsula ("Edge of the World"), thousands of Nenets families still sustain one of Earth’s largest nomadic reindeer-herding economies.',
      lifeCulture: {
        knowledge: 'Permafrost lake-ice crossing navigation, herd pasture rotation preserving slow-growing Cladonia lichen, and storm forecasting by wind and snow grain.',
        food: 'Venison, stroganina (thinly shaved frozen whitefish like muksun and chir), cloudberries, and nutrient-rich fresh blood in winter.',
        architecture: 'Double-layered reindeer-pelt conical chum dwellings ventilated centrally around a cast-iron stove.',
        arts: 'Geometric mosaic fur coats (malitsa and yagushka) inlaid with contrasting white and dark reindeer leg-skins, plus improvised personal yarabts songs.',
        language: 'Tundra Nenets maintains vivid transmission among nomadic families alongside Cyrillic literacy and community radio.',
      },
      timeline: [
        { date: '1930s–1940s', event: 'Soviet collectivization attempts trigger the 1934 and 1943 Mandalada tundra uprisings defending family herds.' },
        { date: '1990s–2000s', event: 'Massive Yamal natural gas pipelines cross ancient argiš migration corridors, prompting Nenets herder negotiations.' },
        { date: '2010s–Present', event: 'Climate-driven rain-on-snow icing events test Yamal herding resilience while herders expand private family herds.' },
      ],
      resistance:
        'During the 1934 and 1943 Mandalada resistance movements, Nenets herders protested forced herd seizures and boarding-school separations. Today, associations like Yasavey and Yamal-Potomkam advocate for corridor bridges over gas pipelines and environmental remediation.',
      contributions:
        'Nenets nomadic herding represents one of the planet’s highest-latitude continuous pastoral systems, offering vital knowledge on Arctic permafrost and rain-on-snow climate adaptation.',
      today:
        'Nomadic Nenets brigades manage hundreds of thousands of domestic reindeer on Yamal using solar panels and snowmobiles alongside wooden sleds, balancing boarding-school schooling with seasonal tundra camps.',
      sources: [
        'Andrei V. Golovnev & Gail Osherenko, Siberian Survival: The Nenets and Their Story (Cornell University Press, 1999).',
        'Bruce C. Forbes et al., High resilience in the Yamal-Nenets social-ecological system, PNAS (2009).',
        'IWGIA & RAIPON Northern Indigenous Peoples Reports.',
      ],
    },
  },
  {
    id: 'evenki',
    verified: true,
    name: 'Evenki',
    selfName: 'Evenkil',
    continent: 'Europe',
    arctic: true,
    country: 'Russia (Siberia) & China',
    locationLabel: 'Central Siberian Taiga & Hulunbuir',
    lat: 62.5,
    lng: 102.0,
    languages: ['Evenki (Tungusic)', 'Russian', 'Mandarin'],
    themes: ['ENVIRONMENT AND TRADITIONAL KNOWLEDGE', 'CULTURE AND IDENTITY', 'LAND AND TERRITORY'],
    shortIntro:
      'Taiga reindeer riders, hunters, and forest navigators across vast expanses of central and eastern Siberia.',
    heroImage: communityHero('evenki', 'Evenki', 'Russia (Siberia) & China'),
    artefact: {
      title: 'Taiga Reindeer Riding Saddle & Kumalan Rugs',
      category: 'Boreal Mobility & Applied Textile Art',
      communityOrigin: 'Evenkil, Podkamennaya Tunguska & Yakutia',
      description:
        'Unlike tundra herders who harness reindeer primarily to sleds, Evenki taiga families saddle and ride sturdy forest reindeer along narrow mountain trails and cedar bogs. Woven circular kumalan hearth rugs combine beaded suede and contrasting reindeer-fur sun medallions.',
    },
    sections: {
      introBackground:
        'Historically known as Tungus, the Evenki occupy one of the widest geographic distributions of any Indigenous people in Eurasia—from the Yenisei River to the Sea of Okhotsk and northern China (Inner Mongolia and Heilongjiang). Taiga clans formed small mobile hunting-and-herding bands attuned to boreal rivers and larch forests.',
      lifeCulture: {
        knowledge: 'Boreal tracking, saddle-reindeer husbandry in dense larch taiga, birchbark canoe building, and clan reciprocity rituals (nimat) sharing game across households.',
        food: 'Slow-cooked moose and wild reindeer, river grayling and taimen, pine nuts, bilberries, and birch-sap spring tonics.',
        architecture: 'Lightweight conical birchbark or canvas dyu shelters erected rapidly along seasonal hunting trails.',
        arts: 'Intricate glass-bead embroidery on mittens and boots, birchbark storage boxes embossed with spirals, and the Ikēnipkē spring renewal circle dance.',
        language: 'Evenki belongs to the Northern Tungusic family, preserving diverse dialects across Russia and China (where Oroqen and Ewenki autonomous banners exist).',
      },
      timeline: [
        { date: '17th c.', event: 'Evenki clans confront Tsarist fur-tribute (yasak) expansion across the Yenisei, Lena, and Amur basins.' },
        { date: '1924–1925', event: 'Tungus Rebellion in eastern Siberia demands local self-governance and protection of hunting lands.' },
        { date: '2000s–Present', event: 'Evenki associations in Siberia and Inner Mongolia contest pipeline, hydropower, and mining encroachments on sacred taiga grounds.' },
      ],
      resistance:
        'Evenki communities opposed Tsarist yasak coercion in the 17th century, led the 1924–25 Tungus autonomy uprising, and recently leveraged Russian Indigenous land-use statutes (TTP) to negotiate impact agreements with oil and timber projects.',
      contributions:
        'Evenki saddle-reindeer transport enabled cross-Siberian geographic expeditions and remains a model of low-impact boreal forestry life.',
      today:
        'Today, Evenki herders, educators, and artists sustain the Ikēnipkē New Year celebration, bilingual taiga schools, and cross-border cultural ties between Siberia and Inner Mongolia.',
      sources: [
        'Sergei M. Shirokogoroff, Social Organization of the Northern Tungus (1929).',
        'David G. Anderson, Identity and Ecology in Arctic Siberia: The Number One Reindeer Brigade (Oxford University Press, 2000).',
        'A.A. Sirina, Evenki and Eveny in the Modern World (2012).',
      ],
    },
  },
  {
    id: 'chukchi',
    verified: true,
    name: 'Chukchi',
    selfName: 'Lygoravetlyan ("Real People")',
    continent: 'Europe',
    arctic: true,
    country: 'Russia (Chukotka)',
    locationLabel: 'Chukotka Peninsula & Bering Strait',
    lat: 66.5,
    lng: 173.0,
    languages: ['Chukchi (Chukotko-Kamchatkan)', 'Russian'],
    themes: ['RESISTANCE AND SOVEREIGNTY', 'ENVIRONMENT AND TRADITIONAL KNOWLEDGE', 'CULTURE AND IDENTITY'],
    shortIntro:
      'Arctic coastal marine hunters and inland reindeer herders of far northeastern Siberia who fiercely resisted 18th-century Tsarist expansion.',
    heroImage: communityHero('chukchi', 'Chukchi', 'Russia (Chukotka)'),
    artefact: {
      title: 'Yaranga Double-Tent & Engraved Walrus Ivory',
      category: 'Arctic Dual-Economy Craft & Architecture',
      communityOrigin: 'Lygoravetlyan, Chukotka',
      description:
        'Built with a central walrus-hide or reindeer-skin outer dome enclosing a cozy inner sleeping box (polog) warmed solely by seal-oil lamps and body heat, the yaranga shelters families against Bering Sea gales. Uelen coastal artisans also carve microscopic narrative hunting scenes onto walrus tusks.',
    },
    sections: {
      introBackground:
        'Calling themselves Lygoravetlyan ("True/Real People"), the Chukchi inhabit the extreme northeastern corner of Eurasia facing Alaska across the Bering Strait. Historically divided into mutually exchanging inland tundra reindeer herders (Chauchu) and coastal marine mammal hunters (Anqallyt), they defended Chukotka’s independence longer than any other Siberian nation.',
      lifeCulture: {
        knowledge: 'Bering Strait sea-ice drift forecasting, umiak walrus-hide skin-boat construction, and cooperative tundra herd guardianship against wolves.',
        food: 'Boiled reindeer meat, fermented walrus meat (kopalhen), kelp greens, cloudberries, and Arctic char.',
        architecture: 'Spacious yaranga tents with warm inner fur sleeping rooms maintaining +20°C inside subzero coastal winds.',
        arts: 'World-renowned Uelen bone and walrus-ivory carving workshop, throat-singing and guttural vocal games, and whalebone-frame frame drums (yarar).',
        language: 'Chukchi is a polysynthetic Chukotko-Kamchatkan language notable for distinct women’s and men’s consonant pronunciations.',
      },
      timeline: [
        { date: '1730–1778', event: 'Chukchi forces defeat Tsarist Cossack expeditions under Pavlutsky (1747), forcing St. Petersburg to sign peaceful trade treaties (1778).' },
        { date: '1900–1901', event: 'Waldemar Bogoras documents Chukchi oral epics, shamanic songs, and coastal-tundra trade networks.' },
        { date: '1950s–Present', event: 'Chukchi writer Yuri Rytkheu brings Chukotka literature to global readers while Uelen carving flourishes.' },
      ],
      resistance:
        'During nearly 150 years of 17th–18th century conflict, Chukchi defenders defeated Major Dmitry Pavlutsky in 1747 and compelled the Russian Empire to abandon the Anadyr fortress and recognize autonomous Chukchi trade status in 1778—a rare victory in Siberian colonial history.',
      contributions:
        'Chukchi author Yuri Rytkheu (1930–2008) authored acclaimed novels translated into over 30 languages, and Uelen ivory carving stands among the Arctic’s premier visual traditions.',
      today:
        'Chukchi communities sustain coastal marine mammal hunting quotas alongside Alaskan kin ties, reindeer herding brigades, and language preservation in Anadyr and Uelen.',
      sources: [
        'Waldemar Bogoras, The Chukchee (Jesup North Pacific Expedition, 1904–1909).',
        'Yuri Rytkheu, A Dream in Polar Fog (1969; English trans. 2006).',
        'Bathsheba Demuth, Floating Coast: An Environmental History of the Bering Strait (2019).',
      ],
    },
  },
  {
    id: 'khanty-mansi',
    verified: true,
    name: 'Khanty & Mansi',
    selfName: 'Khanty / Mansi (Ob-Ugric)',
    continent: 'Europe',
    arctic: true,
    country: 'Russia (Western Siberia)',
    locationLabel: 'Ob & Irtysh River Basins, Yugra',
    lat: 61.2,
    lng: 71.5,
    languages: ['Khanty', 'Mansi (Ob-Ugric / Uralic)', 'Russian'],
    themes: ['ENVIRONMENT AND TRADITIONAL KNOWLEDGE', 'CULTURE AND IDENTITY', 'LAND AND TERRITORY'],
    shortIntro:
      'Ob-Ugric river fishers and taiga reindeer herders of the Ob River basin whose languages form a branch related to Hungarian.',
    heroImage: communityHero('khanty-mansi', 'Khanty & Mansi', 'Russia (Western Siberia)'),
    artefact: {
      title: 'Sankwyltap Boat-Shaped Harp & Bear-Feast Masks',
      category: 'Sacred Taiga Ritual & Uralic Music',
      communityOrigin: 'Khanty & Mansi, Yugra (Ob Basin)',
      description:
        'Played during multi-day Bear Ceremonies honoring the sacred forest kinsman, the five-stringed sankwyltap harp accompanies intricate birchbark masks, pantomimes, and mythic songs connecting Ob-Ugric clans to river and pine-bog ancestors.',
    },
    sections: {
      introBackground:
        'Together forming the Ob-Ugric branch of the Uralic family—the closest linguistic relatives to modern Hungarian—the Khanty and Mansi inhabit the vast wetland taiga and river meanders of Western Siberia (Yugra). Organized historically into dual exogamous moieties (Por and Mos) and riverine principalities like Kondinsky and Pelym, they developed rich fishing, cedar-nut harvesting, and reindeer economies.',
      lifeCulture: {
        knowledge: 'Seasonal floodplain weir fishing across the Ob tributaries, dugout cedar-canoe engineering (oblas), and sustainable cedar-nut and cranberry wetland stewardship.',
        food: 'Sturgeon, sterlet, pike, smoked whitefish, pine-nut oils, cloudberries, and wild duck.',
        architecture: 'Log winter cabins heated by traditional chuval open-clay chimneys and elevated sacred storehouses (labaz) holding clan heirlooms.',
        arts: 'Birchbark incised containers, beaded woollen robes, five-string sankwyltap harps, and multi-night Bear Feast dramatic songs.',
        language: 'Northern and Eastern Khanty and Mansi dialects preserve Uralic grammatical complexity and specialized river-ice vocabularies.',
      },
      timeline: [
        { date: '1580s–1610s', event: 'Mansi and Khanty principalities resist Kuchum and early Muscovite Cossack forts across the Irtysh and Ob rivers.' },
        { date: '1933–1934', event: 'Kazym Rebellion: Khanty and Forest Nenets elders oppose forced collectivization and desecration of sacred Num-To lakes.' },
        { date: '1960s–Present', event: 'Discovery of West Siberia’s giant oil fields transforms Yugra; Khanty/Mansi leaders establish protected "Territories of Traditional Nature Use" (rodovye ugodya).' },
      ],
      resistance:
        'Following the 1933–34 Kazym uprising against Soviet boarding schools and sacred-site closures, post-Soviet Khanty and Mansi leaders—including writer Yeremey Aypin—pioneered legal "ancestral land parcels" (rodovye ugodya) requiring oil companies to sign consent and compensation treaties.',
      contributions:
        'Ob-Ugric oral epics provide crucial clues to Uralic prehistory, while Khanty-Mansi ancestral territory legislation became an early model for Indigenous co-negotiation with extractive industries in Siberia.',
      today:
        'Families living on ancestral rodovye ugodya parcels maintain traditional fishing, berry harvesting, and reindeer grazing alongside cultural museums in Khanty-Mansiysk and seasonal Bear Festivals.',
      sources: [
        'Marjorie Mandelstam Balzer, The Tenacity of Ethnicity: A Siberian Saga in Global Perspective (1999).',
        'Andrew Wiget & Olga Balalaeva, Khanty, People of the Taiga: Surviving the 20th Century (University of Alaska Press, 2011).',
        'Yeremey Aypin, Khanty, or the Star of Dawn (1990).',
      ],
    },
  },
  {
    id: 'sakha',
    verified: true,
    name: 'Sakha (Yakut)',
    selfName: 'Sakha',
    continent: 'Europe',
    arctic: true,
    country: 'Russia (Sakha Republic / Yakutia)',
    locationLabel: 'Lena, Vilyuy & Yana River Basins',
    lat: 62.0,
    lng: 129.7,
    languages: ['Sakha / Yakut (Northeastern Turkic)', 'Russian'],
    themes: ['CULTURE AND IDENTITY', 'ART AND ARCHITECTURE', 'LANGUAGE AND KNOWLEDGE'],
    shortIntro:
      'Subarctic horse and cattle breeders of northeastern Siberia famous for the Olonkho heroic oral epic (UNESCO Intangible Heritage) and Yhyakh solstice festival.',
    heroImage: communityHero('sakha', 'Sakha (Yakut)', 'Russia (Sakha Republic / Yakutia)'),
    artefact: {
      title: 'Choroon Kumys Goblet & Olonkho Oral Epic',
      category: 'UNESCO Oral Heritage & Pastoral Woodcarving',
      communityOrigin: 'Sakha, Lena River Valley',
      description:
        'Turned from solid birchwood on three carved horse-hoof legs, the choroon chalice holds fermented mare’s milk (kumys) raised at the June Yhyakh sun festival. Alongside it, master olonkhosut bards recite 10,000-verse Olonkho epics unassisted by text, recognized by UNESCO as Intangible Cultural Heritage.',
    },
    sections: {
      introBackground:
        'Numbering nearly half a million people across the world’s coldest inhabited region—the Sakha Republic (Yakutia)—the Sakha are the northernmost Turkic-speaking nation on Earth. Migrating northward along the Lena River centuries ago, Sakha ancestors adapted steppe horse-and-cattle pastoralism to permafrost thermokarst meadows (alas) where winter temperatures drop below −55°C.',
      lifeCulture: {
        knowledge: 'Breeding cold-hardy Yakutian horses capable of pawing snow at −60°C, alas meadow hay harvesting, and permafrost natural ice-cellars (buluus).',
        food: 'Fermented mare’s milk (kymys), frozen raw horse liver and Arctic omul fish, salamata porridge with cream, and sweet whisked berry cream (kyorchekh).',
        architecture: 'Steep-walled octagonal timber balagan dwellings with earth insulation, alongside carved ceremonial tethering posts (serge).',
        arts: 'Olonkho epic storytelling, khomus (Yakut jaw harp) virtuoso acoustics, intricate silver breastplates (ilinkebis), and Sakha contemporary cinema ("Sakhawood").',
        language: 'Sakha is a vibrant Turkic language with deep Mongolic and Tungusic borrowings, spoken widely in parliament, schools, theater, and film.',
      },
      timeline: [
        { date: '1632–1642', event: 'Sakha clans under Tygyn Darkhan defend the Lena valley against initial Cossack fortress expansion.' },
        { date: '1922', event: 'Maxim Ammosov and Platon Oyunsky establish the Yakut Autonomous Soviet Socialist Republic, publishing modern Sakha literature.' },
        { date: '2005', event: 'UNESCO proclaims the Olonkho Heroic Epic a Masterpiece of Oral and Intangible Heritage of Humanity.' },
      ],
      resistance:
        'Early 17th-century Sakha leaders like Tygyn Darkhan defended Lena river meadows against tribute extraction, while early 20th-century Sakha intellectuals led by Platon Oyunsky and Vasily Nikiforov fought to establish native-language literacy, self-governance, and preservation of Olonkho epics.',
      contributions:
        'Sakha livestock breeding produced unique cold-adapted cattle and horse genetics, while Yakutia’s Sakha-language film industry and Olonkho theater thrive as cultural powerhouses across Eurasia.',
      today:
        'Each June, tens of thousands gather around sacred serge pillars in Yakutsk and rural valleys for the Yhyakh summer solstice festival featuring Osuokhai circle dancing, kumys toasts, and khomus concerts.',
      sources: [
        'UNESCO Intangible Cultural Heritage: Olonkho, Yakut Heroic Epos (2005).',
        'Bella Bychkova Jordan & Terry G. Jordan-Bychkov, Siberian Village: Land and Life in the Sakha Republic (2001).',
        'Eleanor Peers, Sovkhozes, Spirits, and Cinema in the Sakha Republic (2015).',
      ],
    },
  },
  {
    id: 'nanai',
    verified: true,
    name: 'Nanai',
    selfName: 'Nani / Hezhe',
    continent: 'Europe',
    arctic: false,
    country: 'Russia (Amur River) & China',
    locationLabel: 'Lower Amur & Sungari River Basins',
    lat: 49.3,
    lng: 136.5,
    languages: ['Nanai (Southern Tungusic)', 'Russian', 'Mandarin'],
    themes: ['ART AND ARCHITECTURE', 'ENVIRONMENT AND TRADITIONAL KNOWLEDGE', 'CULTURE AND IDENTITY'],
    shortIntro:
      'Amur River fishing community renowned globally for finely stitched, waterproof salmon-skin garments and spiral ornament.',
    heroImage: communityHero('nanai', 'Nanai', 'Russia (Amur River) & China'),
    artefact: {
      title: 'Waterproof Salmon-Skin Robe (Tetto) & Spiral Appliqué',
      category: 'Hydro-Textile Craft & Amur Iconography',
      communityOrigin: 'Nani / Hezhe, Lower Amur Basin',
      description:
        'Before industrial textiles reached the Amur River, Nanai women peeled, dried, pounded with wooden mallets, and sewed salmon and taimen skins with fish-skin thread into waterproof robes, boots, and boat covers embellished with swirling dragon-cloud appliqués (ilga) rooted in Neolithic Amur rock art.',
    },
    sections: {
      introBackground:
        'Known historically as Goldi in Russia and Hezhe across the border in Heilongjiang, China, the Nanai ("People of the Land") live along the broad, fish-rich Lower Amur, Ussuri, and Sungari river valleys. Ancestral river villages combined huge seasonal chum and pink-salmon harvests with winter taiga sable hunting and dog-sled transport.',
      lifeCulture: {
        knowledge: 'Fish-skin tanning mechanics preserving collagen strength without cracking in frost, multi-species Amur salmon run timing, and cedar-plank river boat building.',
        food: 'Freshly sliced tala raw river fish marinated with wild leek and vinegar, dried yukola salmon strips, carp, and river-island hazelnuts.',
        architecture: 'Timber post-and-beam riverside houses oriented along migration channels with tall wooden drying racks for salmon.',
        arts: 'World-famous fish-skin clothing and mosaic appliqué (tutto), Yimakan oral heroic epics, and Sikachi-Alyan basalt petroglyph continuity.',
        language: 'Nanai (Tungusic) and Chinese Hezhe preserve specialized riverine vocabulary, championed by elders, village schools, and folk ensembles.',
      },
      timeline: [
        { date: '1902–1910', event: 'Nanai pathfinder Dersu Uzala guides explorer Vladimir Arsenyev across Sikhote-Alin, immortalized in Akira Kurosawa’s Oscar-winning film (1975).' },
        { date: '1960s–2000s', event: 'River pollution and industrial fishing pressure Amur salmon stocks, spurring village river stewardship.' },
        { date: '2011', event: 'UNESCO places Hezhe Yimakan oral storytelling on the List of Intangible Cultural Heritage in Need of Urgent Safeguarding.' },
      ],
      resistance:
        'When industrial pulp mills, dam projects, and restrictive fishing quotas threatened Amur River salmon runs in the late 20th century, Nanai village councils and cross-border Hezhe elders mobilized for subsistence fishing quotas and fish-skin heritage revival.',
      contributions:
        'Nanai fish-skin textile mastery has sparked contemporary sustainable-fashion innovation worldwide, while the real-life Nanai tracker Dersu Uzala became a universal symbol of ecological humility.',
      today:
        'In villages like Sikachi-Alyan, Troitskoye, and Tongjiang, master artisans teach young sewers fish-skin appliqué, sustain riverside cultural centers, and defend Amur salmon runs.',
      sources: [
        'Vladimir K. Arsenyev, Dersu the Trapper (1923).',
        'Bruce Grant, In the Soviet House of Culture: A Century of Perestroikas (Princeton, 1995).',
        'UNESCO Intangible Cultural Heritage: Hezhen Yimakan Storytelling (2011).',
      ],
    },
  },
];
