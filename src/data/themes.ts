export type ThemeCategory = 'fotografi' | 'floral' | 'adat' | 'animasi' | 'interaktif';

export interface ThemeTokens {
  bg: string;
  bgSoft: string;
  surface: string;
  text: string;
  muted: string;
  accent: string;
  accentText: string;
  accentSoft: string;
  border: string;
  ornament: string;
}

export interface ThemeMeta {
  slug: string;
  name: string;
  subtitle: string;
  category: ThemeCategory;
  categoryLabel: string;
  layoutStyle?: 'illustrated' | 'matboard';
  highlightBadge?: string;
  hasAdventure?: boolean;
  bestFor: string;
  startingPrice: string;
  recommendedTier: 'basic' | 'signature' | 'eksklusif';
  coverImage: string;
  ogImage: string;
  imagePosition: string;
  demoCouple: string;
  tokens: ThemeTokens;
}

export const THEMES: ThemeMeta[] = [
  {
    slug: 'surya-kinfolk',
    name: 'Surya Kinfolk',
    subtitle: 'Fotografi Editorial & Bingkai Kertas Katun',
    category: 'fotografi',
    categoryLabel: 'Fotografi Asli',
    layoutStyle: 'matboard',
    highlightBadge: 'Foto Asli',
    bestFor: 'Pasangan dengan foto prewedding outdoor hangat bergaya majalah',
    startingPrice: 'Mulai Rp79.000',
    recommendedTier: 'basic',
    coverImage: '/images/theme-surya-kinfolk.webp',
    ogImage: '/og/theme-surya-kinfolk.jpg',
    imagePosition: 'center top',
    demoCouple: 'Laras & Dimas',
    tokens: {
      bg: '#FAF8F4',
      bgSoft: '#F1EDE6',
      surface: '#FFFFFF',
      text: '#23211E',
      muted: '#69625A',
      accent: '#4F5E4B',
      accentText: '#FAF8F4',
      accentSoft: '#EBF0E9',
      border: '#E5DDD0',
      ornament: '#9E7358',
    },
  },
  {
    slug: 'monokrom-abadi',
    name: 'Monokrom Abadi',
    subtitle: 'Fotografi Hitam-Putih Klasik & Matboard',
    category: 'fotografi',
    categoryLabel: 'Fotografi Asli',
    layoutStyle: 'matboard',
    highlightBadge: 'Timeless',
    bestFor: 'Pasangan yang menyukai foto hitam-putih minimalis, tenang, dan berkelas',
    startingPrice: 'Mulai Rp79.000',
    recommendedTier: 'basic',
    coverImage: '/images/theme-monokrom-abadi.webp',
    ogImage: '/og/theme-monokrom-abadi.jpg',
    imagePosition: 'center center',
    demoCouple: 'Clara & Adrian',
    tokens: {
      bg: '#F7F6F3',
      bgSoft: '#ECEAE5',
      surface: '#FFFFFF',
      text: '#1C1B19',
      muted: '#63605B',
      accent: '#23201C',
      accentText: '#FAF9F6',
      accentSoft: '#EAE8E4',
      border: '#DEDBD4',
      ornament: '#7A756D',
    },
  },
  {
    slug: 'sekar-botanica',
    name: 'Sekar Botanica',
    subtitle: 'Floral Watercolor Editorial',
    category: 'floral',
    categoryLabel: 'Floral Watercolor',
    layoutStyle: 'illustrated',
    highlightBadge: 'Terlaris',
    bestFor: 'Akad & resepsi intimate, garden, rustic hangat',
    startingPrice: 'Mulai Rp79.000',
    recommendedTier: 'signature',
    coverImage: '/images/theme-sekar-botanica.webp',
    ogImage: '/og/theme-sekar-botanica.jpg',
    imagePosition: 'center bottom',
    demoCouple: 'Nadia & Raka',
    tokens: {
      bg: '#FAF6F0',
      bgSoft: '#F3ECE2',
      surface: '#FFFDF9',
      text: '#2B2723',
      muted: '#6D645B',
      accent: '#5B6D57',
      accentText: '#FAF7F2',
      accentSoft: '#EAEFE8',
      border: '#E4DACD',
      ornament: '#B67761',
    },
  },
  {
    slug: 'taman-melati',
    name: 'Taman Melati',
    subtitle: 'White Botanical & Olive Minimalis',
    category: 'floral',
    categoryLabel: 'Floral Natural',
    layoutStyle: 'illustrated',
    bestFor: 'Akad serba putih bersih, masjid, resepsi elegan tenang',
    startingPrice: 'Mulai Rp79.000',
    recommendedTier: 'signature',
    coverImage: '/images/theme-taman-melati.webp',
    ogImage: '/og/theme-taman-melati.jpg',
    imagePosition: 'center bottom',
    demoCouple: 'Zahra & Iqbal',
    tokens: {
      bg: '#FAF9F6',
      bgSoft: '#F1F0EA',
      surface: '#FFFFFF',
      text: '#252623',
      muted: '#656960',
      accent: '#586A50',
      accentText: '#FAF9F6',
      accentSoft: '#EBF0E8',
      border: '#E3E2D8',
      ornament: '#86947A',
    },
  },
  {
    slug: 'lembayung-senja',
    name: 'Lembayung Senja',
    subtitle: 'Rustic Terracotta & Dried Pampas',
    category: 'floral',
    categoryLabel: 'Floral Rustic',
    layoutStyle: 'illustrated',
    bestFor: 'Outdoor sore hari, boho natural, earth-tone hangat',
    startingPrice: 'Mulai Rp79.000',
    recommendedTier: 'signature',
    coverImage: '/images/theme-lembayung-senja.webp',
    ogImage: '/og/theme-lembayung-senja.jpg',
    imagePosition: 'center bottom',
    demoCouple: 'Kirana & Bima',
    tokens: {
      bg: '#FAF4EC',
      bgSoft: '#F2E7D8',
      surface: '#FFFDF9',
      text: '#2E231D',
      muted: '#735F53',
      accent: '#A25B43',
      accentText: '#FDF9F3',
      accentSoft: '#F5E7E1',
      border: '#E5D6C5',
      ornament: '#C07A5B',
    },
  },
  {
    slug: 'gunungan-warm',
    name: 'Gunungan Warm',
    subtitle: 'Adat Jawa Modern & Melati',
    category: 'adat',
    categoryLabel: 'Adat Modern',
    layoutStyle: 'illustrated',
    bestFor: 'Pernikahan adat Jawa, keraton modern, keluarga besar',
    startingPrice: 'Mulai Rp79.000',
    recommendedTier: 'signature',
    coverImage: '/images/theme-gunungan-warm.webp',
    ogImage: '/og/theme-gunungan-warm.jpg',
    imagePosition: 'center bottom',
    demoCouple: 'Sekar & Bagas',
    tokens: {
      bg: '#F7F1E7',
      bgSoft: '#EFE5D6',
      surface: '#FCF9F3',
      text: '#2D211A',
      muted: '#6E5A4C',
      accent: '#8E4A35',
      accentText: '#FDF8F2',
      accentSoft: '#F4E6DF',
      border: '#DFCEBA',
      ornament: '#B38D4F',
    },
  },
  {
    slug: 'kisah-animasi',
    name: 'Kisah Animasi',
    subtitle: 'Ilustrasi Karakter Storybook AI',
    category: 'animasi',
    categoryLabel: 'Ilustrasi AI',
    layoutStyle: 'illustrated',
    bestFor: 'Pasangan muda yang ingin tampil hangat, beda & personal',
    startingPrice: 'Mulai Rp179.000',
    recommendedTier: 'signature',
    coverImage: '/images/theme-kisah-animasi.webp',
    ogImage: '/og/theme-kisah-animasi.jpg',
    imagePosition: 'center bottom',
    demoCouple: 'Alya & Farhan',
    tokens: {
      bg: '#F9F5EC',
      bgSoft: '#F1EAD9',
      surface: '#FFFDF8',
      text: '#272622',
      muted: '#666258',
      accent: '#546B53',
      accentText: '#FAF8F2',
      accentSoft: '#E8EFE7',
      border: '#E2D9C6',
      ornament: '#C98A63',
    },
  },
  {
    slug: 'langkah-berdua',
    name: 'Langkah Berdua',
    subtitle: 'Storybook + Mini-Adventure Interaktif',
    category: 'interaktif',
    categoryLabel: 'Mini-Adventure',
    layoutStyle: 'illustrated',
    highlightBadge: 'Ada Mini-Game',
    hasAdventure: true,
    bestFor: 'Pasangan kreatif yang ingin tamu bermain game jalan-jalan menuju pelaminan',
    startingPrice: 'Mulai Rp349.000',
    recommendedTier: 'eksklusif',
    coverImage: '/images/theme-langkah-berdua.webp',
    ogImage: '/og/theme-langkah-berdua.jpg',
    imagePosition: 'center bottom',
    demoCouple: 'Senja & Langit',
    tokens: {
      bg: '#FBF7EE',
      bgSoft: '#F2EBD9',
      surface: '#FFFDF8',
      text: '#28241F',
      muted: '#6B6358',
      accent: '#556C54',
      accentText: '#FBF8F1',
      accentSoft: '#E8EFE7',
      border: '#E4D9C5',
      ornament: '#C6825C',
    },
  },
];

export function getThemeBySlug(slug: string): ThemeMeta | undefined {
  return THEMES.find((theme) => theme.slug === slug);
}
