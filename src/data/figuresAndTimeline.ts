import type {
  GlobalTimelineEvent,
  HistoricalFigure,
  ThenNowStudy,
} from '../types/atlas';

export const HISTORICAL_FIGURES: HistoricalFigure[] = [
  {
    id: 'birsa-munda',
    name: 'Birsa Munda',
    community: 'Munda (Horoko)',
    relatedCommunityId: 'munda',
    region: 'Asia',
    countryOrTerritory: 'Chota Nagpur (Jharkhand, India)',
    period: '1875–1900',
    shortDescription:
      'Adivasi visionary and leader of the 1899–1900 Ulgulan ("The Great Tumult") against British colonial rule and zamindari land dispossession.',
    biography:
      'Born in Ulihatu in 1875, Birsa Munda witnessed firsthand how colonial forest enclosures, outsider landlords (dikus), and forced labor eroded Munda collective Khuntkatti villages. Combining spiritual renewal (Birsait movement) with disciplined political mobilization, he rallied thousands of Munda, Oraon, and allied Adivasis in 1899–1900 to assert Adivasi self-rule ("Abua Raj"). Arrested in February 1900, he died in Ranchi Jail on 9 June 1900 at age 24.',
    legacy:
      'His Ulgulan forced the colonial administration to pass the landmark Chota Nagpur Tenancy Act of 1908, protecting collective Adivasi land tenure. Today he is revered across India as Dharti Aaba ("Father of the Earth").',
    mediaLabel: 'Archival Illustration · Historical Reconstruction',
    creditNote: 'Illustrated Museum Medallion (no commercial stock photo; historical photograph exists in S.C. Roy 1912 archive).',
    emblemSymbol: 'mountain',
    sources: [
      'K.S. Singh, Birsa Munda and His Movement, 1874–1901 (Oxford University Press, 1983).',
      'S.C. Roy, The Mundas and Their Country (1912).',
    ],
  },
  {
    id: 'jandamarra',
    name: 'Jandamarra',
    community: 'Bunuba',
    relatedCommunityId: 'aboriginal-australian',
    region: 'Oceania',
    countryOrTerritory: 'Kimberley, Western Australia',
    period: 'c. 1870–1897',
    shortDescription:
      'Bunuba tracker and strategist who led a three-year guerrilla resistance defending the Napier Range and Windjana Gorge from pastoral colonization.',
    biography:
      'A brilliant Bunuba marksman and horseman who initially worked as an Aboriginal police tracker, Jandamarra turned in October 1894 to liberate Bunuba prisoners at Lillimooloora Station. Using deep knowledge of the limestone caves and hidden tunnels of Tunnel Creek (Dimalurru) and Windjana Gorge, he outmaneuvered heavily armed colonial police expeditions for nearly three years.',
    legacy:
      'Killed in April 1897 after a prolonged manhunt, Jandamarra remains a powerful symbol of Aboriginal sovereignty, courage, and tactical mastery of Country.',
    mediaLabel: 'Archival Illustration · Historical Reconstruction',
    creditNote: 'Illustrated Museum Medallion (clearly labeled reconstruction honoring Bunuba oral history).',
    emblemSymbol: 'spear',
    sources: [
      'Howard Pedersen & Banjo Woorunmurra, Jandamarra and the Bunuba Resistance (Magabala Books, 1995).',
      'Australian Dictionary of Biography & Bunuba Elder oral histories.',
    ],
  },
  {
    id: 'geronimo',
    name: 'Geronimo (Goyaałé)',
    community: 'Chiricahua Apache',
    relatedCommunityId: 'apache',
    region: 'North America',
    countryOrTerritory: 'Apache Homelands (Arizona / New Mexico / Sonora)',
    period: '1829–1909',
    shortDescription:
      'Chiricahua Apache leader and medicine man (Goyaałé, "One Who Yawns") who defended Apache homelands across the U.S.–Mexico borderlands for decades.',
    biography:
      'After Mexican troops killed his mother, wife, and three children in 1851, Goyaałé became renowned among the Bedonkohe and Chiricahua Apache for fearless leadership and spiritual insight. Repeatedly resisting forced concentration onto barren reservations in the 1870s–1880s, his small band eluded thousands of U.S. and Mexican soldiers across the Sierra Madre before finally surrendering in 1886—only to be held as a prisoner of war until his death in 1909.',
    legacy:
      'Though romanticized or caricatured in later media, Geronimo’s dictated autobiography (1906) and defense of Apache freedom offer crucial testimony on borderland dispossession.',
    mediaLabel: 'Archival Illustration · Historical Reconstruction',
    creditNote: 'Illustrated Museum Medallion (historic studio photographs held in Library of Congress / Smithsonian archives).',
    emblemSymbol: 'horizon',
    sources: [
      'Geronimo & S.M. Barrett, Geronimo’s Story of His Life (1906).',
      'Angie Debo, Geronimo: The Man, His Time, His Place (1976).',
    ],
  },
  {
    id: 'tecumseh',
    name: 'Tecumseh',
    community: 'Shawnee',
    relatedCommunityId: 'anishinaabe',
    region: 'North America',
    countryOrTerritory: 'Great Lakes & Ohio River Valley',
    period: '1768–1813',
    shortDescription:
      'Shawnee diplomat, orator, and military leader who forged an unprecedented intertribal confederacy to halt land cessions across North America.',
    biography:
      'Witnessing fragmented treaties strip nations of their territories piece by piece, Tecumseh argued alongside his brother Tenskwatawa that land belonged collectively to all Indigenous nations—so no single chief had the authority to sell it. From Prophetstown on the Tippecanoe River, he traveled thousands of miles from the Great Lakes to the Gulf Coast rallying nations into a united political alliance before falling at the Battle of the Thames in 1813.',
    legacy:
      'Remembered for both diplomatic eloquence and strategic vision, Tecumseh’s pan-Indigenous confederacy remains one of North America’s great political movements.',
    mediaLabel: 'Archival Illustration · Historical Reconstruction',
    creditNote: 'Illustrated Museum Medallion (no verified photograph exists; lifetime likenesses are disputed 19th-century sketches).',
    emblemSymbol: 'star',
    sources: [
      'John Sugden, Tecumseh: A Life (1997).',
      'R. David Edmunds, Tecumseh and the Quest for Indian Leadership (1984).',
    ],
  },
  {
    id: 'sitting-bull',
    name: 'Sitting Bull (Tȟatȟáŋka Íyotake)',
    community: 'Hunkpapa Lakota',
    relatedCommunityId: 'lakota',
    region: 'North America',
    countryOrTerritory: 'Northern Plains (Dakotas / Montana)',
    period: 'c. 1831–1890',
    shortDescription:
      'Hunkpapa Lakota holy man and statesman who united Lakota, Dakota, and Cheyenne bands to defend the Black Hills and northern Plains.',
    biography:
      'Refusing to sign away Lakota sovereignty or enter agency confinement when gold prospectors invaded the sacred Black Hills (Paha Sapa) in violation of the 1868 Treaty of Fort Laramie, Sitting Bull inspired the united encampment that defeated Custer’s 7th Cavalry at the Little Bighorn (Greasy Grass) in June 1876. After four years in exile in Canada, he returned to Standing Rock, where he continued defending treaty rights until he was killed during a December 1890 arrest attempt.',
    legacy:
      'Tȟatȟáŋka Íyotake’s unwavering refusal to surrender spiritual integrity and land title remains foundational to Lakota and broader Indigenous sovereignty movements.',
    mediaLabel: 'Archival Illustration · Historical Reconstruction',
    creditNote: 'Illustrated Museum Medallion (authentic archival portraits by D.F. Barry exist in North Dakota & Library of Congress collections).',
    emblemSymbol: 'eagle',
    sources: [
      'Ernie LaPointe, Sitting Bull: His Life and Legacy (2009).',
      'Robert M. Utley, The Lance and the Shield (1993).',
    ],
  },
  {
    id: 'tupac-amaru-ii',
    name: 'Túpac Amaru II (José Gabriel Condorcanqui)',
    community: 'Quechua / Indigenous Andean Coalition',
    relatedCommunityId: 'quechua',
    region: 'South America',
    countryOrTerritory: 'Cusco & Southern Andes (Peru)',
    period: '1738–1781',
    shortDescription:
      'Quechua curaca who, alongside Micaela Bastidas, led the largest anti-colonial rebellion in 18th-century Spanish South America.',
    biography:
      'An educated hereditary kuraka (leader) from Tinta near Cusco claiming descent from the last Inca ruler Túpac Amaru I, Condorcanqui petitioned Spanish courts for years to abolish forced silver-mine labor (mita) and abusive colonial taxes (reparto). In November 1780, together with his indispensable co-strategist and wife Micaela Bastidas, he launched a multi-ethnic uprising across the southern Andes, decreeing the emancipation of enslaved Africans and challenging viceregal authority before his capture and execution in Cusco in May 1781.',
    legacy:
      'Though Spanish authorities subsequently banned Quechua clothing, Inca portraits, and Quechua royal lineages, the rebellion shook colonial rule to its foundations and inspired later Andean independence.',
    mediaLabel: 'Archival Illustration · Historical Reconstruction',
    creditNote: 'Illustrated Museum Medallion (no contemporary photograph; 18th-century colonial era; reconstructed symbolic tribute).',
    emblemSymbol: 'condor',
    sources: [
      'Charles F. Walker, The Tupac Amaru Rebellion (Harvard University Press, 2014).',
      'Archivo General de Indias & Cusco Regional Historical Archives.',
    ],
  },
  {
    id: 'lautaro',
    name: 'Lautaro (Leftraru)',
    community: 'Mapuche',
    relatedCommunityId: 'mapuche',
    region: 'South America',
    countryOrTerritory: 'Wallmapu (Central-Southern Chile)',
    period: 'c. 1534–1557',
    shortDescription:
      'Brilliant Mapuche military toqui who revolutionized infantry and cavalry tactics to defeat Spanish conquistadors at Tucapel.',
    biography:
      'Captured as a youth by Spanish conquistador Pedro de Valdivia, Leftraru (Lautaro) observed Spanish horse warfare, armor vulnerabilities, and supply weaknesses from inside the camp. Escaping back to his people at age 19, he reorganized Mapuche forces into staggered fresh-troop waves, deployed cavalry and specialized anti-horse pikes, and crushed Valdivia’s forces at the Battle of Tucapel in December 1553—initiating three centuries of Mapuche independence south of the Biobío River.',
    legacy:
      'Even 16th-century Spanish poet Alonso de Ercilla immortalized Lautaro’s genius in La Araucana; today he stands as a preeminent symbol of Wallmapu defense.',
    mediaLabel: 'Archival Illustration · Historical Reconstruction',
    creditNote: 'Illustrated Museum Medallion (16th-century historical figure; no contemporary portrait survives).',
    emblemSymbol: 'araucaria',
    sources: [
      'José Bengoa, Historia del pueblo mapuche (1985).',
      'Alonso de Ercilla, La Araucana (1569, literary colonial chronicle).',
    ],
  },
  {
    id: 'pontiac',
    name: 'Pontiac (Obwandiyag)',
    community: 'Odawa (Anishinaabe)',
    relatedCommunityId: 'anishinaabe',
    region: 'North America',
    countryOrTerritory: 'Great Lakes Region (Detroit / Ohio Country)',
    period: 'c. 1714–1769',
    shortDescription:
      'Odawa war chief who united Great Lakes nations in 1763 to resist British post-war occupation and assert Indigenous territorial sovereignty.',
    biography:
      'Following the Seven Years’ War, British commanders abandoned diplomatic gift-giving and treated Great Lakes nations as conquered subjects rather than sovereign allies. In May 1763, Odawa leader Pontiac coordinated a broad coalition of Odawa, Ojibwe, Potawatomi, Wyandot, Seneca, and Delaware warriors—capturing eight British forts across the Great Lakes and forcing London to recognize Indigenous land boundaries west of the Appalachians.',
    legacy:
      'Pontiac’s 1763 campaign directly prompted the Royal Proclamation of 1763, a foundational constitutional instrument still cited in Canadian Aboriginal title law today.',
    mediaLabel: 'Archival Illustration · Historical Reconstruction',
    creditNote: 'Illustrated Museum Medallion (no verified lifetime portrait exists; all later paintings are reconstructions).',
    emblemSymbol: 'oak',
    sources: [
      'Gregory Evans Dowd, War under Heaven: Pontiac, the Indian Nations, and the British Empire (2002).',
      'Royal Proclamation of 1763 Constitutional Archives (Canada).',
    ],
  },
];

export const GLOBAL_TIMELINE_EVENTS: GlobalTimelineEvent[] = [
  {
    id: 'tl-6500bp',
    yearSort: -4600,
    dateLabel: 'c. 4600 BCE (6,600+ BP)',
    title: 'Budj Bim Stone Aquaculture Channels Engineered',
    era: 'Pre-colonial societies',
    region: 'Oceania',
    location: 'Victoria, Australia',
    communityName: 'Gunditjmara (Aboriginal Australian Peoples)',
    relatedCommunityId: 'aboriginal-australian',
    summary: 'Gunditjmara engineers carve basalt channels, dams, and weirs to cultivate short-finned eels year-round.',
    contextDetail:
      'Older than Stonehenge and the Egyptian pyramids, the Budj Bim Cultural Landscape demonstrates settled, sophisticated aquaculture and engineering among Aboriginal Australian nations long before European arrival.',
  },
  {
    id: 'tl-1450',
    yearSort: 1450,
    dateLabel: 'c. 1450 CE (or earlier)',
    title: 'Haudenosaunee Great Law of Peace (Gayanashagowa)',
    era: 'Pre-colonial societies',
    region: 'North America',
    location: 'Great Lakes / Upstate New York',
    communityName: 'Haudenosaunee Confederacy',
    relatedCommunityId: 'haudenosaunee',
    summary: 'Five nations unite under a federalist constitution guided by consensus council and clan mothers.',
    contextDetail:
      'Oral histories and astronomical eclipse traditions date the Confederacy’s founding centuries before European arrival (estimates range from 1142 CE to the 15th century). Its balance of local autonomy and federal council shaped North American political thought.',
  },
  {
    id: 'tl-1553',
    yearSort: 1553,
    dateLabel: '1553–1641',
    title: 'Arauco War & Treaty of Quillín Affirm Wallmapu Sovereignty',
    era: 'Early colonial encounters',
    region: 'South America',
    location: 'Biobío River Frontier, Wallmapu',
    communityName: 'Mapuche',
    relatedCommunityId: 'mapuche',
    summary: 'Lautaro defeats Valdivia at Tucapel (1553); Spain later signs the 1641 Treaty of Quillín recognizing Mapuche borders.',
    contextDetail:
      'Unlike central Mexico or coastal Peru, Mapuche decentralized lof organization and tactical cavalry innovation compelled the Spanish Crown to conduct formal diplomatic parlamentos recognizing an independent Indigenous frontier.',
  },
  {
    id: 'tl-1751',
    yearSort: 1751,
    dateLabel: '1751',
    title: 'Lapp Codicil Protects Cross-Border Sámi Migration',
    era: 'Early colonial encounters',
    region: 'Europe',
    location: 'Sápmi (Norway / Sweden Border)',
    communityName: 'Sámi',
    relatedCommunityId: 'sami',
    summary: 'An annex to the Strömstad border treaty safeguards Sámi seasonal reindeer herding across emerging nation-state lines.',
    contextDetail:
      'Often called the "Sámi Magna Carta," the 1751 Lapp Codicil acknowledged that traditional Sámi land use predated Nordic state borders and guaranteed neutrality during wars between Sweden and Denmark-Norway.',
  },
  {
    id: 'tl-1763',
    yearSort: 1763,
    dateLabel: '1763',
    title: 'Pontiac’s Coalition & the Royal Proclamation of 1763',
    era: 'Resistance movements',
    region: 'North America',
    location: 'Great Lakes & Ohio Valley',
    communityName: 'Odawa / Anishinaabe & Allied Nations',
    relatedCommunityId: 'anishinaabe',
    summary: 'Coordinated Great Lakes resistance compels the British Crown to recognize Indigenous land title west of the Appalachians.',
    contextDetail:
      'The Royal Proclamation of 1763 established the principle that Indigenous land could only be ceded by formal treaty with the Crown—remaining an active constitutional pillar in Canada.',
  },
  {
    id: 'tl-1780',
    yearSort: 1780,
    dateLabel: '1780–1781',
    title: 'Túpac Amaru II & Micaela Bastidas Rebellion',
    era: 'Resistance movements',
    region: 'South America',
    location: 'Cusco & Southern Andes, Peru',
    communityName: 'Quechua & Allied Andean Peoples',
    relatedCommunityId: 'quechua',
    summary: 'Mass Andean uprising against colonial mita forced labor and abusive taxation sweeps across Peru and Upper Peru.',
    contextDetail:
      'Mobilizing tens of thousands across the highlands, Túpac Amaru II and Micaela Bastidas abolished forced labor decrees and slavery before being brutally suppressed—triggering colonial bans on Inca and Quechua cultural symbols.',
  },
  {
    id: 'tl-1829',
    yearSort: 1829,
    dateLabel: '1829–1833',
    title: 'Anglo-Khasi Resistance Led by U Tirot Sing',
    era: 'Resistance movements',
    region: 'Asia',
    location: 'Nongkhlaw, Meghalaya, India',
    communityName: 'Khasi (Ki Hynñiewtrep)',
    relatedCommunityId: 'khasi',
    summary: 'Khasi Himas rally for four years against British road expansion and hill annexation.',
    contextDetail:
      'Armed with bows, shields, and intimate knowledge of foggy mountain passes, U Tirot Sing’s coalition fought one of Northeast India’s earliest organized anti-colonial wars.',
  },
  {
    id: 'tl-1864',
    yearSort: 1864,
    dateLabel: '1864–1868',
    title: 'The Diné Long Walk (Hwéeldi) & Return Treaty',
    era: 'Land dispossession',
    region: 'North America',
    location: 'Diné Bikéyah to Bosque Redondo, NM',
    communityName: 'Diné (Navajo)',
    relatedCommunityId: 'dine',
    summary: 'Forced 300-mile march and internment ends with the 1868 Treaty allowing return to ancestral sacred mountains.',
    contextDetail:
      'Scorched-earth tactics destroyed Diné orchards and flocks in 1863–64. After four years of starvation at Bosque Redondo, Diné leaders Barboncito and Manuelito negotiated their people’s return home.',
  },
  {
    id: 'tl-1899',
    yearSort: 1899,
    dateLabel: '1899–1908',
    title: 'Birsa Munda’s Ulgulan & Chota Nagpur Tenancy Act',
    era: 'Resistance movements',
    region: 'Asia',
    location: 'Chota Nagpur Plateau, India',
    communityName: 'Munda (Horoko)',
    relatedCommunityId: 'munda',
    summary: 'Munda uprising against landlord alienation leads to legal protection of collective Khuntkatti forest land.',
    contextDetail:
      'Though suppressed militarily in 1900, the Ulgulan convinced colonial officials that ignoring Adivasi customary land tenure risked continual revolt—resulting in the 1908 Tenancy Act.',
  },
  {
    id: 'tl-1975',
    yearSort: 1975,
    dateLabel: '1975–1982',
    title: 'Māori Land March & Kōhanga Reo Language Nests',
    era: 'Cultural preservation',
    region: 'Oceania',
    location: 'Aotearoa / New Zealand',
    communityName: 'Māori (Tangata Whenua)',
    relatedCommunityId: 'maori',
    summary: '1,000-km Hikoi under Dame Whina Cooper and grassroots immersion nests spark a global Indigenous language renaissance.',
    contextDetail:
      'In 1975 "Not One More Acre of Māori Land" united iwi nationwide, leading to the Waitangi Tribunal. By 1982, Kōhanga Reo total-immersion preschools reversed generations of language loss.',
  },
  {
    id: 'tl-1992',
    yearSort: 1992,
    dateLabel: '1992–1999',
    title: 'Mabo Decision (Australia) & Creation of Nunavut (Canada)',
    era: 'Contemporary Indigenous movements',
    region: 'Oceania',
    location: 'Australia & Canadian Arctic',
    communityName: 'Torres Strait Islander, Aboriginal & Inuit',
    relatedCommunityId: 'inuit',
    summary: 'High Court overturns terra nullius in Australia (1992); Inuit establish self-governing Nunavut territory (1999).',
    contextDetail:
      'The 1990s marked sweeping legal breakthroughs across Commonwealth settler states as Indigenous litigation and land-claim negotiations dismantled colonial legal fictions.',
  },
  {
    id: 'tl-2007',
    yearSort: 2007,
    dateLabel: '2007–Present',
    title: 'UN Declaration on the Rights of Indigenous Peoples (UNDRIP)',
    era: 'Contemporary Indigenous movements',
    region: 'Europe',
    location: 'United Nations / Global',
    communityName: 'Global Indigenous Coalition (incl. Sámi, San, Haida, Quechua)',
    relatedCommunityId: 'sami',
    summary: 'Adopted by the UN General Assembly in 2007, affirming Free, Prior and Informed Consent (FPIC) and self-determination.',
    contextDetail:
      'Drafted over more than two decades with persistent participation from Indigenous delegates worldwide, UNDRIP sets minimum international standards for survival, dignity, language, and territorial rights.',
  },
];

export const THEN_NOW_STUDIES: ThenNowStudy[] = [
  {
    id: 'wallmapu',
    title: 'Wallmapu: Independent Frontier to Partitioned Republics',
    regionLabel: 'Southern Cone (Chile & Argentina)',
    relatedCommunityId: 'mapuche',
    centerLngLat: [-70.5, -39.5],
    zoomScale: 1350,
    thenLabel: 'c. 1641–1860 · Autonomous Wallmapu (Treaty of Quillín)',
    nowLabel: '21st Century · Chile & Argentina National Borders',
    territorialPolygon: [
      [-73.7, -37.2],
      [-71.2, -37.1],
      [-68.0, -38.3],
      [-65.4, -39.8],
      [-65.0, -42.5],
      [-69.8, -43.2],
      [-73.8, -42.4],
      [-73.9, -39.5],
    ],
    uncertaintyNote:
      'Shaded historical zone reflects approximate pre-1880s spheres of Mapuche lof stewardship across Gulumapu (west) and Puelmapu (east). Pastoralist and seasonal crossings in Patagonia were fluid rather than hard border lines.',
    territorialChange:
      'Under the 1641 Treaty of Quillín and subsequent parlamentos with Spain, Mapuche independence south of the Biobío River was diplomatically recognized for over 240 years.',
    displacementAndMigration:
      'Between 1861 and 1885, Chile’s "Pacification of Araucanía" and Argentina’s "Conquest of the Desert" militarily annexed Wallmapu, confining survivors to fragmented titled reducciones totaling roughly 5% of their former homeland and spurring urban migration to Santiago and Buenos Aires.',
    landRightsAndContinuity:
      'Despite fragmentation and industrial forestry expansion, Mapuche communities sustain ruka traditions, nguillatun ceremonies, Mapudungun schools, and active land restitution efforts.',
  },
  {
    id: 'sapmi',
    title: 'Sápmi: Borderless Reindeer Pastures Across Four States',
    regionLabel: 'Fennoscandia & Kola Peninsula',
    relatedCommunityId: 'sami',
    centerLngLat: [23.5, 68.5],
    zoomScale: 1150,
    thenLabel: 'Pre-1751 · Seasonal Siida Pastoral & Coastal Territories',
    nowLabel: '21st Century · Norway, Sweden, Finland & Russia Borders',
    territorialPolygon: [
      [11.5, 63.0],
      [14.2, 66.8],
      [19.5, 69.8],
      [28.5, 71.0],
      [40.8, 67.8],
      [39.0, 66.0],
      [29.5, 66.2],
      [22.5, 65.3],
      [15.0, 62.6],
    ],
    uncertaintyNote:
      'Sápmi had no internal national borders; siida seasonal ranges expanded and contracted flexibly with lichen growth, coastal fish runs, and snow crust conditions.',
    territorialChange:
      'Modern borders drawn between Denmark-Norway, Sweden-Finland, and Russia gradually bisected traditional migration corridors; the 1852 and 1919 border closures blocked many mountain herders from traditional winter/summer routes.',
    displacementAndMigration:
      'Forced relocations of Karesuando Sámi families in the early 20th century, hydroelectric dams, and state boarding schools disrupted kinship corridors.',
    landRightsAndContinuity:
      'Elected Sámi Parliaments in Norway, Sweden, and Finland, alongside cross-border Sámi Council governance, keep Sápmi unified culturally across four sovereign states.',
  },
  {
    id: 'chota-nagpur',
    title: 'Chota Nagpur & Jharkhand: Khuntkatti Forests to Industrial Belt',
    regionLabel: 'Eastern India Plateau',
    relatedCommunityId: 'munda',
    centerLngLat: [85.3, 23.1],
    zoomScale: 2400,
    thenLabel: 'Pre-1765 · Autonomous Parha & Khuntkatti Forest Villages',
    nowLabel: '21st Century · Jharkhand, Odisha, West Bengal & Chhattisgarh',
    territorialPolygon: [
      [83.4, 24.4],
      [86.8, 24.5],
      [87.5, 22.4],
      [85.8, 21.4],
      [83.6, 21.9],
      [82.9, 23.3],
    ],
    uncertaintyNote:
      'Shaded extent approximates the historical Chota Nagpur plateau and adjoining Santhal Parganas where Munda, Oraon, Ho, and Santhal communities overlapped with non-tribal agriculturalists.',
    territorialChange:
      'Colonial Permanent Settlement (1793) introduced absentee zamindars and private title deeds over communal Khuntkatti land, igniting decades of agrarian revolts culminating in Birsa Munda’s Ulgulan.',
    displacementAndMigration:
      'Coal, iron ore, and bauxite extraction, large dams, and colonial tea-plantation recruitment displaced hundreds of thousands of Adivasi families to Assam and urban centers.',
    landRightsAndContinuity:
      'Protective laws—the Chota Nagpur Tenancy Act (1908), Fifth Schedule, PESA, and the Forest Rights Act (2006)—continue to anchor community forest defense and Jharkhand’s Adivasi identity.',
  },
  {
    id: 'dine-bikeyah',
    title: 'Diné Bikéyah: Sacred Mountains, Long Walk & Reservation Boundaries',
    regionLabel: 'Colorado Plateau, Southwest North America',
    relatedCommunityId: 'dine',
    centerLngLat: [-109.2, 36.1],
    zoomScale: 2000,
    thenLabel: 'Pre-1863 · Traditional Diné Bikéyah Within Four Sacred Mountains',
    nowLabel: '21st Century · Navajo Nation & Tri-State Borders (AZ/NM/UT)',
    territorialPolygon: [
      [-111.7, 35.2],
      [-111.5, 37.2],
      [-108.1, 37.5],
      [-105.5, 37.4],
      [-107.3, 35.1],
      [-109.5, 34.8],
    ],
    uncertaintyNote:
      'Historical Diné pastoral and farming ranges overlapped dynamically with Hopi, Zuni, Ute, and Pueblo neighbors; four sacred peaks define spiritual rather than surveyed cadastral boundaries.',
    territorialChange:
      'The 1868 Treaty of Bosque Redondo established an initial rectangular reservation smaller than ancestral Diné Bikéyah, later expanded through executive orders into the largest tribal land base in the United States.',
    displacementAndMigration:
      'Following the traumatic 1864 Long Walk to Bosque Redondo, survivors walked back to rebuild herds and fields despite later 20th-century checkerboard allotment disputes.',
    landRightsAndContinuity:
      'Today the Navajo Nation exercises sovereign jurisdiction across parts of three U.S. states, operating tribal courts, Diné College, and language immersion programs.',
  },
  {
    id: 'haida-gwaii',
    title: 'Haida Gwaii: Maritime Archipelago to Recognized Title Lands',
    regionLabel: 'Pacific Northwest Coast',
    relatedCommunityId: 'haida',
    centerLngLat: [-132.2, 53.1],
    zoomScale: 2500,
    thenLabel: 'Pre-1850 · Sovereign Haida Villages Across the Entire Archipelago',
    nowLabel: '2024 · Co-Management & Gaayhllxid Rising Tide Title Agreement',
    territorialPolygon: [
      [-133.4, 54.2],
      [-131.5, 54.1],
      [-130.9, 52.1],
      [-132.5, 51.9],
      [-133.6, 53.3],
    ],
    uncertaintyNote:
      'Marine stewardship zones extend into Hecate Strait and Dixon Entrance; southern Alaska (Kaigani Haida) represents an unbroken northern maritime extension.',
    territorialChange:
      'Colonial British Columbia asserted Crown title and compressed Haida residency into small Indian Reserves at Skidegate and Old Massett following devastating 1862 epidemics.',
    displacementAndMigration:
      'Residential schools and potlatch prohibitions (1884–1951) forcibly separated generations from cedar villages, though seasonal harvesting and ocean navigation endured.',
    landRightsAndContinuity:
      'Following the 1985 Athlii Gwaii blockade, the 2024 Haida Title Lands Agreement achieved historic Crown recognition of Haida Aboriginal title across the entire terrestrial archipelago.',
  },
];
