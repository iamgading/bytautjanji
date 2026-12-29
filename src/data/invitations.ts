export interface PersonProfile {
  shortName: string;
  fullName: string;
  childOrder: string;
  parents: string;
  instagram?: string;
}

export interface EventSchedule {
  label: string;
  dayDate: string;
  timeRange: string;
  venueName: string;
  venueAddress: string;
  mapsUrl: string;
  calendarStart: string;
  calendarEnd: string;
}

export interface LoveStoryItem {
  year: string;
  title: string;
  story: string;
}

export interface GalleryItem {
  image: string;
  caption: string;
  aspect?: 'portrait' | 'square';
}

export interface GiftAccount {
  bankName: string;
  accountNumber: string;
  accountHolder: string;
  type: 'bank' | 'ewallet';
}

export interface GuestWish {
  id: string;
  name: string;
  attendance: 'Hadir' | 'Belum Pasti' | 'Berhalangan';
  guests: number;
  message: string;
  createdAt: string;
}

export interface DressCodeInfo {
  title: string;
  palette: { name: string; hex: string }[];
  note: string;
}

export interface LiveStreamInfo {
  platform: string;
  timeLabel: string;
  url: string;
}

export interface InvitationData {
  slug: string;
  themeSlug: string;
  coverLabel: string;
  coupleDisplay: string;
  weddingDateISO: string;
  weddingDateLabel: string;
  cityLabel: string;
  musicTitle: string;
  hasAdventure?: boolean;
  enableQrPass?: boolean;
  dressCode?: DressCodeInfo;
  liveStream?: LiveStreamInfo;
  turutMengundang?: string[];
  greetingTitle: string;
  greetingBody: string;
  quoteText: string;
  quoteSource: string;
  bride: PersonProfile;
  groom: PersonProfile;
  events: EventSchedule[];
  loveStory: LoveStoryItem[];
  gallery: GalleryItem[];
  gifts: GiftAccount[];
  giftAddress?: string;
  initialWishes: GuestWish[];
  closingNote: string;
}

export const DEMO_INVITATIONS: InvitationData[] = [
  {
    slug: 'surya-kinfolk',
    themeSlug: 'surya-kinfolk',
    coverLabel: 'Undangan Pernikahan',
    coupleDisplay: 'Laras & Dimas',
    weddingDateISO: '2027-02-28T09:00:00+07:00',
    weddingDateLabel: 'Minggu, 28 Februari 2027',
    cityLabel: 'Jakarta Selatan',
    musicTitle: 'Akustik Lembut — Senja Tenang',
    dressCode: {
      title: 'Warm Linen & Olive',
      palette: [
        { name: 'Cotton White', hex: '#F6F3ED' },
        { name: 'Warm Taupe', hex: '#C6B7A4' },
        { name: 'Sage Olive', hex: '#5D6E59' },
        { name: 'Espresso', hex: '#3D352E' },
      ],
      note: 'Kenakan busana semi-formal bernuansa hangat & alami untuk suasana garden siang hari.',
    },
    turutMengundang: [
      'Keluarga Besar Bpk. Ir. Wibisono (Jakarta)',
      'Keluarga Besar Bpk. H. Nugroho (Surabaya)',
    ],
    greetingTitle: 'Assalamu’alaikum Warahmatullahi Wabarakatuh',
    greetingBody:
      'Dengan penuh rasa syukur, kami mengundang Bapak/Ibu/Saudara/i untuk hadir menyaksikan dan mendoakan hari bahagia pernikahan kami.',
    quoteText:
      '“Di antara ribuan pertemuan di dunia, hatilah yang paling tahu kapan waktunya berhenti mencari dan mulai membangun rumah bersama.”',
    quoteSource: 'Laras & Dimas',
    bride: {
      shortName: 'Laras',
      fullName: 'Larasati Kusuma Wardhani, S.E.',
      childOrder: 'Putri pertama dari',
      parents: 'Bpk. Ir. Budi Wibisono & Ibu Ratih Permata',
      instagram: '@laraswardhani',
    },
    groom: {
      shortName: 'Dimas',
      fullName: 'Dimas Prasetyo Nugroho, S.T.',
      childOrder: 'Putra pertama dari',
      parents: 'Bpk. H. Agung Nugroho & Ibu Dwi Anggraini',
      instagram: '@dimasnugroho',
    },
    events: [
      {
        label: 'Akad Nikah',
        dayDate: 'Minggu, 28 Februari 2027',
        timeRange: '09.00 – 10.30 WIB',
        venueName: 'Plataran Kinandari Garden',
        venueAddress: 'Jl. Jagakarsa Raya No. 18, Jakarta Selatan',
        mapsUrl: 'https://maps.google.com/?q=Jagakarsa+Jakarta+Selatan',
        calendarStart: '20270228T090000',
        calendarEnd: '20270228T103000',
      },
      {
        label: 'Intimate Resepsi',
        dayDate: 'Minggu, 28 Februari 2027',
        timeRange: '11.30 – 14.30 WIB',
        venueName: 'Plataran Kinandari Garden',
        venueAddress: 'Jl. Jagakarsa Raya No. 18, Jakarta Selatan',
        mapsUrl: 'https://maps.google.com/?q=Jagakarsa+Jakarta+Selatan',
        calendarStart: '20270228T113000',
        calendarEnd: '20270228T143000',
      },
    ],
    loveStory: [
      {
        year: '2022',
        title: 'Obrolan Pertama di Pameran Fotografi',
        story:
          'Berawal dari hobi kamera analog yang sama, kami mulai sering menjelajah sudut kota Jakarta setiap akhir pekan.',
      },
      {
        year: '2025',
        title: 'Lamaran Hangat Bersama Keluarga',
        story:
          'Dalam suasana makan malam sederhana bersama keluarga inti, kami memantapkan niat menuju jenjang pernikahan.',
      },
      {
        year: '2027',
        title: 'Awal Babak Baru',
        story:
          'Kami bersyukur bisa merayakan hari bahagia ini dikelilingi keluarga dan sahabat terdekat.',
      },
    ],
    gallery: [
      { image: '/images/theme-surya-kinfolk.webp', caption: 'Prewedding Garden — Laras & Dimas', aspect: 'portrait' },
      { image: '/images/gallery-photo-bouquet.webp', caption: 'Buket Mawar Putih & Eucalyptus', aspect: 'square' },
    ],
    gifts: [
      {
        bankName: 'Bank BCA',
        accountNumber: '5271092834',
        accountHolder: 'Larasati Kusuma Wardhani',
        type: 'bank',
      },
      {
        bankName: 'Bank Mandiri',
        accountNumber: '1240009182736',
        accountHolder: 'Dimas Prasetyo Nugroho',
        type: 'bank',
      },
    ],
    giftAddress: 'Jl. Kemang Selatan VIII No. 11, Jakarta Selatan',
    initialWishes: [
      {
        id: 'sk-1',
        name: 'Tania & Reza',
        attendance: 'Hadir',
        guests: 2,
        message: 'Elegan banget undangannya, bersih kayak majalah! Siap hadir ke garden resepsinya Laras & Dimas.',
        createdAt: '1 hari lalu',
      },
    ],
    closingNote:
      'Kehadiran dan doa hangat Anda menjadi pelengkap kebahagiaan di hari istimewa kami.',
  },
  {
    slug: 'monokrom-abadi',
    themeSlug: 'monokrom-abadi',
    coverLabel: 'The Wedding of',
    coupleDisplay: 'Clara & Adrian',
    weddingDateISO: '2027-04-04T10:00:00+07:00',
    weddingDateLabel: 'Minggu, 4 April 2027',
    cityLabel: 'Surabaya',
    musicTitle: 'Piano Hangat — Janji Pagi',
    enableQrPass: true,
    dressCode: {
      title: 'Timeless Monochrome',
      palette: [
        { name: 'Off White', hex: '#F4F3EF' },
        { name: 'Stone', hex: '#B9B5AE' },
        { name: 'Charcoal', hex: '#3D3B38' },
        { name: 'Black', hex: '#1B1A18' },
      ],
      note: 'Busana formal bernuansa hitam, putih, atau abu-abu hangat.',
    },
    greetingTitle: 'With Joyful Hearts',
    greetingBody:
      'Dengan mengucap syukur kepada Tuhan Yang Maha Esa, kami mengundang Bapak/Ibu/Saudara/i untuk hadir dan berbagi kebahagiaan pada hari pernikahan kami.',
    quoteText:
      '“Cinta yang tulus tidak pernah berisik; ia hadir dalam kesetiaan kecil yang diulang setiap hari.”',
    quoteSource: 'Clara & Adrian',
    bride: {
      shortName: 'Clara',
      fullName: 'Clara Nathania Gunawan, S.Ars.',
      childOrder: 'Putri kedua dari',
      parents: 'Bpk. Hendrawan Gunawan & Ibu Linda Wijaya',
      instagram: '@claranathania',
    },
    groom: {
      shortName: 'Adrian',
      fullName: 'Adrian Prawira Santoso, M.B.A.',
      childOrder: 'Putra pertama dari',
      parents: 'Bpk. Yohanes Santoso & Ibu Maria Magdalena',
      instagram: '@adriansantoso',
    },
    events: [
      {
        label: 'Holy Matrimony / Pemberkatan',
        dayDate: 'Minggu, 4 April 2027',
        timeRange: '10.00 – 11.30 WIB',
        venueName: 'Glass Chapel Ciputra World',
        venueAddress: 'Jl. Mayjen Sungkono No. 89, Surabaya',
        mapsUrl: 'https://maps.google.com/?q=Mayjen+Sungkono+Surabaya',
        calendarStart: '20270404T100000',
        calendarEnd: '20270404T113000',
      },
      {
        label: 'Dinner Reception',
        dayDate: 'Minggu, 4 April 2027',
        timeRange: '18.30 – 21.00 WIB',
        venueName: 'The Heritage Ballroom',
        venueAddress: 'Jl. Basuki Rahmat No. 67, Genteng, Surabaya',
        mapsUrl: 'https://maps.google.com/?q=Basuki+Rahmat+Surabaya',
        calendarStart: '20270404T183000',
        calendarEnd: '20270404T210000',
      },
    ],
    loveStory: [
      {
        year: '2021',
        title: 'Pertemuan di Studio Desain',
        story:
          'Dari rekan kolaborasi proyek arsitektur hingga menjadi teman bicara terbaik setiap hari.',
      },
      {
        year: '2025',
        title: 'Momen Lamaran yang Tenang',
        story:
          'Tanpa keramaian, hanya doa keluarga dan janji untuk saling menjaga seumur hidup.',
      },
      {
        year: '2027',
        title: 'Satu Janji Abadi',
        story:
          'Kami menantikan kehadiran Anda untuk merayakan awal perjalanan baru kami.',
      },
    ],
    gallery: [
      { image: '/images/theme-monokrom-abadi.webp', caption: 'Potret Hitam-Putih — Clara & Adrian', aspect: 'portrait' },
      { image: '/images/gallery-monokrom-detail.webp', caption: 'Detail Genggaman & Veil', aspect: 'square' },
    ],
    gifts: [
      {
        bankName: 'Bank BCA',
        accountNumber: '0881928374',
        accountHolder: 'Clara Nathania Gunawan',
        type: 'bank',
      },
      {
        bankName: 'Bank Mandiri',
        accountNumber: '1420098172635',
        accountHolder: 'Adrian Prawira Santoso',
        type: 'bank',
      },
    ],
    giftAddress: 'Graha Famili Blok K-14, Wiyung, Kota Surabaya',
    initialWishes: [
      {
        id: 'ma-1',
        name: 'Kevin & Felicia',
        attendance: 'Hadir',
        guests: 2,
        message: 'Classy banget tema hitam putihnya! Sampai ketemu di Surabaya Clara & Adrian!',
        createdAt: '2 hari lalu',
      },
    ],
    closingNote:
      'Merupakan kehormatan besar bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu.',
  },
  {
    slug: 'sekar-botanica',
    themeSlug: 'sekar-botanica',
    coverLabel: 'Undangan Pernikahan',
    coupleDisplay: 'Nadia & Raka',
    weddingDateISO: '2027-02-14T08:00:00+07:00',
    weddingDateLabel: 'Minggu, 14 Februari 2027',
    cityLabel: 'Bandung, Jawa Barat',
    musicTitle: 'Akustik Lembut — Senja Tenang',
    dressCode: {
      title: 'Nuansa Earth Tone & Sage',
      palette: [
        { name: 'Ivory', hex: '#F3ECE1' },
        { name: 'Sage', hex: '#6F846B' },
        { name: 'Warm Sand', hex: '#CBB9A4' },
        { name: 'Terracotta', hex: '#B67761' },
      ],
      note: 'Tamu dipersilakan mengenakan batik atau busana rapi bernuansa hangat & nyaman.',
    },
    turutMengundang: [
      'Keluarga Besar Bpk. H. Suryaman (Bandung)',
      'Keluarga Besar Bpk. Drs. Hartono (Semarang)',
    ],
    greetingTitle: 'Assalamu’alaikum Warahmatullahi Wabarakatuh',
    greetingBody:
      'Dengan memohon rahmat dan ridho Allah SWT, kami bermaksud mengundang Bapak/Ibu/Saudara/i untuk menghadiri dan memberikan doa restu pada acara pernikahan kami.',
    quoteText:
      '“Dan di antara tanda-tanda kekuasaan-Nya ialah Dia menciptakan untukmu pasangan-pasangan dari jenismu sendiri, supaya kamu cenderung dan merasa tenteram kepadanya, dan dijadikan-Nya di antaramu rasa kasih dan sayang.”',
    quoteSource: 'QS. Ar-Rum : 21',
    bride: {
      shortName: 'Nadia',
      fullName: 'Nadia Larasati, S.Ars.',
      childOrder: 'Putri pertama dari',
      parents: 'Bpk. Hendra Wijaya & Ibu Ratna Dewi',
      instagram: '@nadialarasati',
    },
    groom: {
      shortName: 'Raka',
      fullName: 'Raka Pratama Putra, S.T.',
      childOrder: 'Putra kedua dari',
      parents: 'Bpk. Bambang Sutrisno & Ibu Endah Sari',
      instagram: '@rakapratama',
    },
    events: [
      {
        label: 'Akad Nikah',
        dayDate: 'Minggu, 14 Februari 2027',
        timeRange: '08.00 – 10.00 WIB',
        venueName: 'Pendopo Taman Ciumbuleuit',
        venueAddress: 'Jl. Ciumbuleuit No. 88, Cidadap, Kota Bandung',
        mapsUrl: 'https://maps.google.com/?q=Ciumbuleuit+Bandung',
        calendarStart: '20270214T080000',
        calendarEnd: '20270214T100000',
      },
      {
        label: 'Resepsi',
        dayDate: 'Minggu, 14 Februari 2027',
        timeRange: '11.00 – 14.00 WIB',
        venueName: 'Pendopo Taman Ciumbuleuit',
        venueAddress: 'Jl. Ciumbuleuit No. 88, Cidadap, Kota Bandung',
        mapsUrl: 'https://maps.google.com/?q=Ciumbuleuit+Bandung',
        calendarStart: '20270214T110000',
        calendarEnd: '20270214T140000',
      },
    ],
    loveStory: [
      {
        year: '2022',
        title: 'Pertama Bertemu di Ruang Kerja',
        story:
          'Berawal dari satu proyek desain kafe kecil di Bandung, obrolan tentang sketsa bangunan berubah jadi percakapan panjang yang selalu terasa singkat.',
      },
      {
        year: '2024',
        title: 'Belajar Melangkah Bersama',
        story:
          'Melewati kesibukan dan jarak yang sempat memisahkan, kami belajar bahwa pulang bukan soal tempat, melainkan dengan siapa kita berbagi tenang.',
      },
      {
        year: '2026',
        title: 'Lamaran & Niat Baik',
        story:
          'Di hadapan kedua keluarga besar, kami memantapkan niat untuk menautkan janji menuju ibadah terpanjang bersama.',
      },
    ],
    gallery: [
      { image: '/images/theme-sekar-botanica.webp', caption: 'Ilustrasi Sampul — Sekar Botanica', aspect: 'portrait' },
      { image: '/images/gallery-cincin-melati.webp', caption: 'Simbol Janji & Melati Putih', aspect: 'square' },
    ],
    gifts: [
      {
        bankName: 'Bank BCA',
        accountNumber: '7740192834',
        accountHolder: 'Nadia Larasati',
        type: 'bank',
      },
      {
        bankName: 'Bank Mandiri',
        accountNumber: '1310009847210',
        accountHolder: 'Raka Pratama Putra',
        type: 'bank',
      },
    ],
    giftAddress: 'Jl. Setiabudi Indah No. 14, Sukasari, Kota Bandung 40153',
    initialWishes: [
      {
        id: 'w-1',
        name: 'Dina & Fajar',
        attendance: 'Hadir',
        guests: 2,
        message: 'MasyaAllah akhirnya sah juga! Semoga lancar sampai hari H, sakinah mawaddah warahmah buat Nadia & Raka.',
        createdAt: '2 hari lalu',
      },
      {
        id: 'w-2',
        name: 'Mas Dimas (Studio Arsitek)',
        attendance: 'Hadir',
        guests: 1,
        message: 'Selamat menempuh hidup baru, semoga rumah tangganya selalu hangat dan penuh berkah.',
        createdAt: '4 hari lalu',
      },
    ],
    closingNote:
      'Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir untuk memberikan doa restu.',
  },
  {
    slug: 'taman-melati',
    themeSlug: 'taman-melati',
    coverLabel: 'Akad & Resepsi',
    coupleDisplay: 'Zahra & Iqbal',
    weddingDateISO: '2027-03-07T08:00:00+07:00',
    weddingDateLabel: 'Minggu, 7 Maret 2027',
    cityLabel: 'Bogor, Jawa Barat',
    musicTitle: 'Piano Hangat — Janji Pagi',
    dressCode: {
      title: 'Putih Bersih & Olive Lembut',
      palette: [
        { name: 'Broken White', hex: '#F7F6F1' },
        { name: 'Soft Olive', hex: '#7A8C72' },
        { name: 'Warm Grey', hex: '#C7C5BC' },
      ],
      note: 'Busana muslim/sopan bernuansa terang sangat dianjurkan saat prosesi akad di masjid.',
    },
    liveStream: {
      platform: 'YouTube Live',
      timeLabel: 'Minggu, 7 Maret 2027 · 08.00 WIB',
      url: 'https://youtube.com',
    },
    greetingTitle: 'Assalamu’alaikum Warahmatullahi Wabarakatuh',
    greetingBody:
      'Dengan penuh syukur kepada Allah SWT, kami mengundang Bapak/Ibu/Saudara/i untuk menghadiri prosesi akad nikah dan walimatul ursy kami.',
    quoteText:
      '“Semoga Allah memberkahimu di waktu bahagia dan memberkahimu di waktu susah, serta mengumpulkan kalian berdua dalam kebaikan.”',
    quoteSource: 'HR. Abu Dawud',
    bride: {
      shortName: 'Zahra',
      fullName: 'Zahra Aulia Putri, S.Ked.',
      childOrder: 'Putri pertama dari',
      parents: 'dr. H. Arif Budiman & Ibu Hj. Rahmawati',
      instagram: '@zahraaulia',
    },
    groom: {
      shortName: 'Iqbal',
      fullName: 'Muhammad Iqbal Hakim, S.T.',
      childOrder: 'Putra kedua dari',
      parents: 'Bpk. H. Sulaiman & Ibu Hj. Aminah',
      instagram: '@iqbalhakim',
    },
    events: [
      {
        label: 'Akad Nikah',
        dayDate: 'Minggu, 7 Maret 2027',
        timeRange: '08.00 – 09.30 WIB',
        venueName: 'Masjid Al-Ikhlas Pajajaran',
        venueAddress: 'Jl. Raya Pajajaran No. 54, Bogor Tengah, Kota Bogor',
        mapsUrl: 'https://maps.google.com/?q=Pajajaran+Bogor',
        calendarStart: '20270307T080000',
        calendarEnd: '20270307T093000',
      },
      {
        label: 'Walimatul Ursy',
        dayDate: 'Minggu, 7 Maret 2027',
        timeRange: '11.00 – 14.00 WIB',
        venueName: 'Paviliun Taman Botani',
        venueAddress: 'Jl. Pajajaran Indah V No. 12, Kota Bogor',
        mapsUrl: 'https://maps.google.com/?q=Bogor+Tengah',
        calendarStart: '20270307T110000',
        calendarEnd: '20270307T140000',
      },
    ],
    loveStory: [
      {
        year: '2024',
        title: 'Perkenalan Lewat Keluarga',
        story:
          'Dipertemukan dalam silaturahmi sederhana di Bogor, kami menemukan ketenangan dari visi hidup dan nilai keluarga yang sejalan.',
      },
      {
        year: '2026',
        title: 'Khitbah yang Teduh',
        story:
          'Dengan restu kedua orang tua, niat baik itu diikat dalam prosesi lamaran yang hangat bersama keluarga inti.',
      },
      {
        year: '2027',
        title: 'Menautkan Janji Suci',
        story:
          'Kini kami mengundang orang-orang terkasih untuk mendoakan langkah awal rumah tangga kami.',
      },
    ],
    gallery: [
      { image: '/images/theme-taman-melati.webp', caption: 'Busana Putih Akad — Taman Melati', aspect: 'portrait' },
      { image: '/images/gallery-cincin-melati.webp', caption: 'Untaian Melati & Cincin Janji', aspect: 'square' },
    ],
    gifts: [
      {
        bankName: 'Bank BSI',
        accountNumber: '7209481723',
        accountHolder: 'Zahra Aulia Putri',
        type: 'bank',
      },
      {
        bankName: 'Bank BCA',
        accountNumber: '0953817264',
        accountHolder: 'Muhammad Iqbal Hakim',
        type: 'bank',
      },
    ],
    giftAddress: 'Perum Baranangsiang Indah Blok D-4, Kota Bogor',
    initialWishes: [
      {
        id: 'tm-1',
        name: 'dr. Hana & Suami',
        attendance: 'Hadir',
        guests: 2,
        message: 'Barakallahu lakuma Zahra & Iqbal! Tema putih melatinya teduh banget. InsyaAllah kami hadir pas akad.',
        createdAt: '1 hari lalu',
      },
    ],
    closingNote:
      'Kehadiran serta doa restu Bapak/Ibu/Saudara/i merupakan kehormatan dan kebahagiaan besar bagi kami sekeluarga.',
  },
  {
    slug: 'lembayung-senja',
    themeSlug: 'lembayung-senja',
    coverLabel: 'The Wedding of',
    coupleDisplay: 'Kirana & Bima',
    weddingDateISO: '2027-03-28T15:30:00+07:00',
    weddingDateLabel: 'Minggu, 28 Maret 2027',
    cityLabel: 'Malang, Jawa Timur',
    musicTitle: 'Akustik Lembut — Senja Tenang',
    dressCode: {
      title: 'Sunset Earth Tone',
      palette: [
        { name: 'Cream', hex: '#F4E9DA' },
        { name: 'Terracotta', hex: '#A95E44' },
        { name: 'Rust', hex: '#C68967' },
        { name: 'Olive', hex: '#69745F' },
      ],
      note: 'Resepsi berlangsung di area taman outdoor sore hari — disarankan alas kaki nyaman.',
    },
    greetingTitle: 'Salam Hangat & Bahagia',
    greetingBody:
      'Dengan penuh rasa syukur, kami mengundang Bapak/Ibu/Saudara/i untuk hadir merayakan hari bahagia akad nikah dan resepsi sore kami.',
    quoteText:
      '“Cinta bukan hanya saling menatap, melainkan berjalan bersama menatap arah yang sama dengan hati yang tenang.”',
    quoteSource: 'Catatan Kecil Kami',
    bride: {
      shortName: 'Kirana',
      fullName: 'Kirana Dewi Puspita, S.Ds.',
      childOrder: 'Putri kedua dari',
      parents: 'Bpk. Agung Prasetyo & Ibu Wulan Sari',
      instagram: '@kiranapuspita',
    },
    groom: {
      shortName: 'Bima',
      fullName: 'Bima Sakti Mahendra, S.M.',
      childOrder: 'Putra pertama dari',
      parents: 'Bpk. Teguh Mahendra & Ibu Dewi Kartika',
      instagram: '@bimamahendra',
    },
    events: [
      {
        label: 'Akad Nikah',
        dayDate: 'Minggu, 28 Maret 2027',
        timeRange: '15.30 – 17.00 WIB',
        venueName: 'Teras Pinus Batu',
        venueAddress: 'Jl. Oro-Oro Ombo No. 31, Kota Batu, Malang',
        mapsUrl: 'https://maps.google.com/?q=Kota+Batu+Malang',
        calendarStart: '20270328T153000',
        calendarEnd: '20270328T170000',
      },
      {
        label: 'Resepsi Senja',
        dayDate: 'Minggu, 28 Maret 2027',
        timeRange: '18.00 – 21.00 WIB',
        venueName: 'Teras Pinus Batu',
        venueAddress: 'Jl. Oro-Oro Ombo No. 31, Kota Batu, Malang',
        mapsUrl: 'https://maps.google.com/?q=Kota+Batu+Malang',
        calendarStart: '20270328T180000',
        calendarEnd: '20270328T210000',
      },
    ],
    loveStory: [
      {
        year: '2021',
        title: 'Sore Pertama di Kedai Kopi',
        story:
          'Hujan tipis di kota Malang membuat kami berbagi meja di kedai kopi yang sama — sejak sore itu obrolan tak pernah benar-benar selesai.',
      },
      {
        year: '2024',
        title: 'Tumbuh Lewat Banyak Musim',
        story:
          'Dari merintis usaha kecil sampai menemani keluarga, kami sadar bahwa pasangan terbaik adalah yang membuat hari berat terasa ringan.',
      },
      {
        year: '2026',
        title: 'Janji di Bawah Lembayung',
        story:
          'Kami memilih suasana senja yang hangat untuk merayakan awal baru bersama keluarga dan sahabat terdekat.',
      },
    ],
    gallery: [
      { image: '/images/theme-lembayung-senja.webp', caption: 'Nuansa Terracotta & Pampas', aspect: 'portrait' },
      { image: '/images/gallery-cincin-melati.webp', caption: 'Detail Cincin & Buket Bunga', aspect: 'square' },
    ],
    gifts: [
      {
        bankName: 'Bank BCA',
        accountNumber: '4481029384',
        accountHolder: 'Kirana Dewi Puspita',
        type: 'bank',
      },
      {
        bankName: 'Bank Mandiri',
        accountNumber: '1440019283711',
        accountHolder: 'Bima Sakti Mahendra',
        type: 'bank',
      },
    ],
    giftAddress: 'Jl. Ijen Nirwana Blok B-11, Klojen, Kota Malang',
    initialWishes: [
      {
        id: 'ls-1',
        name: 'Tia & Dimas',
        attendance: 'Hadir',
        guests: 2,
        message: 'Aesthetic banget warna terracotta-nya! Siap gas ke Batu buat resepsi senja kalian!',
        createdAt: '6 jam lalu',
      },
    ],
    closingNote:
      'Terima kasih telah menjadi bagian dari cerita kami. Sampai jumpa di sore yang hangat nanti.',
  },
  {
    slug: 'gunungan-warm',
    themeSlug: 'gunungan-warm',
    coverLabel: 'Pawiwahan & Resepsi',
    coupleDisplay: 'Sekar & Bagas',
    weddingDateISO: '2027-04-18T08:30:00+07:00',
    weddingDateLabel: 'Minggu, 18 April 2027',
    cityLabel: 'Yogyakarta',
    musicTitle: 'Gending Teduh — Nuansa Adat',
    enableQrPass: true,
    turutMengundang: [
      'Keluarga Besar Trah Suryowijayan (Yogyakarta)',
      'Keluarga Besar Bpk. Prof. Soemarno (Surakarta)',
      'Segenap Kerabat & Sahabat Tercinta',
    ],
    greetingTitle: 'Assalamu’alaikum Warahmatullahi Wabarakatuh',
    greetingBody:
      'Maha Suci Allah yang telah menciptakan makhluk-Nya berpasang-pasangan. Dengan segala kerendahan hati, kami mengundang Bapak/Ibu/Saudara/i untuk menghadiri akad nikah dan resepsi pernikahan putra-putri kami.',
    quoteText:
      '“Semoga Tuhan Yang Maha Esa senantiasa melimpahkan rahmat, keteduhan, serta kerukunan dalam mengarungi bahtera rumah tangga yang penuh kasih.”',
    quoteSource: 'Doa Restu Keluarga',
    bride: {
      shortName: 'Sekar',
      fullName: 'Raden Rara Sekar Kinanti, S.E.',
      childOrder: 'Putri kedua dari',
      parents: 'Bpk. Ir. Suryo Wibowo & Ibu Sri Wahyuni',
      instagram: '@sekarkinanti',
    },
    groom: {
      shortName: 'Bagas',
      fullName: 'Bagas Adi Nugroho, M.Kom.',
      childOrder: 'Putra pertama dari',
      parents: 'Bpk. Drs. Pranoto Hadi & Ibu Lestari Handayani',
      instagram: '@bagasnugroho',
    },
    events: [
      {
        label: 'Akad Nikah',
        dayDate: 'Minggu, 18 April 2027',
        timeRange: '08.30 – 10.00 WIB',
        venueName: 'Pendopo Ndalem Suryowijayan',
        venueAddress: 'Jl. Suryowijayan No. 25, Mantrijeron, Kota Yogyakarta',
        mapsUrl: 'https://maps.google.com/?q=Mantrijeron+Yogyakarta',
        calendarStart: '20270418T083000',
        calendarEnd: '20270418T100000',
      },
      {
        label: 'Panggih & Resepsi',
        dayDate: 'Minggu, 18 April 2027',
        timeRange: '11.00 – 14.30 WIB',
        venueName: 'Pendopo Ndalem Suryowijayan',
        venueAddress: 'Jl. Suryowijayan No. 25, Mantrijeron, Kota Yogyakarta',
        mapsUrl: 'https://maps.google.com/?q=Mantrijeron+Yogyakarta',
        calendarStart: '20270418T110000',
        calendarEnd: '20270418T143000',
      },
    ],
    loveStory: [
      {
        year: '2021',
        title: 'Sapaan Pertama di Jogja',
        story:
          'Dipertemukan lewat komunitas alumni kampus di Yogyakarta, kami sama-sama menyukai kopi tubruk dan sore yang tenang di utara kota.',
      },
      {
        year: '2024',
        title: 'Dua Keluarga Saling Mengenal',
        story:
          'Silaturahmi sederhana di hari raya menjadi awal hangat yang menyatukan restu dari kedua orang tua.',
      },
      {
        year: '2026',
        title: 'Srah-srahan & Penentuan Hari Baik',
        story:
          'Dengan doa keluarga, kami memilih hari baik untuk melangkah resmi sebagai pasangan suami istri.',
      },
    ],
    gallery: [
      { image: '/images/theme-gunungan-warm.webp', caption: 'Busana Jawa & Gunungan Melati', aspect: 'portrait' },
      { image: '/images/gallery-cincin-melati.webp', caption: 'Rangkaian Melati & Cincin', aspect: 'square' },
    ],
    gifts: [
      {
        bankName: 'Bank Mandiri',
        accountNumber: '1370019283746',
        accountHolder: 'Sekar Kinanti',
        type: 'bank',
      },
      {
        bankName: 'Bank BRI',
        accountNumber: '002901048291503',
        accountHolder: 'Bagas Adi Nugroho',
        type: 'bank',
      },
    ],
    giftAddress: 'Perum Kaliurang Asri Blok C-7, Sleman, DI Yogyakarta',
    initialWishes: [
      {
        id: 'gw-1',
        name: 'Tante Nining & Keluarga',
        attendance: 'Hadir',
        guests: 3,
        message: 'Ndherek mangayubagya, mugi tansah pinaringan berkah lan kabagyan kanggo Sekar lan Bagas.',
        createdAt: '1 hari lalu',
      },
      {
        id: 'gw-2',
        name: 'Arief Setiawan',
        attendance: 'Hadir',
        guests: 2,
        message: 'Selamat Gas & Sekar! InsyaAllah hadir pas panggih. Lancar jaya acaranya.',
        createdAt: '3 hari lalu',
      },
    ],
    closingNote:
      'Atas kehadiran dan doa restu Bapak/Ibu/Saudara/i, kami sekeluarga menghaturkan terima kasih yang sebesar-besarnya.',
  },
  {
    slug: 'kisah-animasi',
    themeSlug: 'kisah-animasi',
    coverLabel: 'The Wedding of',
    coupleDisplay: 'Alya & Farhan',
    weddingDateISO: '2027-05-09T09:00:00+07:00',
    weddingDateLabel: 'Minggu, 9 Mei 2027',
    cityLabel: 'Jakarta Selatan',
    musicTitle: 'Piano Hangat — Janji Pagi',
    liveStream: {
      platform: 'Instagram Live (@alyarahmadhani)',
      timeLabel: 'Minggu, 9 Mei 2027 · 09.00 WIB',
      url: 'https://instagram.com',
    },
    greetingTitle: 'Assalamu’alaikum Warahmatullahi Wabarakatuh',
    greetingBody:
      'Tanpa mengurangi rasa hormat, izinkan kami berbagi kabar bahagia dan mengundang Bapak/Ibu/Saudara/i untuk hadir menjadi saksi hari istimewa kami.',
    quoteText:
      '“Semoga Allah menghimpun yang terserak dari keduanya, memberkahi keduanya, dan menjadikan rumah tangga keduanya penuh ketenangan.”',
    quoteSource: 'Doa Keberkahan Pernikahan',
    bride: {
      shortName: 'Alya',
      fullName: 'Alya Rahmadhani, S.Psi.',
      childOrder: 'Putri bungsu dari',
      parents: 'Bpk. H. Ahmad Fauzi & Ibu Hj. Nurhayati',
      instagram: '@alyarahmadhani',
    },
    groom: {
      shortName: 'Farhan',
      fullName: 'Farhan Maulana Hakim, S.Kom.',
      childOrder: 'Putra pertama dari',
      parents: 'Bpk. Ir. Ridwan Hakim & Ibu Siti Aminah',
      instagram: '@farhanhakim',
    },
    events: [
      {
        label: 'Akad Nikah',
        dayDate: 'Minggu, 9 Mei 2027',
        timeRange: '09.00 – 10.30 WIB',
        venueName: 'Rumah Kaca Kemang',
        venueAddress: 'Jl. Kemang Timur No. 42, Mampang Prapatan, Jakarta Selatan',
        mapsUrl: 'https://maps.google.com/?q=Kemang+Timur+Jakarta+Selatan',
        calendarStart: '20270509T090000',
        calendarEnd: '20270509T103000',
      },
      {
        label: 'Resepsi Hangat',
        dayDate: 'Minggu, 9 Mei 2027',
        timeRange: '11.30 – 14.30 WIB',
        venueName: 'Rumah Kaca Kemang',
        venueAddress: 'Jl. Kemang Timur No. 42, Mampang Prapatan, Jakarta Selatan',
        mapsUrl: 'https://maps.google.com/?q=Kemang+Timur+Jakarta+Selatan',
        calendarStart: '20270509T113000',
        calendarEnd: '20270509T143000',
      },
    ],
    loveStory: [
      {
        year: '2023',
        title: 'Satu Payung di Stasiun MRT',
        story:
          'Hujan sore di Lebak Bulus membuat dua orang yang awalnya cuma saling kenal lewat teman kantor akhirnya mengobrol sampai hujan reda.',
      },
      {
        year: '2025',
        title: 'Komitmen yang Tenang',
        story:
          'Tanpa banyak drama, kami sepakat tumbuh bersama — saling dukung karier, ibadah, dan mimpi-mimpi kecil kami.',
      },
      {
        year: '2026',
        title: 'Menuju Hari Sah',
        story:
          'Kini kami siap membuka bab baru dan ingin merayakan kebahagiaan ini bersama orang-orang tersayang.',
      },
    ],
    gallery: [
      { image: '/images/theme-kisah-animasi.webp', caption: 'Karakter Ilustrasi Akad — Alya & Farhan', aspect: 'portrait' },
      { image: '/images/gallery-cincin-melati.webp', caption: 'Cincin & Buket Melati', aspect: 'square' },
    ],
    gifts: [
      {
        bankName: 'Bank BSI',
        accountNumber: '7192837465',
        accountHolder: 'Alya Rahmadhani',
        type: 'bank',
      },
      {
        bankName: 'GoPay / Bank Jago',
        accountNumber: '104928371625',
        accountHolder: 'Farhan Maulana Hakim',
        type: 'ewallet',
      },
    ],
    giftAddress: 'Jl. Pejaten Barat II No. 19, Pasar Minggu, Jakarta Selatan',
    initialWishes: [
      {
        id: 'ka-1',
        name: 'Salsa & Geng Psikologi',
        attendance: 'Hadir',
        guests: 4,
        message: 'Lucu banget ilustrasinya mirip kalian banget!! Siap hadir buat foto rame-rame di pelaminan!',
        createdAt: '5 jam lalu',
      },
      {
        id: 'ka-2',
        name: 'Budi Santoso',
        attendance: 'Hadir',
        guests: 2,
        message: 'Barakallah Farhan & Alya, semoga jadi keluarga samawa sampai jannah.',
        createdAt: '1 hari lalu',
      },
    ],
    closingNote:
      'Kehadiran dan doa tulus dari Bapak/Ibu/Saudara/i adalah kado terindah bagi awal perjalanan kami.',
  },
  {
    slug: 'langkah-berdua',
    themeSlug: 'langkah-berdua',
    coverLabel: 'Petualangan Baru',
    coupleDisplay: 'Senja & Langit',
    weddingDateISO: '2027-06-20T09:00:00+07:00',
    weddingDateLabel: 'Minggu, 20 Juni 2027',
    cityLabel: 'Jakarta Selatan',
    musicTitle: 'Akustik Lembut — Langkah Berdua',
    hasAdventure: true,
    enableQrPass: true,
    dressCode: {
      title: 'Garden Pastel & Linen',
      palette: [
        { name: 'Cream', hex: '#F6F0E4' },
        { name: 'Sage', hex: '#70876D' },
        { name: 'Soft Peach', hex: '#DFA586' },
        { name: 'Khaki', hex: '#C2B198' },
      ],
      note: 'Kenakan pakaian garden party yang santai dan nyaman untuk acara siang di taman.',
    },
    liveStream: {
      platform: 'YouTube Live',
      timeLabel: 'Minggu, 20 Juni 2027 · 09.00 WIB',
      url: 'https://youtube.com',
    },
    turutMengundang: [
      'Keluarga Besar Bpk. Gunawan Santoso (Jakarta)',
      'Keluarga Besar Bpk. Darmawan Putra (Bandung)',
    ],
    greetingTitle: 'Assalamu’alaikum Warahmatullahi Wabarakatuh',
    greetingBody:
      'Setiap kisah besar selalu dimulai dari satu langkah kecil. Yuk ikuti perjalanan singkat kami lewat mini-adventure di bawah ini, lalu hadir menjadi saksi hari bahagia kami!',
    quoteText:
      '“Perjalanan paling indah bukanlah mencari tempat baru, melainkan melangkah pulang bersama seseorang yang tepat.”',
    quoteSource: 'Senja & Langit',
    bride: {
      shortName: 'Senja',
      fullName: 'Senja Prameswari, S.I.Kom.',
      childOrder: 'Putri pertama dari',
      parents: 'Bpk. Gunawan Santoso & Ibu Melati Kusuma',
      instagram: '@senjaprameswari',
    },
    groom: {
      shortName: 'Langit',
      fullName: 'Langit Ramadhan, S.Ds.',
      childOrder: 'Putra pertama dari',
      parents: 'Bpk. Darmawan Putra & Ibu Rina Anggraini',
      instagram: '@langitramadhan',
    },
    events: [
      {
        label: 'Akad Nikah',
        dayDate: 'Minggu, 20 Juni 2027',
        timeRange: '09.00 – 10.30 WIB',
        venueName: 'Taman Sangkuriang Bintaro',
        venueAddress: 'Jl. Bintaro Utama Sektor 7 No. 18, Tangerang Selatan',
        mapsUrl: 'https://maps.google.com/?q=Bintaro+Sektor+7',
        calendarStart: '20270620T090000',
        calendarEnd: '20270620T103000',
      },
      {
        label: 'Garden Resepsi',
        dayDate: 'Minggu, 20 Juni 2027',
        timeRange: '11.30 – 15.00 WIB',
        venueName: 'Taman Sangkuriang Bintaro',
        venueAddress: 'Jl. Bintaro Utama Sektor 7 No. 18, Tangerang Selatan',
        mapsUrl: 'https://maps.google.com/?q=Bintaro+Sektor+7',
        calendarStart: '20270620T113000',
        calendarEnd: '20270620T150000',
      },
    ],
    loveStory: [
      {
        year: '2022',
        title: 'Nyasar Bareng di Pameran Buku',
        story:
          'Sama-sama cari buku ilustrasi terakhir di rak pojok — rebutan sebentar, ujungnya malah ngopi bareng 3 jam.',
      },
      {
        year: '2025',
        title: 'Lamaran di Taman Sore',
        story:
          'Ditemani lampu taman kecil dan doa kedua orang tua, kami sepakat menapaki jalur yang sama selamanya.',
      },
      {
        year: '2027',
        title: 'Sampai di Gapura Pelaminan',
        story:
          'Petualangan terbesar kami resmi dimulai! Kami tunggu kehadiran dan doa terbaikmu di hari bahagia ini.',
      },
    ],
    gallery: [
      { image: '/images/theme-langkah-berdua.webp', caption: 'Jalan Taman Menuju Pelaminan', aspect: 'portrait' },
      { image: '/images/gallery-cincin-melati.webp', caption: 'Cincin Janji & Melati', aspect: 'square' },
    ],
    gifts: [
      {
        bankName: 'Bank BCA',
        accountNumber: '6041928374',
        accountHolder: 'Senja Prameswari',
        type: 'bank',
      },
      {
        bankName: 'Bank Jago',
        accountNumber: '108847291045',
        accountHolder: 'Langit Ramadhan',
        type: 'ewallet',
      },
    ],
    giftAddress: 'Cluster Taman Menteng Blok F-9, Bintaro Jaya, Tangerang Selatan',
    initialWishes: [
      {
        id: 'lb-1',
        name: 'Rama & Geng Desain',
        attendance: 'Hadir',
        guests: 3,
        message: 'SERU BANGET ADA MINI GAME JALAN-JALANNYA!! Langsung aku screen-record buat story haha. Samawa Senja & Langit!',
        createdAt: '3 jam lalu',
      },
      {
        id: 'lb-2',
        name: 'Mbak Sari',
        attendance: 'Hadir',
        guests: 2,
        message: 'Lucu sekali undangannya, tombol lewatinya juga gampang dipakai orang tua. Semoga lancar sampai hari H!',
        createdAt: '1 hari lalu',
      },
    ],
    closingNote:
      'Terima kasih sudah ikut berjalan bersama kami sampai di sini. Sampai jumpa di hari bahagia!',
  },
];

export function getInvitationBySlug(slug: string): InvitationData | undefined {
  return DEMO_INVITATIONS.find((item) => item.slug === slug);
}
