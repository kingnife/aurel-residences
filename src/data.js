export const BRAND = 'AUREL';
export const BRAND_LOWER = 'aurel';
export const LOCATION = 'Abuja, Nigeria';
export const CITY = 'Abuja';
export const COUNTRY = 'Nigeria';
export const TERRAIN = '580 m ASL — Guzape & Katampe Hills';
export const EMAIL = 'studio@aurel.estate';
export const PHONE = '+234 806 000 5800';
export const ADDRESS = 'The Ridge Gallery, 14 Katampe Extension, Abuja';

const unsplash = (id, width = 2200) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${width}&q=85`;

export const IMG = {
  hero: unsplash('1698994705178-d244d73ea573', 2600),
  introDetail: unsplash('1787228770216-669baf984e87', 900),
  featureElevation: unsplash('1788882213913-ae3b944e70a7', 2200),
  spacesBanner: unsplash('1782392429107-fd725ad8d10a', 2600),
  mapTerrain: unsplash('1714407930579-c0748c27ea7e', 2200),
  consultation: unsplash('1793365637235-111e922a8568', 1800),
  completed: unsplash('1782890811564-9332ec0eb8be', 1600),
  constructionAerial: unsplash('1723107638747-d874826f99f7', 1600),
  constructionFrame: unsplash('1673978483073-f6e8e5b086c1', 1600),
  constructionDusk: unsplash('1608619769165-25647672335f', 1600),
};

export const NAV_LINKS = [
  { label: 'ABOUT', href: '#about' },
  { label: 'FEATURES', href: '#features' },
  { label: 'RESIDENCES', href: '#residences' },
  { label: 'LOCATION', href: '#location' },
];

export const GALLERY = [
  {
    id: '01',
    title: 'The Ridge House',
    location: 'Guzape / Plot 04',
    year: '2025',
    image: unsplash('1643659661211-db38e03c279f', 1300),
    alt: 'Minimal white concrete residence with a deep shaded portal and warm timber screen.',
  },
  {
    id: '02',
    title: 'Window Study',
    location: 'Katampe / East Elevation',
    year: '2024',
    image: unsplash('1614595737476-42487331b8a1', 1300),
    alt: 'Close view of board-formed concrete and warm timber shutters on a modern residence.',
  },
  {
    id: '03',
    title: 'The Long Terrace',
    location: 'Guzape / Phase II',
    year: '2026',
    image: unsplash('1782890811564-9332ec0eb8be', 1600),
    alt: 'Low horizontal concrete villa with a long terrace set into a grassy landscape.',
  },
];

export const FEATURES = [
  {
    number: '01',
    icon: 'shield',
    title: 'PURE ISOLATION',
    copy: 'Set beyond the final ridge line, every approach is deliberate. No overlooked terraces. No borrowed noise.',
    position: 'left-bottom',
  },
  {
    number: '02',
    icon: 'layers',
    title: 'HIDDEN HUBS',
    copy: 'Service cores, dry kitchens and private studies disappear into the concrete mass. Daily life stays out of view.',
    position: 'left-middle',
  },
  {
    number: '03',
    icon: 'bell',
    title: 'SILENT SERVICE',
    copy: 'Concealed parking, staff circulation and deliveries move on their own discreet layer beneath the residence.',
    position: 'right-top',
  },
  {
    number: '04',
    icon: 'mountain',
    title: 'RAW DURABILITY',
    copy: 'Board-formed concrete, local hardwood and blackened steel are chosen to weather, not resist, the terrain.',
    position: 'right-bottom',
  },
];

export const URBAN_SLIDES = [
  {
    title: 'The Grove',
    kicker: 'PROVISION / 01',
    detail: 'Organic grocer & slow-food counter',
    image: unsplash('1721222201286-cd139caa1dfe', 2000),
    alt: 'A long minimalist pavilion opening onto a planted courtyard and lounge.',
  },
  {
    title: 'The Still Room',
    kicker: 'RESTORE / 02',
    detail: 'Bathhouse, sauna & movement studio',
    image: unsplash('1600573472550-8090b5e0745e', 2000),
    alt: 'Glass-walled private bathhouse and pool with dark stone floors and timber ceiling.',
  },
  {
    title: 'The Quiet Desk',
    kicker: 'WORK / 03',
    detail: 'Executive lounge & meeting suites',
    image: unsplash('1600607687939-ce8a6c25118c', 2000),
    alt: 'Dark timber and stone executive lounge with a full-height glazed wall.',
  },
];

export const RESIDENCES = [
  {
    id: 'orbit',
    name: 'ORBIT',
    image: unsplash('1774551351897-c64cd76a7c22', 1600),
    alt: 'Moody charcoal lounge with bronze artwork, sculptural pendant lighting and deep black seating.',
    copy: 'Cantilevered living above the tree canopy. Blackened oak, honed basalt, 4.8-metre glass.',
    area: '480 m²',
    beds: '4 bedrooms',
    orientation: 'West / Valley',
  },
  {
    id: 'matrix',
    name: 'MATRIX',
    image: unsplash('1600607687939-ce8a6c25118c', 1600),
    alt: 'Warm modern living room with oak floors, dark stone and full-height sliding glass.',
    copy: 'Board-formed concrete wrapped around a shaded courtyard. Brass, oak and filtered light.',
    area: '612 m²',
    beds: '5 bedrooms',
    orientation: 'South / Ridge',
  },
  {
    id: 'horizon',
    name: 'HORIZON',
    image: unsplash('1772411650649-f88111bcb8a5', 1600),
    alt: 'A dark, warm living room looking through a panoramic window onto a lake at sunset.',
    copy: 'A single horizontal volume facing the ridge. Frameless glass, limestone, private infinity edge.',
    area: '540 m²',
    beds: '4 bedrooms',
    orientation: 'North / Lake',
  },
  {
    id: 'vantage',
    name: 'VANTAGE',
    image: unsplash('1721932423849-e9033192b190', 1600),
    alt: 'Minimal living space with pale stone, timber and full-height windows onto trees.',
    copy: 'A glass pavilion suspended over the valley. Recessed lounge, private court, morning light.',
    area: '725 m²',
    beds: '5 bedrooms',
    orientation: 'East / Sunrise',
  },
];

export const UNITS = [
  {
    id: 'orbit',
    name: 'ORBIT',
    location: 'Guzape',
    zone: 'Guzape Ridge',
    landscape: 'Hillside',
    elevation: 612,
    privacy: 'Ultra-private',
    area: '480 m²',
    beds: '4',
    image: unsplash('1774551351897-c64cd76a7c22', 700),
    x: 27,
    y: 35,
    index: '01',
  },
  {
    id: 'matrix',
    name: 'MATRIX',
    location: 'Katampe',
    zone: 'Katampe Rise',
    landscape: 'Ridge',
    elevation: 580,
    privacy: 'Secluded',
    area: '612 m²',
    beds: '5',
    image: unsplash('1600607687939-ce8a6c25118c', 700),
    x: 55,
    y: 48,
    index: '02',
  },
  {
    id: 'horizon',
    name: 'HORIZON',
    location: 'Guzape',
    zone: 'Guzape North',
    landscape: 'Ridge',
    elevation: 635,
    privacy: 'Ultra-private',
    area: '540 m²',
    beds: '4',
    image: unsplash('1772411650649-f88111bcb8a5', 700),
    x: 44,
    y: 24,
    index: '03',
  },
  {
    id: 'vantage',
    name: 'VANTAGE',
    location: 'Asokoro',
    zone: 'Asokoro Valley',
    landscape: 'Valley',
    elevation: 476,
    privacy: 'Secluded',
    area: '725 m²',
    beds: '5',
    image: unsplash('1721932423849-e9033192b190', 700),
    x: 72,
    y: 64,
    index: '04',
  },
  {
    id: 'terra',
    name: 'TERRA',
    location: 'Katampe',
    zone: 'Katampe Hollow',
    landscape: 'Valley',
    elevation: 522,
    privacy: 'Secluded',
    area: '505 m²',
    beds: '4',
    image: unsplash('1649083048770-82e8ffd80431', 700),
    x: 64,
    y: 76,
    index: '05',
  },
];

export const FILTERS = {
  location: ['All locations', 'Guzape', 'Katampe', 'Asokoro'],
  landscape: ['All terrain', 'Hillside', 'Ridge', 'Valley'],
  elevation: ['All elevations', 'Below 500 m', '500–600 m', 'Above 600 m'],
  privacy: ['All tiers', 'Secluded', 'Ultra-private'],
};

export const PHASES = [
  {
    id: '01',
    title: 'Terrain & Foundation',
    season: 'Q1 2025',
    progress: 100,
    status: 'COMPLETE',
    copy: 'Rock anchored, cut and poured. The hillside now carries a 1.8-metre concrete raft engineered to disappear into the terrain.',
    image: IMG.constructionAerial,
    alt: 'Aerial view of a concrete residential foundation under construction surrounded by earth and crane.',
  },
  {
    id: '02',
    title: 'Structural Frame',
    season: 'Q3 2025',
    progress: 78,
    status: 'IN PROGRESS',
    copy: 'The primary frame is risen. Three cantilevered volumes now reach eleven metres beyond the ridge without a visible column.',
    image: IMG.constructionFrame,
    alt: 'Unfinished concrete structural frame with timber formwork and exposed columns.',
  },
  {
    id: '03',
    title: 'Envelope & Glazing',
    season: 'Q1 2026',
    progress: 46,
    status: 'UNDERWAY',
    copy: 'Board-formed walls are being sealed and frameless glazing is being set. The residence is beginning to hold the horizon.',
    image: IMG.constructionDusk,
    alt: 'Concrete residence under construction against a dramatic pink and orange dusk sky.',
  },
  {
    id: '04',
    title: 'Finishes & Landscape',
    season: 'Q4 2026',
    progress: 12,
    status: 'PREPARING',
    copy: 'Oak joinery, limestone floors and the sunken gardens are next. The final layer will soften every hard edge.',
    image: IMG.completed,
    alt: 'Completed low concrete villa surrounded by grasses and mature trees.',
  },
];