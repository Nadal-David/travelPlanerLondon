// Images d’illustration, indépendantes des notes et des horaires.
// Les fichiers Pexels sont servis en plusieurs tailles pour limiter le poids sur mobile.
const photos = {
  westminster: {
    id: '31083018', place: 'Westminster',
    alt: 'Big Ben et Westminster Bridge dans la lumière du soir',
    author: 'Hasan Lütfü Örsdemir',
    source: 'https://www.pexels.com/photo/big-ben-at-sunset-in-london-uk-31083018/',
    fallback: 'assets/london.svg',
  },
  covent: {
    id: '29596676', place: 'Covent Garden',
    alt: 'Décorations de Noël sous les halles de Covent Garden',
    author: 'Can Falabella',
    source: 'https://www.pexels.com/photo/festive-holiday-scene-at-covent-garden-market-29596676/',
    fallback: 'assets/winter.svg',
  },
  carnaby: {
    id: '14195026', place: 'Carnaby Street',
    alt: 'Carnaby Street et ses lumières au-dessus de la rue',
    author: 'Matteo Angeloni',
    source: 'https://www.pexels.com/photo/people-walking-on-carnaby-street-between-old-concrete-buildings-14195026/',
    fallback: 'assets/london.svg',
  },
  chinatown: {
    id: '30675919', place: 'Chinatown',
    alt: 'Lanternes rouges dans les rues de Chinatown à la tombée du jour',
    author: 'Nathan J Hilton',
    source: 'https://www.pexels.com/photo/vibrant-lanterns-in-london-s-chinatown-at-twilight-30675919/',
    fallback: 'assets/london.svg',
  },
  camden: {
    id: '18729221', place: 'Camden Lock',
    alt: 'Façades en brique et passage du marché de Camden Lock',
    author: 'AXP Photography',
    source: 'https://www.pexels.com/photo/camden-lock-market-in-london-18729221/',
    fallback: 'assets/primrose.svg',
  },
  winter: {
    place: 'Winter Wonderland',
    url: 'https://upload.wikimedia.org/wikipedia/commons/f/fa/Winter_Wonderland%2C_Hyde_Park%2C_London_W1_-_geograph.org.uk_-_1104230.jpg',
    alt: 'Lumières et manèges de Winter Wonderland à Hyde Park',
    author: 'Christine Matthews',
    source: 'https://commons.wikimedia.org/wiki/File:Winter_Wonderland,_Hyde_Park,_London_W1_-_geograph.org.uk_-_1104230.jpg',
    license: 'CC BY-SA 2.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/',
    fallback: 'assets/winter.svg',
  },
  tower: {
    id: '28336603', place: 'Tower Bridge',
    alt: 'Tower Bridge et la Tamise sous un ciel de fin de journée',
    author: 'Rajeev Singh',
    source: 'https://www.pexels.com/photo/the-tower-bridge-28336603/',
    fallback: 'assets/tower-bridge.svg',
  },
  borough: {
    id: '308376', place: 'Borough Market',
    alt: 'Échoppes et promeneurs à Borough Market',
    author: 'Dom J',
    source: 'https://www.pexels.com/photo/people-on-borough-market-308376/',
    fallback: 'assets/london.svg',
  },
};
const dayPhotos = ['westminster', 'carnaby', 'camden', 'tower'];
const stepPhotos = {
  '0-Déjeuner à Covent Garden': 'covent',
  '1-Chinatown, Soho, Carnaby': 'chinatown',
  '2-Winter Wonderland': 'winter',
  '3-Borough Market': 'borough',
};
