export interface PricingTier {
  id: 'basic' | 'signature' | 'eksklusif';
  name: string;
  badge?: string;
  price: number;
  priceLabel: string;
  tagline: string;
  delivery: string;
  featured?: boolean;
  features: string[];
  ctaText: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface TestimonialItem {
  couple: string;
  city: string;
  themeUsed: string;
  quote: string;
}

export interface ComparisonRow {
  feature: string;
  basic: string;
  signature: string;
  eksklusif: string;
}

export interface AddonItem {
  id: string;
  name: string;
  price: number;
  priceLabel: string;
  description: string;
}

export function formatRupiah(amount: number): string {
  return `Rp${amount.toLocaleString('id-ID')}`;
}

export const BRAND = {
  name: 'TautJanji',
  handle: '@by.tautjanji',
  instagramUrl: 'https://instagram.com/by.tautjanji',
  tiktokUrl: 'https://tiktok.com/@by.tautjanji',
  whatsappNumber: '6281234567890', // Ganti dengan nomor WhatsApp admin Anda
  tagline: 'Undangan Akad & Resepsi yang Punya Cerita',
  shortDescription:
    'Undangan pernikahan digital mobile-first dengan ilustrasi pasangan personal, pilihan tema floral natural & mini-adventure interaktif, loading super ringan di HP tamu.',
  city: 'Indonesia',
  email: 'halo@tautjanji.id',
} as const;

export const MUSIC_TRACKS = [
  { id: 'akustik', label: 'Akustik Lembut — Senja Tenang' },
  { id: 'piano', label: 'Piano Hangat — Janji Pagi' },
  { id: 'gending', label: 'Gending Teduh — Nuansa Adat' },
] as const;

export const ADDONS: AddonItem[] = [
  {
    id: 'custom-domain',
    name: 'Custom Domain (.id / .com)',
    price: 200000,
    priceLabel: '+Rp200.000',
    description: 'Link pribadi eksklusif seperti nama-pasangan.com selama 1 tahun.',
  },
  {
    id: 'qr-checkin',
    name: 'QR E-Ticket Check-in Tamu',
    price: 99000,
    priceLabel: '+Rp99.000',
    description: 'Kartu QR unik otomatis di undangan setiap tamu untuk buku tamu hari-H.',
  },
  {
    id: 'video-reels',
    name: 'Video Undangan Reels / Story (15 dtk)',
    price: 75000,
    priceLabel: '+Rp75.000',
    description: 'Video vertikal siap unggah ke Instagram Story, Reels, & WhatsApp Status.',
  },
  {
    id: 'extra-ilustrasi',
    name: 'Tambahan Ilustrasi Love Story',
    price: 60000,
    priceLabel: '+Rp60.000',
    description: '1 ilustrasi momen tambahan khusus untuk galeri atau panel cerita cinta.',
  },
];

export const HIGHLIGHTS = [
  {
    title: 'Loading Kilat di HP Tamu',
    detail: 'Dirancang khusus layar ponsel. Ringan dibuka meski di jaringan 4G biasa.',
  },
  {
    title: 'Ilustrasi & Floral Editorial',
    detail: 'Foto kasual atau prewedding diubah jadi ilustrasi cat air, adat, hingga karakter animasi.',
  },
  {
    title: 'Nama Tamu Massal + WA',
    detail: 'Satu link undangan bisa menyapa ratusan tamu satu per satu lewat alat bantu gratis kami.',
  },
] as const;

export const ORDER_STEPS = [
  {
    step: '01',
    title: 'Pilih Tema & Coba Demo',
    description:
      'Buka demo interaktif langsung dari HP tanpa daftar. Tes nama pasanganmu atau coba mainkan mini-adventure.',
  },
  {
    step: '02',
    title: 'Kirim Data & Foto via WhatsApp',
    description:
      'Isi formulir singkat atau kirim detail akad, resepsi, dan foto terbaikmu. Tim kami bantu rapikan semuanya.',
  },
  {
    step: '03',
    title: 'Preview, Revisi, Siap Sebar',
    description:
      'Dalam 24 jam tautan undanganmu siap ditinjau. Revisi santai sampai pas, lalu sebar cepat pakai Generator Link Tamu.',
  },
] as const;

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'basic',
    name: 'Basic',
    price: 79000,
    priceLabel: 'Rp79.000',
    tagline: 'Rapi, ringan, dan lengkap untuk langsung sebar.',
    delivery: 'Selesai dalam 12–24 jam',
    features: [
      'Pilihan tema floral & adat katalog (tanpa ilustrasi kustom)',
      'Nama tamu personal tanpa batas',
      'Detail Akad & Resepsi + Google Maps',
      'Hitung mundur & simpan ke kalender',
      'RSVP & buku tamu langsung di web',
      'Amplop digital (salin rekening 1 tap)',
      'Masa aktif 6 bulan + 1x revisi ringan',
    ],
    ctaText: 'Pilih Paket Basic',
  },
  {
    id: 'signature',
    name: 'Signature Ilustrasi',
    badge: 'Paling Diminati',
    price: 179000,
    priceLabel: 'Rp179.000',
    tagline: 'Pembeda utama TautJanji: ilustrasi pasangan personal yang hangat.',
    delivery: 'Selesai dalam 24–48 jam',
    featured: true,
    features: [
      'Semua fitur paket Basic',
      '1 ilustrasi sampul pasangan kustom (Cat Air / Adat / Karakter AI)',
      'Bagian Cerita Cinta (Love Story) & Galeri Momen',
      'Musik latar instrumental dengan kontrol halus',
      'Akses Generator Link Tamu Massal + template chat WA',
      'Masa aktif 1 tahun + 2x revisi',
    ],
    ctaText: 'Pilih Signature Ilustrasi',
  },
  {
    id: 'eksklusif',
    name: 'Eksklusif & Interaktif',
    badge: 'Bisa Mini-Game',
    price: 349000,
    priceLabel: 'Rp349.000',
    tagline: 'Termasuk tema Mini-Adventure "Jalan-Jalan ke Pelaminan" & ilustrasi kustom penuh.',
    delivery: 'Prioritas 2–3 hari kerja',
    features: [
      'Semua fitur paket Signature Ilustrasi',
      'Opsi Mini-Adventure Interaktif ("Jalan-Jalan ke Pelaminan")',
      'Hingga 3 ilustrasi kustom (Sampul + Galeri/Momen)',
      'Penyesuaian palet warna sesuai busana/dekorasi',
      'Masa aktif selamanya + revisi fleksibel sampai hari H',
    ],
    ctaText: 'Pilih Paket Eksklusif',
  },
];

export const PACKAGE_COMPARISON: ComparisonRow[] = [
  { feature: 'Jumlah Tema & Palet Editorial', basic: '8 Tema', signature: '8 Tema', eksklusif: '8 Tema + Custom Warna' },
  { feature: 'Ilustrasi Pasangan Kustom', basic: '—', signature: '1 Sampul', eksklusif: 'Hingga 3 Ilustrasi' },
  { feature: 'Galeri Momen & Love Story', basic: '—', signature: 'Termasuk', eksklusif: 'Termasuk' },
  { feature: 'Mini-Adventure Interaktif', basic: '—', signature: 'Add-on', eksklusif: 'Termasuk' },
  { feature: 'Generator Link Tamu Massal', basic: 'Termasuk', signature: 'Termasuk', eksklusif: 'Termasuk' },
  { feature: 'Masa Aktif Undangan', basic: '6 Bulan', signature: '1 Tahun', eksklusif: 'Selamanya' },
  { feature: 'Kuota Revisi Data & Detail', basic: '1x', signature: '2x', eksklusif: 'Fleksibel s/d Hari H' },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    couple: 'Nadia & Raka',
    city: 'Bandung',
    themeUsed: 'Sekar Botanica · Signature',
    quote:
      'Banyak saudara yang kira ilustrasi sampulnya dilukis manual. Dibuka dari WA orang tua juga langsung kebaca jelas dan nggak lemot.',
  },
  {
    couple: 'Sekar & Bagas',
    city: 'Yogyakarta',
    themeUsed: 'Gunungan Warm · Signature',
    quote:
      'Nuansa Jawa-nya tetap terasa sakral tapi bersih, nggak rame berlebihan. Fitur generator link tamunya ngebantu banget pas sebar ke 200 kontak.',
  },
  {
    couple: 'Senja & Langit',
    city: 'Jakarta Selatan',
    themeUsed: 'Langkah Berdua · Eksklusif',
    quote:
      'Teman-teman kantor pada screen-record mini game jalan-jalan ke pelaminannya terus masukin IG Story! Beda banget dari undangan biasa.',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Bagaimana cara mengubah nama tamu di link undangan?',
    answer:
      'Setiap undangan mendukung parameter ?to=Nama+Tamu. Kamu juga bisa langsung pakai halaman Generator Link Tamu (/alat-tamu) — cukup paste daftar nama tamu, pilih gaya sapaan Islami/Formal/Santai, lalu kirim ke WhatsApp 1 tap.',
  },
  {
    question: 'Kalau belum punya foto prewedding, apakah tetap bisa pakai ilustrasi?',
    answer:
      'Bisa banget. Cukup kirim foto kasual berdua (atau foto terpisah yang jelas wajahnya), lalu sebutkan busana akad/adat yang diinginkan — tim kami buatkan ilustrasinya agar tetap serasi dan sopan.',
  },
  {
    question: 'Apakah tamu orang tua bakal bingung kalau pakai tema Mini-Adventure?',
    answer:
      'Tidak sama sekali. Di tema Langkah Berdua, selalu ada tombol "Lewati ↓" yang langsung melompat ke jadwal Akad & Resepsi, jadi tamu yang buru-buru atau orang tua tetap nyaman.',
  },
  {
    question: 'Apakah tamu perlu menginstal aplikasi atau login untuk mengisi RSVP?',
    answer:
      'Tidak perlu. Tamu cukup klik link dari WhatsApp, undangan langsung terbuka ringan di browser HP, dan tamu bisa langsung menulis ucapan serta konfirmasi kehadiran di tempat.',
  },
  {
    question: 'Apakah ada fitur Amplop Digital / Kado Cashless?',
    answer:
      'Ada di semua paket. Tamu bisa menyalin nomor rekening bank atau e-wallet (BCA, Mandiri, BRI, BSI, GoPay, OVO, Dana) cukup dengan satu sentuhan tanpa perlu mengetik ulang.',
  },
];

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
