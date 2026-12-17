import type { CommunityRecord } from '../types/atlas';
import { communityHero } from './communityHelper';

export const NORTH_AMERICA_EXTENDED_PROFILES: CommunityRecord[] = [
  {
    id: 'inupiat',
    verified: true,
    name: 'Iñupiat',
    selfName: 'Iñupiat ("Real People")',
    continent: 'North America',
    arctic: true,
    country: 'United States (Northern Alaska)',
    locationLabel: 'North Slope, Kotzebue Sound & Seward Peninsula',
    lat: 70.3,
    lng: -154.0,
    languages: ['Iñupiatun (Eskimo-Aleut)', 'English'],
    themes: ['ENVIRONMENT AND TRADITIONAL KNOWLEDGE', 'CULTURE AND IDENTITY', 'LAND AND TERRITORY'],
    shortIntro:
      'Arctic Alaska Indigenous people sustaining cooperative bowhead whale hunting, ice-cellar preservation, and North Slope governance.',
    heroImage: communityHero('inupiat', 'Iñupiat', 'United States (Northern Alaska)'),
    artefact: {
      title: 'Bearded Sealskin Umiak & Underground Ice Cellar (Sigḷuaq)',
      category: 'Arctic Maritime Engineering & Food Security',
      communityOrigin: 'Iñupiat, Utqiaġvik & Point Hope',
      description:
        'Stretched tightly over driftwood frames with waterproof sinew seams, the light spring umiaq carries crews silently across open ice leads to harvest bowhead whales without scaring pods. Harvested whale, seal, and caribou are preserved year-round inside subterranean permafrost ice cellars (sigḷuaq).',
    },
    sections: {
      introBackground:
        'Living along Alaska’s Beaufort and Chukchi coasts from Norton Sound to the Canadian border, the Iñupiat ("real people") built deep-time Arctic whaling and caribou-hunting societies centered on reciprocal sharing. Under umialik whaling captains and Nalukataq communal feasts, coastal villages redistribute every spring harvest across elders and neighbors.',
      lifeCulture: {
        knowledge: 'Pressure-ridge sea-ice safety forecasting, open-lead currents, bowhead migration acoustics, and permafrost subterranean food storage.',
        food: 'Maktak (bowhead whale skin and blubber), bearded seal oil, Arctic grayling, caribou, and cloudberries.',
        architecture: 'Historically driftwood-and-sod subterranean winter houses (iglupiaq) entered via cold-trap tunnels; today elevated climate-adapted North Slope homes.',
        arts: 'Baleen basketry invented in Utqiaġvik, ivory cribbage-and-animal carving, wolf-ruffed qaspeq parkas, and Nalukataq blanket-toss dances.',
        language: 'Iñupiatun comprises North Slope, Malimiut, Qawiaraq, and Bering Strait dialects taught in immersion schools like Ilisagvik College.',
      },
      timeline: [
        { date: 'Pre-1850s', event: 'Millennia-old Birnirk and Thule whaling settlements thrive at Point Hope (Tikiġaq) and Utqiaġvik.' },
        { date: '1971–1972', event: 'Alaska Native Claims Settlement Act (ANCSA) passes; Iñupiat leaders form the North Slope Borough to retain local governance and oil tax base.' },
        { date: '1977', event: 'Iñupiat and Yupik whalers establish the Alaska Eskimo Whaling Commission (AEWC) to defend sustainable subsistence quotas.' },
      ],
      resistance:
        'When the International Whaling Commission abruptly attempted a zero-quota ban on bowhead whaling in 1977, North Slope captains formed the Alaska Eskimo Whaling Commission, proved population health using traditional and acoustic surveys, and secured co-management rights.',
      contributions:
        'Iñupiat ice-observers supply climate scientists with irreplaceable empirical sea-ice change baselines while AEWC co-management models sustainable Indigenous marine harvest.',
      today:
        'Through the North Slope Borough, Arctic Slope Regional Corporation, and Ilisagvik Tribal College, Iñupiat citizens balance oil-infrastructure revenues, wildlife defense in ANWR, and Iñupiatun language immersion.',
      sources: [
        'Chie Sakakibara, Whale Snow: Iñupiat, Climate Change, and Multispecies Resilience in Arctic Alaska (2020).',
        'Norman A. Chance, The Iñupiat and Arctic Alaska (1990).',
        'Alaska Eskimo Whaling Commission (AEWC) Co-Management Archives.',
      ],
    },
  },
  {
    id: 'yupik',
    verified: true,
    name: 'Yupik',
    selfName: "Yup'ik / Yuit",
    continent: 'North America',
    arctic: true,
    country: 'United States (SW Alaska) & Russia',
    locationLabel: 'Yukon–Kuskokwim Delta, Nunivak & St. Lawrence Island',
    lat: 60.8,
    lng: -162.0,
    languages: ["Central Alaskan Yup'ik (Yugtun)", 'Siberian Yupik', 'English'],
    themes: ['ART AND ARCHITECTURE', 'LANGUAGE AND KNOWLEDGE', 'ENVIRONMENT AND TRADITIONAL KNOWLEDGE'],
    shortIntro:
      'Bering Sea maritime peoples celebrated for bentwood hunting visors, ceremonial dance masks, and dual-language immersion schools.',
    heroImage: communityHero('yupik', 'Yupik', 'United States (SW Alaska) & Russia'),
    artefact: {
      title: 'Carved Transformation Mask (Kegginaquq) & Bentwood Visor',
      category: 'Ceremonial Sculpture & Marine Optics',
      communityOrigin: "Central Yup'ik, Yukon–Kuskokwim Delta",
      description:
        'Steamed and bent from a single spruce plank into a flared cone adorned with ivory walrus whiskers and gull feathers, the Yup’ik kayak visor shields hunters from blinding Bering Sea water glare. Ceremonial wooden dance masks depict animal spirit helpers (yua) revealed beneath hinged flaps.',
    },
    sections: {
      introBackground:
        'Inhabiting the vast river delta of the Yukon and Kuskokwim rivers, Nelson and Nunivak Islands, and St. Lawrence/Chukotka coasts, the Yupik ("real people") represent the largest Indigenous population group in Alaska today. Historically centered on winter communal men’s qasgiq houses and women’s ena homes, Yupik communities sustain vibrant river salmon and coastal seal lifeways.',
      lifeCulture: {
        knowledge: 'Spruce-steaming joinery without metal fasteners, Yukon–Kuskokwim estuarine salmon fisheries, and kayak hydrodynamics.',
        food: 'King and chum salmon strips, dried herring, seal meat, tundra cranberries, and akutaq ("Eskimo ice cream" whipped with seal oil and berries).',
        architecture: 'Semi-subterranean driftwood-and-turf qasgiq ceremonial halls hosting winter Messenger Feasts and storytelling.',
        arts: 'Intricate coiled beach-grass baskets, ivory story-knives (yaaruin) used by girls to draw tales in mud or snow, yuraq drum-dancing, and wooden transformation masks.',
        language: "Central Alaskan Yup'ik (Yugtun) has the highest number of speakers of any Alaska Native language, anchored by renowned dual-language public schools in Bethel and delta villages.",
      },
      timeline: [
        { date: '1900', event: 'Great Sickness (influenza and measles epidemic) devastates Yukon–Kuskokwim villages, prompting profound social reorganization.' },
        { date: '1970s', event: 'Ayaprun Elitnaurvik and Lower Kuskokwim bilingual pioneers launch first state-funded Yugtun-first elementary schools.' },
        { date: '1997–Present', event: 'Cama-i Dance Festival and Nunivak/Nelson Island elders partner with Smithsonian archives to repatriate mask knowledge.' },
      ],
      resistance:
        'Following early 20th-century missionary bans on yuraq traditional dancing and ceremonial masks, Yup’ik elders preserved songs privately until launching a dramatic public revival in the 1980s alongside campaigns to protect Kuskokwim king salmon.',
      contributions:
        'Yup’ik carved transformation masks inspired major 20th-century surrealist art movements, while the Ayaprun Yup’ik Immersion School became a national blueprint for Indigenous dual-language education.',
      today:
        'Across 50+ off-road delta villages, Yup’ik families navigate thawing riverbank permafrost and salmon declines while defending subsistence fishing priority and thriving Yugtun classrooms.',
      sources: [
        'Ann Fienup-Riordan, Agayuliyararput / The Living Tradition of Yup’ik Masks (1996).',
        'Harold Napoleon, Yuuyaraq: The Way of the Human Being (1996).',
        'University of Alaska Fairbanks Alaska Native Language Center.',
      ],
    },
  },
  {
    id: 'haudenosaunee',
    verified: true,
    name: 'Haudenosaunee (Six Nations)',
    selfName: 'Haudenosaunee ("People of the Longhouse")',
    continent: 'North America',
    arctic: false,
    country: 'USA (New York) & Canada (Ontario, Quebec)',
    locationLabel: 'Finger Lakes, St. Lawrence & Grand River',
    lat: 43.0,
    lng: -76.1,
    languages: ['Mohawk (Kanien’kéha)', 'Oneida', 'Onondaga', 'Cayuga', 'Seneca', 'Tuscarora (Iroquoian)'],
    themes: ['RESISTANCE AND SOVEREIGNTY', 'LAND AND TERRITORY', 'CULTURE AND IDENTITY'],
    shortIntro:
      'Six Nations Confederacy governed by the Great Law of Peace (Gayanashagowa), clan mothers, and the Two Row Wampum diplomatic treaty.',
    heroImage: communityHero('haudenosaunee', 'Haudenosaunee (Six Nations)', 'USA & Canada'),
    artefact: {
      title: 'Two Row Wampum Belt (Kaswentha) & Great Law of Peace',
      category: 'Treaty Belt & Constitutional Democracy',
      communityOrigin: 'Haudenosaunee Confederacy (Six Nations)',
      description:
        'Woven from purple and white quahog shell beads around 1613, the Two Row Wampum features two parallel purple stripes along a white river—symbolizing a Haudenosaunee canoe and a European ship traveling side by side in mutual respect without steering the other’s course.',
    },
    sections: {
      introBackground:
        'Uniting the Mohawk, Oneida, Onondaga, Cayuga, and Seneca (joined by the Tuscarora in 1722), the Haudenosaunee ("People of the Longhouse") formed North America’s most enduring federal constitutional confederacy. Guided by the Peacemaker (Deganawida) and Jigonsaseh centuries before European arrival, the Grand Council operates by consensus checked by Clan Mothers who appoint and recall Hoyaneh chiefs.',
      lifeCulture: {
        knowledge: 'Three Sisters polyculture (maize, climbing beans, and squash grown harmoniously in mounded hills), diplomatic wampum mnemonics, and Seven Generations ecological ethics.',
        food: 'White corn hominy and cornbread, cranberry beans, winter squash, wild berries, maple sap, and venison.',
        architecture: 'Vaulted elm-bark multi-hearth Longhouses (ganohses) stretching up to 100 meters as both family homes and civic metaphor for the Confederacy.',
        arts: 'Quahog shell wampum belts, raised-beadwork floral pouches, gustoweh feathered headdresses, carved hickory lacrosse sticks, and water-drum social dances.',
        language: 'Six Northern Iroquoian languages flourish in total-immersion adult and youth academies such as Onkwawenna Kentyohkwa.',
      },
      timeline: [
        { date: 'c. 1142–1450', event: 'Great Law of Peace (Gayanashagowa) unites the Five Nations around Onondaga Lake beneath the Tree of Peace.' },
        { date: '1613 & 1794', event: 'Two Row Wampum negotiated with Dutch traders; Treaty of Canandaigua (1794) affirms Haudenosaunee land sovereignty with the United States.' },
        { date: '1923', event: 'Cayuga Chief Deskaheh travels to the League of Nations in Geneva carrying a Haudenosaunee passport to assert Six Nations sovereignty.' },
        { date: '1990', event: 'Oka / Kanehsatake Resistance defends ancestral Mohawk pines near Montreal, catalyzing Canada’s Royal Commission on Aboriginal Peoples.' },
      ],
      resistance:
        'Haudenosaunee diplomacy shaped colonial treaties from Albany (1754) to Canandaigua (1794). In 1923 Chief Deskaheh petitioned the League of Nations in Geneva; today the Haudenosaunee Nationals lacrosse team travels internationally on Confederacy passports.',
      contributions:
        'In 1988 the U.S. Senate formally acknowledged the Great Law of Peace’s influence on the U.S. Constitution, while early women’s rights pioneers (including Matilda Joslyn Gage and Elizabeth Cady Stanton) drew direct inspiration from Haudenosaunee Clan Mothers’ authority.',
      today:
        'Communities at Six Nations of the Grand River, Akwesasne, Kahnawake, Onondaga, Allegany, Cattaraugus, and Oneida advance language immersion, environmental lake remediation, and sovereign treaty assertions.',
      sources: [
        'Paul A.W. Wallace, White Roots of Peace (University of Pennsylvania Press, 1946).',
        'Oren Lyons et al., Exiled in the Land of the Free: Democracy, Indian Nations, and the U.S. Constitution (1992).',
        'U.S. Senate Concurrent Resolution 331 (1988) & Treaty of Canandaigua (1794).',
      ],
    },
  },
  {
    id: 'anishinaabe',
    verified: true,
    name: 'Anishinaabe (Ojibwe, Odawa, Potawatomi)',
    selfName: 'Anishinaabeg ("Original People")',
    continent: 'North America',
    arctic: false,
    country: 'Canada & USA (Great Lakes)',
    locationLabel: 'Great Lakes, Boundary Waters & Northern Plains',
    lat: 46.8,
    lng: -84.5,
    languages: ['Anishinaabemowin (Ojibwe, Odawa, Potawatomi — Algonquian)'],
    themes: ['ENVIRONMENT AND TRADITIONAL KNOWLEDGE', 'RESISTANCE AND SOVEREIGNTY', 'LAND AND TERRITORY'],
    shortIntro:
      'Great Lakes confederacy known for birchbark scrolls, manoomin (wild rice) stewardship, and Pontiac’s 1763 defense of Great Lakes territories.',
    heroImage: communityHero('anishinaabe', 'Anishinaabe (Ojibwe, Odawa, Potawatomi)', 'Canada & USA'),
    artefact: {
      title: 'Wiigwaasabak Birchbark Scrolls & Manoomin Knockers',
      category: 'Mnemonic Archive & Aquatic Grain Harvest',
      communityOrigin: 'Anishinaabeg, Great Lakes Basin',
      description:
        'Inscribed cleanly onto stripped paper-birch bark with bone styluses, Midewiwin wiigwaasabak scrolls record migration routes from the Atlantic coast to Madeline Island, medicinal plants, and sacred song sequences. Each late summer, Anishinaabe harvesters glide through lake beds in canoes using cedar knockers (bawa’iganaakoog) to gently drop ripe manoomin seeds—seeding next year’s crop simultaneously.',
    },
    sections: {
      introBackground:
        'Spanning the Council of Three Fires—Ojibwe (Keepers of the Faith), Odawa (Keepers of the Trade), and Potawatomi (Keepers of the Fire)—alongside Algonquin and Mississaugas, the Anishinaabeg steward the world’s largest freshwater lake system. Connected by seasonal maple sugar camps, wild rice lakes, and birchbark canoe highways, Anishinaabe dodem (clan) governance spans the U.S.–Canada border.',
      lifeCulture: {
        knowledge: 'Controlled shoreline burns favoring blueberry and birch regeneration, aquatic manoomin wild rice ecology, and springtime maple sugar crystallization.',
        food: 'Hand-parched manoomin wild rice, maple sugar (ziinzibaakwad), lake whitefish and walleye, venison, and blueberries.',
        architecture: 'Bent cedar-sapling domed wiigiwaam lodges shingled in watertight birchbark rolls and cattail mats.',
        arts: 'Woodland-style visual painting (pioneered by Norval Morrisseau), intricate floral beadwork, birchbark biting (mazinibaganjigan), and jingle-dress healing dances.',
        language: 'Anishinaabemowin is a rich polysynthetic Algonquian language taught in tribal colleges and dual-language immersion schools across Minnesota, Wisconsin, Michigan, and Ontario.',
      },
      timeline: [
        { date: '1763–1764', event: 'Odawa leader Pontiac unites Great Lakes nations, prompting the British Royal Proclamation of 1763 recognizing Indigenous lands west of the Appalachians.' },
        { date: '1837–1854', event: 'Ceded-territory treaties across Wisconsin, Minnesota, and Michigan explicitly reserve Anishinaabe hunting, fishing, and ricing rights.' },
        { date: '1983 & 1999', event: 'Voigt and Mille Lacs U.S. Supreme Court rulings reaffirm off-reservation treaty harvesting rights.' },
        { date: '2018–Present', event: 'White Earth Band of Ojibwe enacts Legal Rights of Manoomin, granting wild rice enforceable personhood rights.' },
      ],
      resistance:
        'Following Pontiac’s 1763 Confederacy and 19th-century treaty negotiations preserving reserved harvesting rights, Anishinaabe spearfishing defenders weathered violent backlash in Wisconsin during the 1980s "Walleye War" to win federal judicial reaffirmation of treaty law—and now lead legal defense of Rights of Nature for manoomin and Great Lakes waters.',
      contributions:
        'Anishinaabe birchbark canoe engineering unlocked transcontinental travel across North America, while Rights of Manoomin broke global ground in Indigenous environmental jurisprudence.',
      today:
        'Anishinaabe Water Walkers, legal scholars, writers (like Louise Erdrich and Robin Wall Kimmerer), and language schools champion freshwater treaty protection and cultural sovereignty across Turtle Island.',
      sources: [
        'Basil Johnston, Ojibway Heritage (McClelland & Stewart, 1976).',
        'Edward Benton-Banai, The Mishomis Book: The Voice of the Ojibway (1988).',
        'U.S. Supreme Court: Minnesota v. Mille Lacs Band of Chippewa Indians, 526 U.S. 172 (1999).',
      ],
    },
  },
  {
    id: 'cree',
    verified: true,
    name: 'Cree (Nêhiyawak)',
    selfName: 'Nêhiyawak / Innu / Eeyou',
    continent: 'North America',
    arctic: false,
    country: 'Canada & USA (Subarctic to Plains)',
    locationLabel: 'James Bay, Boreal Shield & Northern Plains',
    lat: 54.0,
    lng: -96.0,
    languages: ['Plains Cree', 'Woods Cree', 'Swampy Cree', 'East Cree (Algonquian, Cree Syllabics)'],
    themes: ['LANGUAGE AND KNOWLEDGE', 'LAND AND TERRITORY', 'RESISTANCE AND SOVEREIGNTY'],
    shortIntro:
      'One of Canada’s largest First Nations spanning subarctic forests to the Plains, maintaining the Cree syllabic script and James Bay land treaties.',
    heroImage: communityHero('cree', 'Cree (Nêhiyawak)', 'Canada & USA'),
    artefact: {
      title: 'Cahpew-Peyak Cree Syllabic Script & Tamarack Goose Decoys',
      category: 'Indigenous Orthography & Boreal Craft',
      communityOrigin: 'Nêhiyawak / Eeyou Istchee, Canada',
      description:
        'Adapted rapidly into birchbark and copper-plate writing across subarctic camps after 1840 (and rooted in elder traditions of Spirit Rocks), Cree Syllabics uses rotated geometric glyphs for consonant-vowel syllables—achieving near-universal adult literacy within a single generation. Along Hudson and James Bay, Eeyou elders weave lifelike Canada goose decoys from spring tamarack twigs.',
    },
    sections: {
      introBackground:
        'Spanning from Eeyou Istchee (James Bay in northern Quebec) across Ontario, Manitoba, Saskatchewan, and Alberta into Montana, the Cree encompass woodland, swampy, coastal, and Plains nations linked by shared Algonquian roots and reciprocal kinship laws (wahkohtowin). Historically vital brokers in the Hudson Bay fur-trade network, Cree nations retained extensive northern homeland territories.',
      lifeCulture: {
        knowledge: 'Boreal beaver tallyman trapline stewardship preventing over-trapping, snowshoe hydrodynamics, and seasonal Canada goose flyway monitoring.',
        food: 'Bannock bread baked over spruce embers, smoked lake sturgeon, moose and caribou, Saskatoon berries, and wild Labrador tea.',
        architecture: 'Moss-insulated timber-and-spruce-bough sabtuan winter lodges and Plains canvas tipis.',
        arts: 'Tufted caribou-hair embroidery, silk-ribbon appliqué moccasins, Cree Round Dance hand-drum songs, and iconic Plains Cree painter Kent Monkman’s contemporary canvases.',
        language: 'Cree is Canada’s most widely spoken Indigenous language (~96,000+ speakers) supported by syllabic fonts, radio networks, and immersion colleges.',
      },
      timeline: [
        { date: '1876 & 1885', event: 'Chiefs Mistahimaskwa (Big Bear) and Pitikwahanapiwiyin (Poundmaker) champion fair Treaty 6 medicine-chest and famine-relief terms.' },
        { date: '1975', event: 'James Bay and Northern Quebec Agreement: Eeyou Cree negotiate Canada’s first modern Indigenous land-claim treaty after halting unchecked hydro dams.' },
        { date: '2019–Present', event: 'Plains Cree First Nations reclaim Poundmaker’s historical exoneration and pass Indigenous child-welfare sovereignty laws.' },
      ],
      resistance:
        'In the 1880s Chief Big Bear united Plains nations demanding renegotiation of broken Treaty 6 food provisions. Nearly a century later in the 1970s, Eeyou youth leaders including Billy Diamond and Matthew Coon Come took Quebec Hydro to court over unconsulted James Bay mega-dams, winning Canada’s landmark 1975 modern treaty.',
      contributions:
        'Cree Syllabics inspired Inuit Qaniujaaqpait and Dene orthographies across northern Canada, while the James Bay Agreement inaugurated modern Canadian Aboriginal self-government law.',
      today:
        'Cree nations operate community-owned airlines, regional health boards, bilingual schools, clean-energy partnerships, and cultural gatherings celebrating wahkohtowin.',
      sources: [
        'Hugh A. Dempsey, Big Bear: The End of Freedom (1984).',
        'Boyce Richardson, Strangers Devour the Land (1975 / 1991).',
        'Truth and Reconciliation Commission of Canada & Cree Board of Health Archives.',
      ],
    },
  },
  {
    id: 'lakota',
    verified: true,
    name: 'Lakota (Oceti Sakowin)',
    selfName: 'Lakota / Dakota / Nakota',
    continent: 'North America',
    arctic: false,
    country: 'United States (South & North Dakota) & Canada',
    locationLabel: 'Northern Plains & He Sapa (Black Hills)',
    lat: 43.8,
    lng: -102.5,
    languages: ['Lakȟótiyapi (Siouan)', 'Dakota', 'English'],
    themes: ['RESISTANCE AND SOVEREIGNTY', 'LAND AND TERRITORY', 'CULTURE AND IDENTITY'],
    shortIntro:
      'Plains nation of the Seven Council Fires whose defense of the Black Hills (Paha Sapa) under Sitting Bull and Crazy Horse remains iconic.',
    heroImage: communityHero('lakota', 'Lakota (Oceti Sakowin)', 'USA & Canada'),
    artefact: {
      title: '1868 Fort Laramie Treaty & Star Quilt (Wičháȟpi)',
      category: 'Sovereign Treaty Law & Textile Geometry',
      communityOrigin: 'Oceti Sakowin, Northern Great Plains',
      description:
        'Signed in 1868 after Red Cloud’s War forced the U.S. military to abandon Bozeman Trail forts, the Treaty of Fort Laramie affirmed Lakota ownership of the sacred Black Hills (He Sapa) as "unceded Indian territory." Meanwhile, eight-pointed Star Quilts crafted by Lakota women blend buffalo-hide robe star motifs with honored ceremony.',
    },
    sections: {
      introBackground:
        'Part of the Oceti Sakowin ("Seven Council Fires") alongside Dakota and Nakota relatives, the Lakota (comprising seven Oyate bands including Oglala, Hunkpapa, Sicangu, and Miniconjou) built a dynamic Plains buffalo society centered around He Sapa—the sacred Black Hills of South Dakota. Anchored by the White Buffalo Calf Woman’s sacred pipe, Lakota law prizes generosity, courage, fortitude, and wisdom.',
      lifeCulture: {
        knowledge: 'Seasonal buffalo herd-following ecology, Plains astronomical star maps mapping Black Hills caves to constellations, and horse-breeding craft.',
        food: 'Tatanka (bison), wasna (dried buffalo meat pounded with chokecherries and tallow), timpsula wild prairie turnips, and wojapi berry pudding.',
        architecture: 'Aerodynamic lodgepole-pine and buffalo-hide tipis tilted subtly into prevailing Plains winds to anchor against prairie gales.',
        arts: 'Dyed porcupine-quillwork, geometric glass-bead cradles and vests, eight-pointed Star Quilts, Winter Counts (waníyetu wówaapi) painted on hides, and cedar courting flutes.',
        language: 'Lakȟótiyapi is actively revitalized through the Lakota Language Consortium, immersion nests at Pine Ridge and Standing Rock, and tribal radio (KILI).',
      },
      timeline: [
        { date: '1868', event: 'Treaty of Fort Laramie recognizes the Great Sioux Reservation including the sacred Black Hills (He Sapa).' },
        { date: '1876', event: 'Combined Lakota, Dakota, and Cheyenne warriors defeat the U.S. 7th Cavalry at Greasy Grass (Little Bighorn) under Sitting Bull and Crazy Horse.' },
        { date: '1890 & 1973', event: 'Wounded Knee Massacre (1890) claims nearly 300 Lakota lives; American Indian Movement and Oglala elders occupy Wounded Knee in 1973.' },
        { date: '1980 & 2016', event: 'U.S. Supreme Court affirms illegal taking of the Black Hills ($105M+ rejected in favor of land return); Standing Rock #NoDAPL unites Indigenous nations globally.' },
      ],
      resistance:
        'Lakota nations repeatedly refused monetary buyouts for the illegally seized Black Hills after the 1980 U.S. Supreme Court ruling (United States v. Sioux Nation), insisting "The Black Hills Are Not For Sale." In 2016–17, Standing Rock water protectors galvanized the largest intertribal solidarity camp in modern North American history.',
      contributions:
        'Lakota spiritual philosophy (Mitákuye Oyás’iŋ—"All My Relations"), Winter Count calendars, and treaty defense movements profoundly shaped global Indigenous environmentalism and human rights law.',
      today:
        'Across Cheyenne River, Pine Ridge, Rosebud, Standing Rock, and Lower Brule, Lakota leaders restore free-roaming bison herds, run Lakȟótiyapi immersion schools, and pursue Black Hills co-stewardship.',
      sources: [
        'Nick Estes, Our History Is the Future: Standing Rock Versus the Dakota Access Pipeline (Verso, 2019).',
        'U.S. Supreme Court: United States v. Sioux Nation of Indians, 448 U.S. 371 (1980).',
        'Ella Cara Deloria, Waterlily (University of Nebraska Press, 1988).',
      ],
    },
  },
  {
    id: 'apache',
    verified: true,
    name: 'Apache (Ndee / Indé)',
    selfName: 'Ndee / Indé / Tinde ("The People")',
    continent: 'North America',
    arctic: false,
    country: 'United States (Arizona, New Mexico, Oklahoma)',
    locationLabel: 'Sonoran & Chihuahuan Mountains & Mesas',
    lat: 33.4,
    lng: -109.8,
    languages: ['Western Apache', 'Chiricahua', 'Mescalero', 'Jicarilla (Southern Athabaskan)'],
    themes: ['RESISTANCE AND SOVEREIGNTY', 'COLONISATION AND DISPLACEMENT', 'ENVIRONMENT AND TRADITIONAL KNOWLEDGE'],
    shortIntro:
      'Southern Athabaskan nations of the Southwest deserts and mountains led historically by Cochise, Mangas Coloradas, Lozen, and Geronimo.',
    heroImage: communityHero('apache', 'Apache (Ndee / Indé)', 'United States'),
    artefact: {
      title: 'Coiled Willow Burden Basket (Tus) & Apache Fiddle (Tsii’edo’a’tl)',
      category: 'Desert Survival Craft & Bowed String Instrument',
      communityOrigin: 'Ndee / Indé, White Mountains & Chiricahua',
      description:
        'Sealed tightly inside with piñon pine pitch, the wide-shouldered Apache pitched-willow tus water jar carried precious desert spring water across dry mountain passes. Alongside it, the single-string Apache fiddle crafted from hollowed agave flower-stalk wood sings with horsehair bow resonance.',
    },
    sections: {
      introBackground:
        'Migrating southward centuries ago along the Rocky Mountain corridors, Southern Athabaskan nations—including Western Apache, Chiricahua, Mescalero, Jicarilla, and Lipan—mastered the vertical ecology of the American Southwest and northern Mexico, harvesting mountain acorns and juniper above Chihuahuan and Sonoran desert agaves.',
      lifeCulture: {
        knowledge: 'Vertical desert-to-alpine foraging across elevation bands, mescal/agave pit-roasting thermodynamics, and legendary mountain trailcraft.',
        food: 'Pit-roasted mescal agave hearts, Emory oak acorns, piñon nuts, dried venison, prickly pear fruit, and fermented corn tulapai.',
        architecture: 'Domed beargrass-and-cottonwood wickiups (kowa) thatched cleanly to stay cool under desert sun and blend into mountain scrub.',
        arts: 'Geometric coiled willow and devil’s-claw burden baskets, Sunrise Ceremony (Na’ii’ees) beaded deerskin dresses, Crown Dancers (Gaan) regalia, and agave-wood fiddles.',
        language: 'Apachean Athabaskan languages are deeply tied to moral storytelling through named mountain landscapes (documented at Cibecue by Keith Basso).',
      },
      timeline: [
        { date: '1861–1886', event: 'Apache Wars: Leaders Cochise, Mangas Coloradas, Victorio, warrior-prophetess Lozen, and Geronimo defend homelands against U.S. and Mexican armies.' },
        { date: '1886–1913', event: 'Chiricahua Apaches held as federal prisoners of war in Florida, Alabama, and Fort Sill, Oklahoma before partial return to Mescalero.' },
        { date: '2014–Present', event: 'San Carlos Apache Stronghold defends sacred Oak Flat (Chi’chil Biłdagoteel) against copper mining.' },
      ],
      resistance:
        'Under leaders including Cochise, Lozen (famed strategist and healer), and Goyathlay (Geronimo), small Chiricahua bands eluded thousands of soldiers across Sierra Madre canyons until 1886. Today, Apache Stronghold leads federal religious-freedom litigation protecting sacred Oak Flat.',
      contributions:
        'White Mountain and San Carlos Apache silviculture and wildfire management stand as national benchmarks in forestry, while Ndee place-name philosophy ("Wisdom Sits in Places") transformed environmental ethics.',
      today:
        'Across White Mountain, San Carlos, Mescalero, Jicarilla, Tonto, Yavapai-Apache, and Fort Sill, Apache nations run timber enterprises, language apps, Sunrise ceremonies, and water/sacred-site defenses.',
      sources: [
        'Keith H. Basso, Wisdom Sits in Places: Landscape and Language Among the Western Apache (1996).',
        'Angie Debo, Geronimo: The Man, His Time, His Place (1976).',
        'Apache Stronghold v. United States (U.S. Ninth Circuit Litigation Archives).',
      ],
    },
  },
  {
    id: 'cherokee',
    verified: true,
    name: 'Cherokee (Tsalagi / Aniyunwiya)',
    selfName: 'Aniyunwiya ("Principal People") / Tsalagi',
    continent: 'North America',
    arctic: false,
    country: 'United States (Oklahoma & North Carolina)',
    locationLabel: 'Southern Appalachia & Cherokee Nation (Oklahoma)',
    lat: 35.5,
    lng: -83.3,
    languages: ['Cherokee / Tsalagi (Iroquoian, Sequoyah Syllabary)', 'English'],
    themes: ['LANGUAGE AND KNOWLEDGE', 'COLONISATION AND DISPLACEMENT', 'RESISTANCE AND SOVEREIGNTY'],
    shortIntro:
      'Southeastern nation whose 1821 Sequoyah syllabary achieved rapid literacy and bilingual newspapers before surviving the forced 1838 Trail of Tears.',
    heroImage: communityHero('cherokee', 'Cherokee (Tsalagi)', 'USA (Oklahoma & North Carolina)'),
    artefact: {
      title: 'Sequoyah’s 85-Character Syllabary & Cherokee Phoenix Press',
      category: 'Indigenous Writing System & Bilingual Journalism',
      communityOrigin: 'Tsalagi, New Echota & Tahlequah',
      description:
        'Working independently over twelve years without reading English, silver-craftsman Sequoyah unveiled an 85-symbol syllabary in 1821 encoding every Tsalagi syllable. Within years, the Cherokee Nation achieved higher literacy rates than surrounding states and launched The Cherokee Phoenix (1828), the first bilingual Indigenous newspaper in North America.',
    },
    sections: {
      introBackground:
        'Originating in the river valleys of the Southern Appalachians across North Carolina, Tennessee, Georgia, and South Carolina, the Aniyunwiya ("Principal People") built settled Seven Clans towns centered around heptagonal earthen council houses and riverbottom farms. In 1827 the Cherokee Nation ratified a written bilingual constitutional republic at New Echota.',
      lifeCulture: {
        knowledge: 'Appalachian riverine corn agriculture, medicinal botany (over 400 documented species), dual-peace/war town governance, and syllabary typography.',
        food: 'Ramps (wild leeks), kanuchi hickory-nut soup, bean bread wrapped in corn husks, hominy, and wild persimmon.',
        architecture: 'Seven-sided winter council houses anchored by sacred eternal fire, flanked by summer wattle-and-daub family homes.',
        arts: 'Double-woven rivercane baskets dyed with bloodroot and walnut, stamped river-clay pottery, carved booger masks, and shell gorgets.',
        language: 'Written in Sequoyah’s syllabary, Tsalagi thrives today in Cherokee Immersion Schools, Apple/Google Unicode keyboards, and community adult academies.',
      },
      timeline: [
        { date: '1821 & 1828', event: 'Sequoyah introduces the Cherokee Syllabary (1821); Elias Boudinot edits the bilingual Cherokee Phoenix newspaper (1828).' },
        { date: '1832 & 1838', event: 'Worcester v. Georgia affirms Cherokee sovereignty, yet President Jackson enforces the 1838–39 Trail of Tears killing ~4,000 Cherokees.' },
        { date: '1985', event: 'Wilma Mankiller becomes the first woman Principal Chief of the modern Cherokee Nation.' },
        { date: '2020', event: 'McGirt v. Oklahoma U.S. Supreme Court ruling reaffirms reservation criminal jurisdiction across eastern Oklahoma.' },
      ],
      resistance:
        'Led by Principal Chief John Ross, the Cherokee Nation fought the 1830 Indian Removal Act in the U.S. Supreme Court (Worcester v. Georgia, 1832) before surviving the brutal 1838 Trail of Tears—and rapidly rebuilding a bilingual constitutional government, public schools, and the Cherokee Female Seminary in Indian Territory.',
      contributions:
        'Sequoyah’s syllabary ranks among humanity’s foremost self-authored writing inventions, while Cherokee legal cases form the foundational "Marshall Trilogy" of U.S. federal Indian law.',
      today:
        'With over 450,000 citizens across the Cherokee Nation, United Keetoowah Band, and Eastern Band of Cherokee Indians, communities lead healthcare, seed banks, language immersion, and U.S. Supreme Court treaty defense.',
      sources: [
        'Theda Perdue & Michael D. Green, The Cherokee Nation and the Trail of Tears (2007).',
        'Wilma Mankiller & Michael Wallis, Mankiller: A Chief and Her People (1993).',
        'U.S. Supreme Court: Worcester v. Georgia (1832) & McGirt v. Oklahoma (2020).',
      ],
    },
  },
  {
    id: 'tlingit',
    verified: true,
    name: 'Tlingit (Lingít)',
    selfName: 'Lingít',
    continent: 'North America',
    arctic: false,
    country: 'United States (SE Alaska) & Canada (Yukon/BC)',
    locationLabel: 'Alexander Archipelago & Inland Yukon Lakes',
    lat: 57.5,
    lng: -135.3,
    languages: ['Lingít (Na-Dene)', 'English'],
    themes: ['ART AND ARCHITECTURE', 'CULTURE AND IDENTITY', 'RESISTANCE AND SOVEREIGNTY'],
    shortIntro:
      'Pacific Northwest coast nation renowned for Chilkat woven robes, cedar clan houses, and Tlingit-Russian diplomatic and military encounters in Sitka (1804).',
    heroImage: communityHero('tlingit', 'Tlingit (Lingít)', 'USA (SE Alaska) & Canada'),
    artefact: {
      title: 'Chilkat Ceremonial Robe (Naaxein) & Bentwood Clan Boxes',
      category: 'Formline Textile Art & Moiety Heraldry',
      communityOrigin: 'Lingít, Chilkat Valley & Sitka',
      description:
        'Woven downward from a single-bar loom using mountain-goat wool twisted around yellow-cedar bark cores, the Chilkat naaxein robe takes over a year to craft and features flowing black, turquoise, and yellow formline crest ancestors (Raven, Eagle, Killer Whale) belonging to matrilineal clan houses.',
    },
    sections: {
      introBackground:
        'Inhabiting the misty fjords, temperate rainforests, and glacier bays of southeastern Alaska and inland Yukon/BC (Inland Tlingit), the Lingít organized life into two matrilineal moieties—Raven (Yéil) and Eagle/Wolf (Ch’aak’ / Gooch)—balancing wealth, reciprocity, and crest stewardship through multi-day Koo.éex’ (Potlatch) memorial ceremonies.',
      lifeCulture: {
        knowledge: 'Controlled Sitka spruce root basketry, five-species Pacific salmon stream stewardship, herring roe-on-kelp harvesting, and monumental spruce dugout war canoes.',
        food: 'Smoked sockeye and king salmon, herring eggs on hemlock boughs, beach asparagus, cockles, seal oil, and soapberries.',
        architecture: 'Monumental red-and-yellow cedar clan houses (hít) with painted interior house screens and towering exterior crest totem poles.',
        arts: 'World-acclaimed Chilkat and Ravenstail woven robes, hammered native-copper shields (tináa), carved bentwood boxes steamed from one plank, and silver crest jewelry.',
        language: 'Lingít is an intricate Na-Dene language famous for tonal vowel contours and uvular/ejective acoustics preserved in Goldbelt Heritage and Sealaska curricula.',
      },
      timeline: [
        { date: '1802–1804', event: 'Battle of Sitka (Kiks.ádi Survival March): Kiks.ádi Tlingit defend Sheet’ká against Baranov’s Russian-American Company forces before strategic withdrawal.' },
        { date: '1912', event: 'Alaska Native Brotherhood (ANB) founded in Sitka by Tlingit leaders including Elizabeth Peratrovich and William Paul.' },
        { date: '1945', event: 'Driven by Elizabeth Peratrovich’s historic testimony, Alaska passes the first anti-discrimination civil rights act in the U.S.' },
      ],
      resistance:
        'In 1804 Kiks.ádi warriors held Shís’gi Noow fort in Sitka against Russian naval cannon until gunpowder exhausted. In the 20th century, Tlingit leaders William Paul and Elizabeth Peratrovich dismantled Jim Crow–style segregation in Alaska by winning the landmark 1945 Anti-Discrimination Act.',
      contributions:
        'Elizabeth Peratrovich (honored on the 2020 U.S. $1 coin) shaped American civil rights history two decades before the 1964 Civil Rights Act, while Tlingit formline weaving stands among humanity’s supreme textile arts.',
      today:
        'Thousands gather every two years in Juneau for Celebration—led by Sealaska Heritage Institute—showcasing Lingít, Haida, and Tsimshian dance regalia, canoe journeys, and tongue-immersion classrooms.',
      sources: [
        'Nora Marks Dauenhauer & Richard Dauenhauer, Haa Shuká, Our Ancestors: Tlingit Oral Narratives (1987).',
        'Sergei Kan, Symbolic Immortality: The Tlingit Potlatch of the Nineteenth Century (1989).',
        'Sealaska Heritage Institute & Alaska State Archives (1945 Anti-Discrimination Act).',
      ],
    },
  },
];
