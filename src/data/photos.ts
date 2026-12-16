import type { CitySlug } from './content';

export type PhotoInfo = {
  file: string;
  title: string;
  alt: string;
  author: string;
  authorUrl?: string;
  bank: 'Pexels' | 'Unsplash';
  sourceUrl: string;
  licenseUrl: string;
  usedIn: string;
  width: number;
  height: number;
};

const pexelsLicense = 'https://www.pexels.com/license/';
const unsplashLicense = 'https://unsplash.com/license';

export const cityPhotos: Record<CitySlug, PhotoInfo> = {
  'sao-paulo': {
    file: '/images/fotos/sao-paulo.webp',
    title: 'MASP e Avenida Paulista',
    alt: 'Vista do MASP e da Avenida Paulista em São Paulo',
    author: 'fabianoshow4',
    bank: 'Pexels',
    sourceUrl: 'https://www.pexels.com/photo/street-near-museum-of-art-in-sao-paulo-16984038/',
    licenseUrl: pexelsLicense,
    usedIn: 'Guia de São Paulo',
    width: 1200,
    height: 900,
  },
  'rio-de-janeiro': {
    file: '/images/fotos/rio-de-janeiro.webp',
    title: 'Pátio do Parque Lage',
    alt: 'Pátio, espelho d’água e montanhas do Parque Lage no Rio de Janeiro',
    author: 'Jonathan Borba',
    bank: 'Pexels',
    sourceUrl: 'https://www.pexels.com/photo/a-restaurant-with-a-pool-13143224/',
    licenseUrl: pexelsLicense,
    usedIn: 'Guia do Rio de Janeiro',
    width: 1200,
    height: 900,
  },
  'belo-horizonte': {
    file: '/images/fotos/belo-horizonte.webp',
    title: 'Igreja de São Francisco de Assis',
    alt: 'Fachada azulejada da Igreja de São Francisco de Assis na Pampulha, em Belo Horizonte',
    author: 'Jerson Martins',
    bank: 'Pexels',
    sourceUrl: 'https://www.pexels.com/photo/church-of-sao-francisco-de-assis-at-sunset-32163516/',
    licenseUrl: pexelsLicense,
    usedIn: 'Guia de Belo Horizonte',
    width: 1200,
    height: 900,
  },
  curitiba: {
    file: '/images/fotos/curitiba.webp',
    title: 'Estufa do Jardim Botânico',
    alt: 'Estufa de vidro e jardins do Jardim Botânico de Curitiba',
    author: 'Romeo Boalog',
    bank: 'Pexels',
    sourceUrl: 'https://www.pexels.com/photo/botanical-garden-glasshouse-in-curitiba-brazil-36926685/',
    licenseUrl: pexelsLicense,
    usedIn: 'Guia de Curitiba',
    width: 1200,
    height: 900,
  },
};

export const lifestylePhotos = {
  hero: {
    file: '/images/fotos/casal-cafe.webp',
    title: 'Conversa durante um café',
    alt: 'Duas mulheres conversando e sorrindo durante um café',
    author: 'Brooke Cagle',
    authorUrl: 'https://unsplash.com/@brookecagle',
    bank: 'Unsplash',
    sourceUrl: 'https://unsplash.com/pt-br/fotografias/um-casal-de-mulheres-sentadas-em-uma-mesa-de-madeira-tSyU-mWc010',
    licenseUrl: unsplashLicense,
    usedIn: 'Hero da página inicial',
    width: 1000,
    height: 1200,
  },
  conversa: {
    file: '/images/fotos/encontro-cafe.webp',
    title: 'Encontro em um café ao ar livre',
    alt: 'Pessoa sorrindo durante uma conversa em um café',
    author: 'Vitaly Gariev',
    authorUrl: 'https://unsplash.com/@silverkblack',
    bank: 'Unsplash',
    sourceUrl: 'https://unsplash.com/pt-br/fotografias/duas-pessoas-desfrutando-de-cafe-em-um-cafe-ao-ar-livre-dTLIHSWyhmc',
    licenseUrl: unsplashLicense,
    usedIn: 'Artigo sobre como puxar conversa',
    width: 1400,
    height: 1000,
  },
} satisfies Record<string, PhotoInfo>;

export const photoCredits: PhotoInfo[] = [
  lifestylePhotos.hero,
  ...Object.values(cityPhotos),
  lifestylePhotos.conversa,
];
