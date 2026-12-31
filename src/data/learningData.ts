export type GlossaryCategory =
  | 'Semua'
  | 'Dasar & Pasar'
  | 'Order & Transaksi'
  | 'Istilah Retail & Bursa'
  | 'Fundamental'
  | 'Teknikal'
  | 'Aksi Korporasi';

export interface GlossaryTerm {
  id: string;
  term: string;
  shortName?: string;
  category: Exclude<GlossaryCategory, 'Semua'>;
  summary: string;
  example: string;
  riskTag?: 'Waspada Risiko' | 'Populer Pemula' | 'Strategi';
}

export interface FundamentalRatio {
  id: string;
  code: string;
  name: string;
  sampleValue: string;
  benchmark: string;
  formula: string;
  meaning: string;
  highlighted?: boolean;
}

export interface MarketMechanic {
  id: string;
  topic: string;
  rule: string;
  figure: string;
  note: string;
}

export type LessonVisualType =
  | 'ownership-cafe'
  | 'orderbook-market'
  | 'idx-basket'
  | 'financial-health'
  | 'valuation-scale'
  | 'safety-discount'
  | 'trend-stairs'
  | 'support-bounce'
  | 'indicator-gauge'
  | 'position-shield'
  | 'dca-calendar'
  | 'thesis-compass'
  | 'broker-app-signup'
  | 'rdn-wallet-topup'
  | 'first-buy-click'
  | 'portfolio-withdraw';

export interface LessonItem {
  id: string;
  title: string;
  durationMin: number;
  visualType: LessonVisualType;
  plainExplanation: string;
  analogyTitle: string;
  storyAnalogy: string;
  keyPoint: string;
  takeaway: string;
}

export interface LearningTrack {
  id: string;
  code: string;
  level: string;
  title: string;
  summary: string;
  duration: string;
  lessons: LessonItem[];
}

export interface ChartPoint {
  day: string;
  price: number;
  ma20: number;
  volume: number;
  label?: string;
}

export interface EquityIntroPillar {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  highlight: string;
}

export interface InvestmentBenefit {
  id: string;
  title: string;
  metric: string;
  description: string;
}

export interface OnboardingStep {
  id: string;
  stepNumber: string;
  title: string;
  description: string;
  actionHint: string;
}

export type MethodGroup = 'philosophy' | 'execution';

export interface InvestmentMethod {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  group: MethodGroup;
  riskLevel: 'Rendah' | 'Rendah – Menengah' | 'Menengah' | 'Menengah – Tinggi';
  horizon: string;
  screenTime: string;
  suitableFor: string;
  summary: string;
  pros: string[];
  cons: string[];
  tips: string[];
  example: {
    scenarioTitle: string;
    capitalIllustration: string;
    walkthrough: string;
    outcomeNote: string;
  };
}

export const EQUITY_INTRO_PILLARS: EquityIntroPillar[] = [
  {
    id: 'pillar-ownership',
    title: 'Bukti Kepemilikan Bisnis',
    subtitle: 'Bukan sekadar kode ticker 4 huruf',
    description:
      'Membeli saham berarti Anda resmi memiliki sebagian porsi kepemilikan atas perusahaan terbuka (emiten) beserta aset, merek, dan arus kas masa depannya.',
    highlight: '1 Lot = 100 Lembar Saham',
  },
  {
    id: 'pillar-capital-gain',
    title: 'Keuntungan dari Capital Gain',
    subtitle: 'Selisih harga jual di atas harga beli',
    description:
      'Ketika kinerja bisnis bertumbuh dan laba bersih meningkat, permintaan pasar naik sehingga harga saham berpotensi terapresiasi lebih tinggi dari modal awal Anda.',
    highlight: 'Potensi Pertumbuhan Nilai',
  },
  {
    id: 'pillar-dividend',
    title: 'Arus Kas dari Dividen Tunai',
    subtitle: 'Bagi hasil laba tahunan perusahaan',
    description:
      'Perusahaan yang sehat dan mapan secara rutin membagikan sebagian laba bersihnya kepada pemegang saham sebagai dividen tunai langsung ke Rekening Dana Nasabah (RDN).',
    highlight: 'Passive Income Berkala',
  },
];

export const INVESTMENT_BENEFITS: InvestmentBenefit[] = [
  {
    id: 'benefit-inflation-hedge',
    title: 'Melindungi Daya Beli dari Inflasi',
    metric: 'Inflasi ~3–5%/thn',
    description:
      'Uang yang hanya disimpan di tabungan biasa perlahan tergerus inflasi dan biaya admin. Saham bisnis produktif mampu menyesuaikan harga jualnya sehingga menjaga daya beli jangka panjang.',
  },
  {
    id: 'benefit-compounding',
    title: 'Memanfaatkan Efek Compounding',
    metric: 'Bunga Berbunga',
    description:
      'Keuntungan dan dividen yang diinvestasikan kembali akan menghasilkan imbal hasil baru. Semakin awal Anda mulai, semakin besar efek bola salju kekayaan Anda.',
  },
  {
    id: 'benefit-accessible-capital',
    title: 'Modal Terjangkau & Likuid',
    metric: 'Mulai < Rp 100rb',
    description:
      'Berbeda dengan properti yang butuh modal ratusan juta, di Bursa Efek Indonesia (BEI) Anda bisa mulai membeli saham perusahaan besar dari 1 lot dan mencairkannya kapan saja saat jam bursa.',
  },
  {
    id: 'benefit-transparency',
    title: 'Diawasi OJK & Laporan Transparan',
    metric: 'Regulasi BEI & KSEI',
    description:
      'Setiap emiten wajib merilis laporan keuangan berkala secara terbuka. Kepemilikan saham tercatat aman atas nama Anda sendiri di KSEI melalui fasilitas AKSes.',
  },
];

export const ONBOARDING_ROADMAP: OnboardingStep[] = [
  {
    id: 'roadmap-emergency-fund',
    stepNumber: '01',
    title: 'Siapkan Dana Dingin & Tujuan',
    description:
      'Pastikan dana darurat sudah aman. Gunakan uang yang tidak dipakai dalam 1–5 tahun ke depan agar keputusan investasi tidak terganggu emosi.',
    actionHint: 'Tentukan horizon waktu',
  },
  {
    id: 'roadmap-open-rdn',
    stepNumber: '02',
    title: 'Buka RDN di Sekuritas Resmi',
    description:
      'Daftar akun efek dan Rekening Dana Nasabah (RDN) secara online melalui perusahaan sekuritas yang terdaftar dan diawasi OJK.',
    actionHint: 'Verifikasi e-KTP & bank',
  },
  {
    id: 'roadmap-learn-analysis',
    stepNumber: '03',
    title: 'Pahami Fundamental & Istilah Bursa',
    description:
      'Pelajari cara membaca PER, PBV, ROE, arus kas, serta istilah bursa seperti HAKA/HAKI, ARA/ARB, dan Bull/Bear market sebelum membeli.',
    actionHint: 'Latihan di Lab Analisis',
  },
  {
    id: 'roadmap-consistent-dca',
    stepNumber: '04',
    title: 'Eksekusi Terukur & Evaluasi',
    description:
      'Mulai dari saham Blue Chip berlikuiditas tinggi dengan strategi cicil berkala (DCA), catat tesis investasi, dan tinjau laporan keuangan tiap kuartal.',
    actionHint: 'Disiplin manajemen risiko',
  },
];

export const FUNDAMENTAL_RATIOS: FundamentalRatio[] = [
  {
    id: 'ratio-per',
    code: 'PER',
    name: 'Price to Earnings Ratio',
    sampleValue: '10,5x',
    benchmark: '< 15,0x',
    formula: 'Harga saham dibagi laba per saham (EPS)',
    meaning:
      'Mengukur berapa tahun laba bersih saat ini dibutuhkan untuk menutup harga beli saham. Bandingkan dengan rata-rata industri yang sama.',
    highlighted: true,
  },
  {
    id: 'ratio-pbv',
    code: 'PBV',
    name: 'Price to Book Value',
    sampleValue: '1,4x',
    benchmark: '< 2,0x',
    formula: 'Harga saham dibagi nilai buku per saham (BVPS)',
    meaning:
      'Membandingkan harga pasar dengan kekayaan bersih perusahaan. PBV di bawah 1x berarti pasar menilai saham di bawah nilai bukunya.',
  },
  {
    id: 'ratio-roe',
    code: 'ROE',
    name: 'Return on Equity',
    sampleValue: '16,8%',
    benchmark: '> 12,0%',
    formula: 'Laba bersih dibagi total ekuitas dikali 100%',
    meaning:
      'Menunjukkan efisiensi manajemen menghasilkan laba dari modal pemegang saham. Cari tren konsisten selama tiga hingga lima tahun.',
  },
  {
    id: 'ratio-der',
    code: 'DER',
    name: 'Debt to Equity Ratio',
    sampleValue: '0,62x',
    benchmark: '< 1,00x',
    formula: 'Total liabilitas dibagi total ekuitas',
    meaning:
      'Mengukur porsi utang dibanding modal sendiri. Kecuali sektor perbankan, DER di bawah 1x menandakan struktur permodalan yang lebih tenang.',
  },
  {
    id: 'ratio-dy',
    code: 'DY',
    name: 'Dividend Yield',
    sampleValue: '4,8%',
    benchmark: '> 3,0%',
    formula: 'Dividen per saham tahunan dibagi harga saham',
    meaning:
      'Persentase arus kas tunai yang kembali ke investor dari pembagian laba. Periksa juga rasio pembagian laba (DPR) agar berkelanjutan.',
  },
];

export const MARKET_MECHANICS: MarketMechanic[] = [
  {
    id: 'mechanic-lot-unit',
    topic: 'Satuan beli',
    rule: '1 lot setara 100 lembar saham',
    figure: '100 lbr',
    note: 'Transaksi di pasar reguler BEI selalu dilakukan dalam kelipatan lot.',
  },
  {
    id: 'mechanic-trading-hours',
    topic: 'Sesi bursa BEI',
    rule: 'Senin sampai Jumat, dua sesi utama',
    figure: '09.00 WIB',
    note: 'Sesi I pukul 09.00–12.00 WIB (Jumat 09.00–11.30), Sesi II pukul 13.30–15.49 WIB.',
  },
  {
    id: 'mechanic-settlement',
    topic: 'Penyelesaian',
    rule: 'Siklus serah terima dana dan efek',
    figure: 'T+2',
    note: 'Dana hasil penjualan masuk ke Rekening Dana Nasabah (RDN) dua hari bursa kemudian.',
  },
  {
    id: 'mechanic-dividend-date',
    topic: 'Tanggal penting',
    rule: 'Cum Date dan Ex Date dividen',
    figure: 'H+1',
    note: 'Pemegang saham hingga penutupan Cum Date berhak menerima dividen tunai.',
  },
  {
    id: 'mechanic-auto-rejection',
    topic: 'Batas harian',
    rule: 'Auto Rejection Atas (ARA) & Bawah (ARB)',
    figure: '20% – 35%',
    note: 'Batas kenaikan dan penurunan harian mengikuti rentang harga fraksi saham di papan reguler.',
  },
];

export const TECHNICAL_SERIES: ChartPoint[] = [
  { day: '1 Sep', price: 3680, ma20: 3640, volume: 42 },
  { day: '4 Sep', price: 3740, ma20: 3660, volume: 48 },
  { day: '8 Sep', price: 3620, ma20: 3670, volume: 55, label: '3.620' },
  { day: '11 Sep', price: 3710, ma20: 3685, volume: 46 },
  { day: '15 Sep', price: 3860, ma20: 3715, volume: 72 },
  { day: '18 Sep', price: 3940, ma20: 3748, volume: 65, label: '3.940' },
  { day: '22 Sep', price: 3820, ma20: 3768, volume: 51 },
  { day: '25 Sep', price: 3890, ma20: 3795, volume: 59 },
  { day: '29 Sep', price: 4060, ma20: 3832, volume: 88 },
  { day: '2 Okt', price: 4180, ma20: 3880, volume: 94, label: '4.180' },
  { day: '6 Okt', price: 4090, ma20: 3915, volume: 61 },
  { day: '9 Okt', price: 4240, ma20: 3960, volume: 84, label: '4.240' },
];

export const LEARNING_TRACKS: LearningTrack[] = [
  {
    id: 'track-equity-foundations',
    code: 'KELAS 01',
    level: 'Pemula',
    title: 'Fondasi Saham & Mekanisme BEI',
    summary: 'Pahami apa itu saham, cara kerja antrean beli-jual, lot, dan indeks utama dengan bahasa sehari-hari.',
    duration: '3 langkah · 20 mnt',
    lessons: [
      {
        id: 'lesson-equity-ownership',
        title: 'Saham sebagai bukti kepemilikan bisnis',
        durationMin: 6,
        visualType: 'ownership-cafe',
        plainExplanation:
          'Banyak orang mengira saham itu cuma angka yang naik-turun di layar HP. Padahal, saat Anda membeli saham sebuah bank atau perusahaan makanan, Anda resmi menjadi salah satu pemilik sah perusahaan tersebut—meski porsinya kecil.',
        analogyTitle: 'Analogi: Patungan Buka Warung Kopi',
        storyAnalogy:
          'Bayangkan teman Anda, Budi, punya warung kopi laris dan butuh Rp 100 juta untuk buka cabang. Ia membagi kepemilikan jadi 100 lembar bukti kepemilikan (masing-masing Rp 1 juta). Jika Anda membeli 5 lembar, artinya Anda punya 5% warung kopi itu. Saat warung makin ramai, harga lembar milik Anda ikut naik, dan tiap tahun Anda kebagian 5% dari keuntungan bersihnya (dividen)!',
        keyPoint: 'Membeli saham berarti memiliki sebagian aset, merek, dan arus kas perusahaan terbuka.',
        takeaway: 'Fokuslah pada kualitas bisnisnya, bukan sekadar kode 4 huruf yang berkedip tiap detik.',
      },
      {
        id: 'lesson-orderbook-mechanics',
        title: 'Membaca Bid, Ask/Offer, HAKA, dan HAKI',
        durationMin: 7,
        visualType: 'orderbook-market',
        plainExplanation:
          'Di bursa saham tidak ada kasir yang mematok satu harga tetap. Harga saham terbentuk dari pertemuan langsung antara orang yang ingin membeli (Bid) dan orang yang ingin menjual (Ask/Offer).',
        analogyTitle: 'Analogi: Tawar-Menawar di Pasar Buah',
        storyAnalogy:
          'Di sisi kiri ada antrean pembeli yang menawar mangga Rp 19.800/kg (Bid). Di sisi kanan ada pedagang yang menjual Rp 20.000/kg (Ask). Kalau Anda tidak sabar dan langsung bayar Rp 20.000 agar langsung dapat barangnya, itulah HAKA (Hajar Kanan). Sebaliknya, jika pedagang langsung melepas ke penawar Rp 19.800 agar cepat laku, itulah HAKI (Hajar Kiri).',
        keyPoint: 'Bid adalah antrean beli di sisi kiri, Ask/Offer adalah antrean jual di sisi kanan order book.',
        takeaway: 'Gunakan limit order agar harga beli/jual Anda tetap terkendali dan tidak terpeleset.',
      },
      {
        id: 'lesson-idx-boards-indices',
        title: 'Mengenal IHSG, Blue Chip, dan Indeks Utama',
        durationMin: 7,
        visualType: 'idx-basket',
        plainExplanation:
          'Di Bursa Efek Indonesia ada lebih dari 900 perusahaan. Supaya kita tahu apakah pasar saham Indonesia hari ini sedang sehat atau lesu tanpa mengecek satu per satu, dibuatlah indeks seperti IHSG dan LQ45.',
        analogyTitle: 'Analogi: Rapor Rata-Rata Satu Sekolah',
        storyAnalogy:
          'IHSG ibarat nilai rata-rata seluruh siswa di satu sekolah besar. Sementara indeks LQ45 atau IDX30 ibarat kelas unggulan yang hanya berisi 30–45 siswa paling aktif, nilainya stabil, dan prestasinya jelas. Bagi pemula, jauh lebih aman mulai mengamati saham di "kelas unggulan" (Blue Chip) terlebih dahulu.',
        keyPoint: 'IHSG merangkum seluruh saham di BEI; LQ45 & IDX30 menyaring emiten besar paling likuid.',
        takeaway: 'Pemula lebih tenang memulai dari saham Blue Chip yang ramai diperdagangkan dan transparan.',
      },
    ],
  },
  {
    id: 'track-fundamental-analysis',
    code: 'KELAS 02',
    level: 'Pemula – Menengah',
    title: 'Analisis Fundamental & Laporan Keuangan',
    summary: 'Belajar mengecek kesehatan bisnis, menilai mahal-murahnya harga saham, dan batas aman beli.',
    duration: '3 langkah · 30 mnt',
    lessons: [
      {
        id: 'lesson-financial-statements',
        title: 'Tiga pilar laporan keuangan emiten',
        durationMin: 10,
        visualType: 'financial-health',
        plainExplanation:
          'Laporan keuangan sering terdengar menakutkan, padahal intinya cuma 3 catatan sederhana: berapa untungnya (Laba Rugi), berapa harta vs utangnya (Neraca), dan apakah uang tunainya benar-benar masuk (Arus Kas).',
        analogyTitle: 'Analogi: Cek Kesehatan Keuangan Pribadi',
        storyAnalogy:
          'Bayangkan Anda menilai kondisi keuangan tetangga. Gaji dikurangi pengeluaran bulanannya adalah Laba Rugi. Rumah & tabungan dikurangi cicilan KPR adalah Neraca. Nah, Arus Kas adalah bukti nyata uang tunai di rekening—karena percuma omzet terlihat besar di kertas kalau pelanggannya semua masih ngutang!',
        keyPoint: 'Laba rugi mencatat kinerja, neraca mencatat aset & utang, arus kas membuktikan uang tunai.',
        takeaway: 'Perusahaan sehat selalu mencetak laba bersih yang diiringi arus kas operasi positif.',
      },
      {
        id: 'lesson-relative-valuation',
        title: 'Menilai mahal-murah dengan PER, PBV, dan ROE',
        durationMin: 10,
        visualType: 'valuation-scale',
        plainExplanation:
          'Kesalahan paling umum pemula adalah mengira saham harga Rp 200 pasti lebih murah dari saham Rp 4.000. Di dunia saham, murah atau mahal selalu dibandingkan dengan laba yang dihasilkan perusahaan.',
        analogyTitle: 'Analogi: Membeli Kost-Kostan',
        storyAnalogy:
          'Kost A dijual Rp 1 miliar dengan keuntungan bersih Rp 100 juta/tahun (balik modal 10 tahun → PER 10x). Kost B dijual Rp 500 juta tapi untungnya cuma Rp 10 juta/tahun (balik modal 50 tahun → PER 50x). Meskipun harga Kost B terlihat lebih kecil, sebenarnya Kost A jauh lebih murah dan cepat balik modal!',
        keyPoint: 'PER mengukur berapa tahun laba bersih menutup harga saham; ROE mengukur efisiensi modal.',
        takeaway: 'Selalu bandingkan PER dan PBV sebuah emiten dengan rata-rata 5 tahunnya serta pesaing sesektor.',
      },
      {
        id: 'lesson-margin-of-safety',
        title: 'Margin of Safety: Beli di Harga Diskon',
        durationMin: 10,
        visualType: 'safety-discount',
        plainExplanation:
          'Tidak ada analis di dunia yang tebakannya 100% tepat. Karena masa depan bisnis bisa meleset, investor cerdas selalu menyisakan "bantalan pengaman" dengan membeli saham di bawah harga wajarnya.',
        analogyTitle: 'Analogi: Jembatan Kapasitas 10 Ton untuk Truk 6 Ton',
        storyAnalogy:
          'Saat insinyur membangun jembatan yang akan dilewati truk seberat 6 ton, mereka tidak merancangnya pas-pasan 6 ton—mereka membangunnya kuat menahan 10 ton. Selisih 4 ton itulah Margin of Safety. Di saham, jika nilai wajarnya Rp 5.000, kita menunggu beli di Rp 3.500 (diskon 30%) supaya tetap aman walau ada kejutan.',
        keyPoint: 'Margin of Safety adalah selisih diskon antara nilai wajar bisnis dan harga beli di pasar.',
        takeaway: 'Membeli di harga diskon melindungi modal saat pertumbuhan bisnis melambat dari perkiraan.',
      },
    ],
  },
  {
    id: 'track-technical-analysis',
    code: 'KELAS 03',
    level: 'Menengah',
    title: 'Analisis Teknikal & Struktur Tren',
    summary: 'Membaca arah grafik harga, area pantulan Support/Resistance, dan indikator tanpa pusing.',
    duration: '3 langkah · 25 mnt',
    lessons: [
      {
        id: 'lesson-market-structure',
        title: 'Struktur tren Bullish, Bearish, dan Sideways',
        durationMin: 8,
        visualType: 'trend-stairs',
        plainExplanation:
          'Grafik harga tidak pernah bergerak lurus ke atas atau ke bawah; ia selalu berombak. Tugas pertama kita saat melihat grafik adalah mengenali apakah ombaknya sedang mendaki, menurun, atau datar.',
        analogyTitle: 'Analogi: Mendaki Tangga Gunung',
        storyAnalogy:
          'Tren naik (Bullish) persis seperti orang menaiki anak tangga: melangkah naik, berhenti sebentar tarik napas (koreksi kecil), lalu melangkah lebih tinggi lagi (Higher High, Higher Low). Jangan melawan arus dengan membeli saham yang sedang menuruni tangga (Bearish) sebelum terlihat berhenti turun.',
        keyPoint: 'Tren naik ditandai puncak dan lembah yang terus lebih tinggi dari periode sebelumnya.',
        takeaway: 'Ikuti arah tren utama terlebih dahulu sebelum mencari titik masuk yang ideal.',
      },
      {
        id: 'lesson-support-resistance',
        title: 'Support, Resistance, dan Konfirmasi Volume',
        durationMin: 9,
        visualType: 'support-bounce',
        plainExplanation:
          'Di grafik harga, ada area-area tertentu yang sering menjadi batas psikologis tempat banyak pembeli menunggu (Support) atau tempat banyak penjual mulai ambil untung (Resistance).',
        analogyTitle: 'Analogi: Bola Memantul Antara Lantai dan Langit-Langit',
        storyAnalogy:
          'Bayangkan sebuah bola karet di dalam kamar. Lantai menahan bola agar tidak jatuh lebih dalam—itulah Support. Langit-langit menahan bola agar tidak naik lebih tinggi—itulah Resistance. Jika bola dilempar dengan tenaga super kuat (Volume transaksi besar) hingga menembus langit-langit, ia masuk ke lantai atas (Breakout)!',
        keyPoint: 'Support menahan penurunan harga, Resistance menahan kenaikan, dan Volume mengukur kekuatannya.',
        takeaway: 'Breakout resistance yang disertai lonjakan volume jauh lebih terpercaya dibanding volume sepi.',
      },
      {
        id: 'lesson-indicators-ma-rsi',
        title: 'Moving Average dan RSI sebagai Penyaring',
        durationMin: 8,
        visualType: 'indicator-gauge',
        plainExplanation:
          'Indikator teknikal bukan bola kristal peramal masa depan, melainkan alat bantu sederhana untuk merapikan fluktuasi harian (Moving Average) dan mengukur apakah harga sudah terlalu panas atau terlalu dingin (RSI).',
        analogyTitle: 'Analogi: Spidometer dan Indikator Suhu Mesin Mobil',
        storyAnalogy:
          'Garis Moving Average (MA 20) ibarat jalur rata-rata jalan tol yang membuat kita tetap melihat arah lurus tanpa pusing oleh belokan kecil. Sementara RSI (skala 0–100) ibarat jarum suhu mesin mobil: di atas 70 mesin sudah kepanasan (jenuh beli/overbought), di bawah 30 mesin terlalu dingin (jenuh jual/oversold).',
        keyPoint: 'MA memetakan rata-rata arah tren; RSI mengukur kejenuhan beli atau jual.',
        takeaway: 'Cukup pakai 2 indikator yang saling melengkapi agar layar grafik tetap bersih dan mudah dibaca.',
      },
    ],
  },
  {
    id: 'track-risk-management',
    code: 'KELAS 04',
    level: 'Semua Tingkat',
    title: 'Manajemen Risiko & Psikologi Pasar',
    summary: 'Cara menjaga modal agar tidak habis dalam satu kesalahan, strategi cicil rutin, dan melawan FOMO.',
    duration: '3 langkah · 20 mnt',
    lessons: [
      {
        id: 'lesson-position-sizing',
        title: 'Aturan Ukuran Posisi & Batas Stop Loss',
        durationMin: 7,
        visualType: 'position-shield',
        plainExplanation:
          'Investor profesional tidak hanya memikirkan berapa besar potensi untungnya, tetapi pertama-tama menghitung: "Kalau analisis saya salah, maksimal saya rugi berapa rupiah?"',
        analogyTitle: 'Analogi: Sabuk Pengaman & Sekat Kapal',
        storyAnalogy:
          'Kapal besar dirancang punya banyak sekat ruang kedap air. Jika satu ruang bocor menabrak karang, air hanya masuk ke satu ruang saja sehingga kapal tidak tenggelam. Begitu juga portofolio Anda: batasi risiko rugi per transaksi sekitar 1%–2% dari total modal agar satu keputusan keliru tidak pernah menghancurkan tabungan Anda.',
        keyPoint: 'Batasi kerugian maksimal per transaksi di kisaran 1%–2% dari total modal portofolio.',
        takeaway: 'Menjaga modal tetap utuh jauh lebih penting daripada mengejar satu kali cuan besar.',
      },
      {
        id: 'lesson-dca-rebalancing',
        title: 'Dollar Cost Averaging (DCA) & Diversifikasi',
        durationMin: 6,
        visualType: 'dca-calendar',
        plainExplanation:
          'Daripada pusing menebak kapan hari terbaik membeli saham, Anda bisa mencicil dengan nominal tetap setiap bulan (DCA) dan menyebarnya ke beberapa sektor bisnis yang berbeda.',
        analogyTitle: 'Analogi: Jangan Taruh Semua Telur di Satu Keranjang',
        storyAnalogy:
          'Jika Anda membawa 10 telur dalam satu keranjang lalu tersandung, semua telur pecah. Tapi jika dibagi ke 4 keranjang berbeda (misal perbankan, barang konsumsi, telekomunikasi, energi), saat satu sektor sedang lesu, sektor lain tetap menopang portofolio Anda.',
        keyPoint: 'Pembelian berkala meratakan harga beli, dan diversifikasi meredam guncangan satu sektor.',
        takeaway: 'Tinjau bobot sektor tiap 3–6 bulan agar portofolio tetap seimbang dan tenang.',
      },
      {
        id: 'lesson-investment-thesis',
        title: 'Menulis Tesis Investasi & Melawan FOMO',
        durationMin: 7,
        visualType: 'thesis-compass',
        plainExplanation:
          'Musuh terbesar investor di pasar modal bukan pasar itu sendiri, melainkan emosi kita sendiri: takut ketinggalan saat harga hijau (FOMO) dan panik saat harga merah.',
        analogyTitle: 'Analogi: Daftar Belanja Sebelum Masuk Supermarket',
        storyAnalogy:
          'Kalau masuk supermarket dalam keadaan lapar tanpa daftar belanja, kita pasti tergoda membeli jajanan yang tidak dibutuhkan. Di pasar saham, "daftar belanja" itu adalah Tesis Investasi: tulis 3 baris alasan beli, target harga wajar, dan syarat kapan harus jual SEBELUM bursa buka.',
        keyPoint: 'Catat alasan beli, valuasi wajar, dan batas risiko secara tertulis sebelum menekan tombol beli.',
        takeaway: 'Catatan riset sederhana menjaga pikiran tetap dingin saat grup chat sedang heboh.',
      },
    ],
  },
  {
    id: 'track-practical-broker-guide',
    code: 'KELAS 05',
    level: 'Pemula Praktis',
    title: 'Praktik Daftar RDN & Cara Beli Saham (Stockbit / Ajaib)',
    summary: 'Panduan langkah demi langkah dari nol: daftar sekuritas resmi OJK, buka RDN, top-up dana, beli lot pertama, hingga tarik hasil jual.',
    duration: '4 langkah · 25 mnt',
    lessons: [
      {
        id: 'lesson-choose-broker-docs',
        title: 'Memilih Aplikasi Sekuritas OJK & Daftar Akun (KYC)',
        durationMin: 6,
        visualType: 'broker-app-signup',
        plainExplanation:
          'Untuk membeli saham di BEI, kita perlu mendaftar lewat perusahaan sekuritas resmi yang diawasi OJK—contoh aplikasi yang populer dan ramah pemula adalah Stockbit Sekuritas atau Ajaib Sekuritas. Proses daftarnya 100% online lewat HP dalam 5–10 menit: cukup siapkan e-KTP, foto selfie verifikasi, nomor HP/email aktif, dan nomor rekening bank pribadi Anda.',
        analogyTitle: 'Analogi: Membuka Rekening Bank Digital di HP',
        storyAnalogy:
          'Dulu beli saham harus datang ke kantor broker sambil bawa tumpukan formulir kertas. Sekarang persis seperti daftar bank digital: unduh aplikasi Stockbit atau Ajaib dari Play Store/App Store, foto e-KTP, isi profil risiko singkat, tanda tangan digital, lalu tunggu verifikasi otomatis tanpa perlu keluar rumah.',
        keyPoint: 'Pastikan aplikasi sekuritas pilihan Anda terdaftar resmi di OJK dan anggota bursa BEI.',
        takeaway: 'Gunakan data asli sesuai e-KTP dan rekening bank atas nama sendiri agar verifikasi RDN langsung disetujui.',
      },
      {
        id: 'lesson-rdn-topup-safety',
        title: 'Mengenal RDN & Cara Top-Up Dana dengan Aman',
        durationMin: 6,
        visualType: 'rdn-wallet-topup',
        plainExplanation:
          'Setelah akun disetujui (umumnya 1 hari kerja), Anda otomatis mendapatkan RDN (Rekening Dana Nasabah) di bank partner (seperti Bank Jago, BCA, atau Mandiri) atas nama Anda sendiri. Untuk mulai membeli saham, cukup transfer dana dingin dari m-banking Anda ke nomor rekening RDN tersebut—seperti transfer antar bank biasa.',
        analogyTitle: 'Analogi: Dompet Pribadi di Brankas Bank Resmi',
        storyAnalogy:
          'Bayangkan RDN seperti loker uang pribadi di bank yang kuncinya hanya atas nama Anda. Aplikasi seperti Stockbit atau Ajaib hanyalah "jendela" untuk menekan tombol beli/jual. Bahkan jika aplikasi sedang gangguan, uang Anda tetap aman di bank RDN dan saham Anda tercatat resmi atas nama Anda di KSEI (bisa dicek lewat situs AKSes KSEI).',
        keyPoint: 'RDN adalah rekening bank atas nama investor sendiri untuk menampung dana beli, hasil jual, dan dividen.',
        takeaway: 'Mulai top-up dengan dana dingin kecil dulu (misal Rp 100.000 – Rp 500.000) agar terbiasa dengan alur aplikasi.',
      },
      {
        id: 'lesson-first-buy-order',
        title: 'Langkah Membeli Saham Pertama (Lot, Order Book & Match)',
        durationMin: 7,
        visualType: 'first-buy-click',
        plainExplanation:
          'Di aplikasi Stockbit atau Ajaib: (1) Ketik kode 4 huruf saham di kolom pencarian, (2) Perhatikan harga pasar & papan Order Book (Bid/Ask), (3) Tekan tombol Beli/Buy, (4) Masukkan harga beli (Limit Order) dan jumlah Lot (1 lot = 100 lembar), (5) Cek estimasi biaya broker (~0,15%), lalu konfirmasi. Jika harga cocok dengan penjual, status pesanan berubah dari Open menjadi Match!',
        analogyTitle: 'Analogi: Checkout Belanja di Marketplace',
        storyAnalogy:
          'Membeli saham di aplikasi semudah belanja online: pilih produknya (kode emiten), tentukan jumlahnya (minimal 1 lot), cek total harga plus biaya admin kecil (broker fee), lalu klik konfirmasi. Kalau harga Anda sama dengan harga jual terendah (Ask/HAKA), transaksi langsung berhasil (Match) dalam hitungan detik!',
        keyPoint: 'Pembelian minimal 1 lot (100 lembar) dilakukan pada jam bursa BEI (Senin–Jumat, 09.00–15.49 WIB).',
        takeaway: 'Untuk transaksi pertama, praktikkan membeli 1 lot saham Blue Chip likuid agar langsung merasakan alur Match.',
      },
      {
        id: 'lesson-monitor-sell-withdraw',
        title: 'Cek Portofolio, Jual Saham & Tarik Dana (Aturan T+2)',
        durationMin: 6,
        visualType: 'portfolio-withdraw',
        plainExplanation:
          'Saham yang sudah Match langsung muncul di tab Portfolio lengkap dengan harga beli rata-rata dan Unrealized P&L (untung/rugi berjalan). Kapan pun Anda ingin menjual, klik sahamnya lalu tekan Jual/Sell. Dana hasil penjualan akan masuk ke RDN secara penuh dalam 2 hari bursa (T+2) dan bisa langsung ditarik (Withdraw) ke rekening bank pribadi Anda.',
        analogyTitle: 'Analogi: Dana Penjualan E-Commerce Cair ke Rekening',
        storyAnalogy:
          'Saat Anda menjual barang di marketplace, uangnya tidak langsung pindah ke rekening bank detik itu juga melainkan melalui proses penyelesaian resmi dulu. Di BEI, siklus penyelesaian resminya adalah T+2 (2 hari kerja bursa)—setelah cair ke RDN, dana bebas Anda tarik kapan saja.',
        keyPoint: 'Hasil penjualan saham diselesaikan dalam T+2 (2 hari bursa) sebelum bisa ditarik ke rekening bank pribadi.',
        takeaway: 'Selalu pisahkan dana kebutuhan mendesak agar Anda tidak terpaksa menjual saham saat pasar sedang merah.',
      },
    ],
  },
];

export const GLOSSARY_TERMS: GlossaryTerm[] = [
  // --- DASAR & PASAR ---
  {
    id: 'term-ihsg',
    term: 'IHSG',
    shortName: 'Indeks Harga Saham Gabungan',
    category: 'Dasar & Pasar',
    summary: 'Indeks acuan yang mengukur kinerja rata-rata seluruh saham yang tercatat di Bursa Efek Indonesia.',
    example: 'Kenaikan IHSG 1,2% menandakan mayoritas saham berkapitalisasi besar sedang menguat.',
    riskTag: 'Populer Pemula',
  },
  {
    id: 'term-bei-idx',
    term: 'BEI (IDX)',
    shortName: 'Bursa Efek Indonesia / Indonesia Stock Exchange',
    category: 'Dasar & Pasar',
    summary: 'Lembaga resmi penyelenggara dan penyedia sistem perdagangan saham, obligasi, dan derivatif di Indonesia yang diawasi OJK.',
    example: 'Seluruh transaksi jual-beli saham perusahaan terbuka di Indonesia berlangsung melalui sistem perdagangan BEI (IDX).',
    riskTag: 'Populer Pemula',
  },
  {
    id: 'term-emiten',
    term: 'Emiten',
    shortName: 'Perusahaan Terbuka (Tbk)',
    category: 'Dasar & Pasar',
    summary: 'Perusahaan atau pihak yang menerbitkan dan menawarkan saham atau obligasi kepada publik melalui pasar modal untuk menghimpun dana.',
    example: 'Setelah resmi IPO di BEI, perusahaan berubah status menjadi emiten dengan akhiran Tbk di belakang namanya.',
    riskTag: 'Populer Pemula',
  },
  {
    id: 'term-sekuritas',
    term: 'Sekuritas',
    shortName: 'Perusahaan Efek',
    category: 'Dasar & Pasar',
    summary: 'Perusahaan berizin OJK yang menyediakan aplikasi trading, pembukaan RDN, riset pasar, dan akses resmi bagi investor untuk bertransaksi di BEI.',
    example: 'Investor ritel tidak bisa membeli saham langsung ke BEI, melainkan harus mendaftar terlebih dahulu di perusahaan sekuritas resmi.',
    riskTag: 'Populer Pemula',
  },
  {
    id: 'term-pialang',
    term: 'Pialang (Broker)',
    shortName: 'Perantara Pedagang Efek',
    category: 'Dasar & Pasar',
    summary: 'Pihak perantara yang mengeksekusi pesanan beli dan jual saham milik investor di bursa, dan memperoleh imbalan berupa biaya transaksi (broker fee).',
    example: 'Setiap kali order beli atau jual Anda match di aplikasi, pialang mengenakan biaya transaksi kecil sekitar 0,15%–0,25%.',
  },
  {
    id: 'term-ritel',
    term: 'Investor Ritel',
    shortName: 'Retail Investor / Investor Individu',
    category: 'Dasar & Pasar',
    summary: 'Investor perorangan yang berinvestasi atau trading saham menggunakan modal pribadi, berbeda dengan investor institusi seperti dana pensiun atau manajer investasi.',
    example: 'Sebagian besar pengguna aplikasi sekuritas di Indonesia merupakan investor ritel yang membeli saham mulai dari 1 lot.',
    riskTag: 'Populer Pemula',
  },
  {
    id: 'term-fca',
    term: 'FCA',
    shortName: 'Full Call Auction (Papan Pemantauan Khusus)',
    category: 'Dasar & Pasar',
    summary: 'Mekanisme perdagangan lelang berkala di Papan Pemantauan Khusus BEI (notasi X) di mana order dikumpulkan lalu dicocokkan pada sesi tertentu tanpa transaksi terus-menerus.',
    example: 'Saham yang masuk papan FCA biasanya memiliki likuiditas rendah atau kondisi khusus, serta batas auto rejection harian yang berbeda (Rp 1–Rp 10 atau ±10%).',
    riskTag: 'Waspada Risiko',
  },
  {
    id: 'term-notasi-khusus',
    term: 'Notasi Khusus',
    shortName: 'Tanda Peringatan BEI (X, E, L, M, dll.)',
    category: 'Dasar & Pasar',
    summary: 'Kode huruf di belakang ticker saham yang diberikan BEI sebagai pengingat cepat kondisi tertentu emiten, seperti ekuitas negatif (E), telat lapor keuangan (L), atau masuk papan pemantauan khusus (X).',
    example: 'Sebelum membeli saham, selalu cek apakah ada huruf Notasi Khusus di sebelah kode emiten agar memahami risikonya.',
    riskTag: 'Waspada Risiko',
  },
  {
    id: 'term-bull-market',
    term: 'Bull Market',
    shortName: 'Pasar Bullish',
    category: 'Dasar & Pasar',
    summary: 'Kondisi pasar ketika harga saham cenderung naik secara berkelanjutan (umumnya >20% dari titik terendah) didorong optimisme ekonomi.',
    example: 'Saat Bull Market, aliran dana asing deras masuk dan mayoritas saham berkapitalisasi besar mencetak rekor tertinggi baru.',
    riskTag: 'Populer Pemula',
  },
  {
    id: 'term-ath',
    term: 'ATH',
    shortName: 'All-Time High (Harga Tertinggi Sepanjang Masa)',
    category: 'Dasar & Pasar',
    summary: 'Level harga tertinggi yang pernah dicapai oleh suatu saham atau indeks sejak pertama kali tercatat di bursa.',
    example: 'Saham perbankan unggulan yang menembus ATH dengan volume besar menandakan tidak ada lagi penjual nyangkut di atas harga tersebut (blue sky territory).',
    riskTag: 'Populer Pemula',
  },
  {
    id: 'term-bear-market',
    term: 'Bear Market',
    shortName: 'Pasar Bearish',
    category: 'Dasar & Pasar',
    summary: 'Kondisi pasar ketika harga saham turun berkepanjangan (umumnya turun >20% dari puncak) disertai sentimen pesimistis.',
    example: 'Pada fase Bear Market, investor nilai biasanya menyiapkan kas untuk mencicil saham fundamental kuat di harga diskon.',
    riskTag: 'Populer Pemula',
  },
  {
    id: 'term-sideways',
    term: 'Sideways',
    shortName: 'Konsolidasi',
    category: 'Dasar & Pasar',
    summary: 'Fase pergerakan harga yang mendatar dalam rentang batas bawah dan atas tertentu tanpa tren naik atau turun yang kuat.',
    example: 'Saham bergerak sideways di rentang Rp 1.200–Rp 1.300 selama dua bulan sambil menunggu rilis laporan keuangan.',
  },
  {
    id: 'term-ipo',
    term: 'IPO',
    shortName: 'Initial Public Offering',
    category: 'Dasar & Pasar',
    summary: 'Penawaran umum perdana saat perusahaan swasta pertama kali menjual sahamnya ke publik dan resmi melantai di bursa (Tbk).',
    example: 'Investor ritel dapat memesan saham IPO melalui sistem e-IPO sebelum tanggal pencatatan resmi di BEI.',
    riskTag: 'Populer Pemula',
  },
  {
    id: 'term-lot',
    term: 'Lot',
    category: 'Dasar & Pasar',
    summary: 'Satuan standar perdagangan saham di BEI yang berisi 100 lembar saham per satu lot.',
    example: 'Membeli 5 lot saham seharga Rp 1.000 membutuhkan dana Rp 500.000 di luar biaya broker.',
    riskTag: 'Populer Pemula',
  },
  {
    id: 'term-blue-chip',
    term: 'Blue Chip',
    shortName: 'First Liner',
    category: 'Dasar & Pasar',
    summary: 'Saham perusahaan berkapitalisasi besar dengan reputasi panjang, likuiditas tinggi, dan rekam jejak laba stabil.',
    example: 'Emiten perbankan besar dan barang konsumsi utama yang menjadi penggerak IHSG umumnya masuk kategori Blue Chip.',
    riskTag: 'Populer Pemula',
  },
  {
    id: 'term-dca',
    term: 'DCA',
    shortName: 'Dollar Cost Averaging',
    category: 'Dasar & Pasar',
    summary: 'Strategi membeli saham secara rutin dengan nominal uang tetap setiap periode (misal bulanan) tanpa menebak titik terendah pasar.',
    example: 'Rutin membeli saham Blue Chip Rp 1 juta tiap tanggal gajian membuat harga beli rata-rata tetap terkendali.',
    riskTag: 'Strategi',
  },
  {
    id: 'term-compounding-interest',
    term: 'Compounding Interest',
    shortName: 'Bunga Berbunga / Efek Bola Salju',
    category: 'Dasar & Pasar',
    summary: 'Proses imbal hasil dan dividen yang diinvestasikan kembali ikut menghasilkan keuntungan baru sehingga pertumbuhan aset melaju eksponensial.',
    example: 'Dividen yang dibelikan lot saham tambahan tiap tahun akan memperbesar dividen di tahun-tahun berikutnya.',
    riskTag: 'Populer Pemula',
  },
  {
    id: 'term-warrant',
    term: 'Warrant (Waran)',
    shortName: 'Waran Seri / Waran Terstruktur',
    category: 'Dasar & Pasar',
    summary: 'Efek turunan yang memberi hak (bukan kewajiban) kepada pemegangnya untuk membeli saham induk pada harga pelaksanaan tertentu sebelum tanggal jatuh tempo.',
    example: 'Harga waran bisa naik-turun sangat ekstrem dan nilainya bisa menjadi Rp 1 atau hangus jika melewati tanggal kedaluwarsa.',
    riskTag: 'Waspada Risiko',
  },
  {
    id: 'term-porto',
    term: 'Porto (Portofolio)',
    shortName: 'Susunan Aset Investasi',
    category: 'Dasar & Pasar',
    summary: 'Kumpulan seluruh saham dan kas RDN yang dimiliki seorang investor beserta komposisi bobot dan kinerja keuntungannya.',
    example: 'Investor menjaga porto tetap seimbang dengan membagi bobot ke sektor perbankan, konsumsi, dan energi.',
    riskTag: 'Populer Pemula',
  },
  {
    id: 'term-pnl',
    term: 'P&L',
    shortName: 'Profit and Loss',
    category: 'Dasar & Pasar',
    summary: 'Ringkasan laba atau rugi investasi/trading, terdiri dari Unrealized P&L (masih berjalan/floating) dan Realized P&L (sudah terjual).',
    example: 'Meski Unrealized P&L terlihat +15%, keuntungan baru benar-benar masuk ke kas RDN setelah saham dijual (Realized P&L).',
    riskTag: 'Populer Pemula',
  },
  {
    id: 'term-ara-arb',
    term: 'ARA & ARB',
    shortName: 'Auto Rejection Atas & Bawah',
    category: 'Dasar & Pasar',
    summary: 'Batas persentase kenaikan (ARA) dan penurunan (ARB) harga saham maksimum dalam satu hari bursa.',
    example: 'Sistem bursa otomatis menolak pesanan beli di atas batas ARA agar volatilitas harga tetap terkendali.',
  },
  {
    id: 'term-rdn',
    term: 'RDN',
    shortName: 'Rekening Dana Nasabah',
    category: 'Dasar & Pasar',
    summary: 'Rekening bank khusus atas nama investor sendiri yang terhubung dengan akun sekuritas untuk menampung dana transaksi saham dan dividen.',
    example: 'Semua hasil penjualan saham dan dividen tunai akan otomatis cair ke RDN Anda.',
  },
  {
    id: 'term-cut-loss',
    term: 'Cut Loss',
    shortName: 'Batas Rugi',
    category: 'Dasar & Pasar',
    summary: 'Tindakan menjual saham dalam posisi rugi secara terencana untuk mencegah kerugian membesar ketika tesis atau tren patah.',
    example: 'Trader memasang batas Cut Loss 5% di bawah area support agar modal tetap terlindungi.',
    riskTag: 'Strategi',
  },
  {
    id: 'term-average-down',
    term: 'Average Down & Up',
    category: 'Dasar & Pasar',
    summary: 'Average Down berarti membeli lagi saat harga turun untuk menurunkan harga rata-rata; Average Up berarti menambah posisi saat tren menguat.',
    example: 'Average Down hanya bijak dilakukan pada saham berfundamental sehat, bukan saham yang kinerjanya terus merosot.',
    riskTag: 'Strategi',
  },
  {
    id: 'term-uma',
    term: 'UMA',
    shortName: 'Unusual Market Activity',
    category: 'Dasar & Pasar',
    summary: 'Peringatan resmi dari BEI ketika suatu saham mengalami lonjakan atau penurunan harga maupun aktivitas transaksi yang tidak wajar dibanding biasanya.',
    example: 'Pengumuman UMA bukan berarti saham pasti melanggar aturan, tetapi menjadi sinyal bagi investor untuk lebih berhati-hati dan mengecek keterbukaan informasi.',
    riskTag: 'Waspada Risiko',
  },
  {
    id: 'term-suspend',
    term: 'Suspend',
    shortName: 'Penghentian Perdagangan Sementara',
    category: 'Dasar & Pasar',
    summary: 'Penghentian sementara transaksi suatu saham oleh BEI dalam rangka cooling down akibat pergerakan harga ekstrem atau karena emiten belum memenuhi kewajiban bursa.',
    example: 'Selama saham disuspend, investor tidak dapat membeli maupun menjual saham tersebut di pasar reguler hingga suspensi dibuka kembali.',
    riskTag: 'Waspada Risiko',
  },

  // --- ORDER & TRANSAKSI ---
  {
    id: 'term-bid',
    term: 'Bid',
    shortName: 'Harga Permintaan Beli',
    category: 'Order & Transaksi',
    summary: 'Sisi kiri pada papan order book yang menampilkan daftar antrean harga dan jumlah lot dari para calon pembeli saham.',
    example: 'Jika antrean Bid tertinggi ada di Rp 4.000, artinya pembeli terdepan bersedia membeli di harga tersebut.',
    riskTag: 'Populer Pemula',
  },
  {
    id: 'term-ask',
    term: 'Ask (Offer)',
    shortName: 'Harga Penawaran Jual',
    category: 'Order & Transaksi',
    summary: 'Sisi kanan pada papan order book yang menampilkan daftar antrean harga dan jumlah lot dari para penjual saham.',
    example: 'Membeli langsung di harga Ask terendah (HAKA) membuat pesanan Anda langsung tereksekusi tanpa mengantre.',
    riskTag: 'Populer Pemula',
  },
  {
    id: 'term-freq',
    term: 'Freq (Frequency)',
    shortName: 'Frekuensi Transaksi',
    category: 'Order & Transaksi',
    summary: 'Jumlah berapa kali transaksi jual-beli yang berhasil terjadi (match) pada suatu saham dalam satu hari bursa.',
    example: 'Lonjakan Freq secara tiba-tiba disertai kenaikan volume menandakan saham sedang sangat aktif diperdagangkan pasar.',
  },
  {
    id: 'term-match',
    term: 'Match (Matched)',
    shortName: 'Order Tereksekusi',
    category: 'Order & Transaksi',
    summary: 'Status pesanan beli atau jual yang sudah bertemu lawan transaksi pada harga yang sesuai sehingga transaksi resmi terjadi.',
    example: 'Begitu status order beli berubah menjadi Match, saham langsung masuk ke dalam portofolio Anda.',
    riskTag: 'Populer Pemula',
  },
  {
    id: 'term-pending',
    term: 'Pending',
    shortName: 'Order Tertunda',
    category: 'Order & Transaksi',
    summary: 'Status pesanan yang belum tereksekusi karena masih menunggu antrean harga di pasar atau menunggu syarat pemicu (trigger) auto-order terpenuhi.',
    example: 'Order beli yang dipasang di bawah harga pasar saat ini akan berstatus Pending/Open hingga harga turun menyentuhnya.',
  },
  {
    id: 'term-active-order',
    term: 'Active Order (Open Order)',
    shortName: 'Pesanan Aktif di Bursa',
    category: 'Order & Transaksi',
    summary: 'Pesanan beli atau jual yang sudah diterima sistem bursa dan masih aktif mengantre di order book karena belum match seluruhnya.',
    example: 'Selama masih berstatus Active Order, Anda masih dapat mengubah harga/lot (Amend) atau membatalkannya (Withdraw).',
  },
  {
    id: 'term-gtc',
    term: 'GTC',
    shortName: 'Good Till Cancelled',
    category: 'Order & Transaksi',
    summary: 'Instruksi masa berlaku order yang tetap aktif secara otomatis dari hari ke hari hingga pesanan terpenuhi (match) atau dibatalkan manual oleh investor.',
    example: 'Karyawan sibuk memakai order GTC agar target jual atau Stop Loss tetap aktif berhari-hari tanpa perlu input ulang tiap pagi.',
    riskTag: 'Strategi',
  },
  {
    id: 'term-gfd',
    term: 'GFD',
    shortName: 'Good For Day',
    category: 'Order & Transaksi',
    summary: 'Instruksi masa berlaku order standar yang hanya aktif pada satu hari bursa berjalan; jika belum match hingga penutupan pasar, order otomatis batal.',
    example: 'Sebagian besar pesanan beli/jual manual di aplikasi sekuritas menggunakan pengaturan default GFD.',
  },
  {
    id: 'term-amend',
    term: 'Amend',
    shortName: 'Ubah Order Aktif',
    category: 'Order & Transaksi',
    summary: 'Fitur untuk mengubah harga atau mengurangi/menambah jumlah lot pada Active Order yang belum match tanpa perlu membuat pesanan baru dari awal.',
    example: 'Jika harga saham naik menjauhi antrean beli Anda, lakukan Amend untuk menyesuaikan harga antrean agar cepat match.',
  },
  {
    id: 'term-stop-loss',
    term: 'Stop Loss (SL)',
    shortName: 'Batas Rugi Otomatis',
    category: 'Order & Transaksi',
    summary: 'Order bersyarat untuk menjual saham secara otomatis apabila harga turun menyentuh level batas rugi yang telah ditetapkan sebelumnya.',
    example: 'Beli di Rp 1.000 dengan Stop Loss di Rp 950 membatasi potensi kerugian maksimal di kisaran -5%.',
    riskTag: 'Strategi',
  },
  {
    id: 'term-take-profit',
    term: 'Take Profit (TP)',
    shortName: 'Target Realisasi Cuan',
    category: 'Order & Transaksi',
    summary: 'Order atau rencana penjualan saham saat harga mencapai target keuntungan tertentu untuk mengunci profit menjadi kas RDN.',
    example: 'Trader memasang Take Profit bertahap di +10% dan +20% agar keuntungan tidak hilang jika harga berbalik arah.',
    riskTag: 'Strategi',
  },
  {
    id: 'term-day-trade',
    term: 'Day Trade',
    shortName: 'Perdagangan Harian (Intraday)',
    category: 'Order & Transaksi',
    summary: 'Aktivitas membeli dan menjual saham yang sama dalam satu hari bursa sehingga tidak ada posisi yang menginap hingga hari berikutnya.',
    example: 'Pelaku Day Trade biasanya fokus pada saham likuid bervolatilitas tinggi dan menutup semua posisi sebelum pukul 15.49 WIB.',
    riskTag: 'Strategi',
  },
  {
    id: 'term-trading-limit',
    term: 'Trading Limit',
    shortName: 'Batas Daya Beli Sekuritas',
    category: 'Order & Transaksi',
    summary: 'Batas maksimal nilai pembelian saham yang diberikan sekuritas berdasarkan jaminan kas RDN dan nilai portofolio saham (haircut) nasabah.',
    example: 'Jika Anda memakai Trading Limit melebihi kas RDN, dana harus dilunasi sebelum jatuh tempo T+2 agar terhindar dari denda atau forced sell.',
    riskTag: 'Waspada Risiko',
  },
  {
    id: 'term-leverage',
    term: 'Leverage',
    shortName: 'Daya Ungkit / Fasilitas Margin',
    category: 'Order & Transaksi',
    summary: 'Penggunaan dana pinjaman (seperti akun margin atau trading limit) untuk membeli saham melebihi modal kas sendiri demi memperbesar potensi return.',
    example: 'Leverage ibarat pedang bermata dua: memperbesar keuntungan saat harga naik, tetapi juga melipatgandakan kerugian saat harga turun.',
    riskTag: 'Waspada Risiko',
  },
  {
    id: 'term-margin',
    term: 'Margin',
    shortName: 'Fasilitas Pembiayaan / Akun Margin',
    category: 'Order & Transaksi',
    summary: 'Fasilitas pinjaman dana berbunga dari sekuritas untuk membeli saham tertentu dengan menjaminkan kas dan portofolio saham milik nasabah.',
    example: 'Jika nilai jaminan turun tajam, sekuritas akan mengirim Margin Call dan dapat melakukan penjualan paksa (forced sell).',
    riskTag: 'Waspada Risiko',
  },
  {
    id: 'term-pasar-nego',
    term: 'Pasar Nego',
    shortName: 'Pasar Negosiasi (NG)',
    category: 'Order & Transaksi',
    summary: 'Papan transaksi di BEI tempat pembeli dan penjual menyepakati harga serta jumlah saham secara langsung (tawar-menawar pribadi) melalui broker di luar papan reguler.',
    example: 'Pasar Nego sering dipakai untuk transaksi blok bernilai besar (crossing), transaksi di bawah 1 lot (odd lot), atau jual-beli di luar batas ARA/ARB reguler.',
  },

  // --- ISTILAH RETAIL & BURSA ---
  {
    id: 'term-haka',
    term: 'HAKA',
    shortName: 'Hajar Kanan',
    category: 'Istilah Retail & Bursa',
    summary: 'Membeli saham langsung pada harga antrean jual (Offer) di sisi kanan order book agar order langsung tereksekusi tanpa mengantre.',
    example: 'Saat saham breakout dengan volume besar, banyak trader melakukan HAKA agar tidak ketinggalan kenaikan.',
    riskTag: 'Populer Pemula',
  },
  {
    id: 'term-haki',
    term: 'HAKI',
    shortName: 'Hajar Kiri',
    category: 'Istilah Retail & Bursa',
    summary: 'Menjual saham langsung pada harga antrean beli (Bid) di sisi kiri order book agar saham langsung terjual seketika.',
    example: 'Ketika sentimen negatif mendadak muncul, sebagian pelaku pasar memilih HAKI demi segera mengamankan kas.',
    riskTag: 'Populer Pemula',
  },
  {
    id: 'term-saham-gorengan',
    term: 'Saham Gorengan',
    shortName: 'Third Liner Spekulatif',
    category: 'Istilah Retail & Bursa',
    summary: 'Istilah populer untuk saham berkapitalisasi kecil dengan fundamental lemah/tidak jelas yang harganya naik-turun ekstrem akibat spekulasi.',
    example: 'Saham gorengan bisa ARA berhari-hari lalu tiba-tiba ARB berjilid-jilid sehingga investor ritel sulit keluar.',
    riskTag: 'Waspada Risiko',
  },
  {
    id: 'term-saham-konglo',
    term: 'Saham Konglo',
    shortName: 'Saham Grup Konglomerasi',
    category: 'Istilah Retail & Bursa',
    summary: 'Saham emiten yang dikendalikan grup usaha konglomerasi besar Indonesia; sering bergerak lincah mengikuti sentimen aksi korporasi atau proyek grup.',
    example: 'Saham konglo kerap menarik minat pasar saat ada kabar ekspansi energi baru, akuisisi, atau masuk indeks global.',
    riskTag: 'Populer Pemula',
  },
  {
    id: 'term-bandar',
    term: 'Bandar / Market Maker',
    shortName: 'Big Player',
    category: 'Istilah Retail & Bursa',
    summary: 'Pelaku pasar bermodal sangat besar (institusi atau pemodal besar) yang aktivitas akumulasi dan distribusinya mampu memengaruhi arah harga jangka pendek.',
    example: 'Analis aliran dana memantau broker summary untuk melihat apakah pihak bermodal besar sedang akumulasi atau distribusi.',
  },
  {
    id: 'term-bandarmology',
    term: 'Bandarmology',
    shortName: 'Analisis Aliran Dana / Broker Summary',
    category: 'Istilah Retail & Bursa',
    summary: 'Metode analisis populer di pasar modal Indonesia yang mempelajari perpindahan kepemilikan saham antara pemodal besar (akumulasi/distribusi) dan ritel lewat data broker summary.',
    example: 'Pelaku bandarmology mencari saham yang sedang diakumulasi secara konsisten oleh beberapa broker besar saat harga masih tenang.',
    riskTag: 'Strategi',
  },
  {
    id: 'term-insider',
    term: 'Insider (Insider Trading)',
    shortName: 'Transaksi Orang Dalam',
    category: 'Istilah Retail & Bursa',
    summary: 'Orang dalam perusahaan (direksi, komisaris, pengendali) yang memiliki informasi material belum dipublikasikan; memanfaatkannya untuk keuntungan pribadi (insider trading) adalah tindakan ilegal.',
    example: 'Transaksi legal oleh direksi atau pemegang saham >5% wajib dilaporkan secara terbuka kepada OJK dan BEI melalui keterbukaan informasi.',
    riskTag: 'Waspada Risiko',
  },
  {
    id: 'term-whale',
    term: 'Whale',
    shortName: 'Pemodal Raksasa (Paus)',
    category: 'Istilah Retail & Bursa',
    summary: 'Individu super kaya, dana pensiun, atau institusi besar dengan modal sangat masif yang sekali masuk atau keluar dapat menggerakkan harga pasar secara signifikan.',
    example: 'Aksi beli masif dari Whale pada saham tertentu sering terlihat dari lonjakan transaksi bernilai puluhan miliar dalam waktu singkat.',
  },
  {
    id: 'term-spekulasi',
    term: 'Spekulasi',
    shortName: 'Speculation',
    category: 'Istilah Retail & Bursa',
    summary: 'Membeli saham dengan harapan meraih keuntungan cepat dari fluktuasi harga jangka pendek tanpa dasar analisis fundamental yang kuat, disertai risiko rugi tinggi.',
    example: 'Membeli saham yang baru naik ratusan persen hanya karena rumor media sosial termasuk tindakan spekulasi, bukan investasi.',
    riskTag: 'Waspada Risiko',
  },
  {
    id: 'term-nyangkut',
    term: 'Nyangkut',
    shortName: 'Floating Loss Dalam',
    category: 'Istilah Retail & Bursa',
    summary: 'Kondisi investor yang terlanjur membeli saham di harga pucuk lalu harga anjlok jauh sehingga enggan menjual rugi.',
    example: 'Membeli tanpa rencana Cut Loss saat harga sudah naik puluhan persen sangat rawan membuat investor nyangkut.',
    riskTag: 'Waspada Risiko',
  },
  {
    id: 'term-fomo',
    term: 'FOMO',
    shortName: 'Fear of Missing Out',
    category: 'Istilah Retail & Bursa',
    summary: 'Rasa takut ketinggalan cuan yang mendorong investor membeli saham secara impulsif hanya karena sedang ramai dibicarakan.',
    example: 'Keputusan FOMO biasanya berakhir membeli di area puncak tepat saat pemodal awal mulai ambil untung.',
    riskTag: 'Waspada Risiko',
  },
  {
    id: 'term-pompom',
    term: 'Pompom',
    shortName: 'Pump and Dump',
    category: 'Istilah Retail & Bursa',
    summary: 'Praktik membesar-besarkan narasi positif suatu saham di media sosial agar ritel ikut membeli, sementara pihak penyebar diam-diam menjual.',
    example: 'Selalu cek laporan keuangan asli di situs BEI dan hindari membeli semata-mata karena ajakan pompom.',
    riskTag: 'Waspada Risiko',
  },
  {
    id: 'term-cuan',
    term: 'Cuan',
    shortName: 'Keuntungan / Profit',
    category: 'Istilah Retail & Bursa',
    summary: 'Istilah populer di kalangan investor dan trader Indonesia untuk menyebut keuntungan yang diperoleh dari transaksi saham maupun dividen.',
    example: 'Cuan baru benar-benar aman ketika sudah direalisasikan lewat Take Profit ke saldo RDN.',
  },
  {
    id: 'term-hsc',
    term: 'HSC',
    shortName: 'High Shareholding Concentration',
    category: 'Dasar & Pasar',
    summary: 'Kondisi ketika mayoritas saham beredar suatu emiten terkonsentrasi di tangan segelintir pemegang saham tertentu sehingga porsi saham beredar bebas di publik (free float efektif) sangat kecil.',
    example: 'Saham dengan HSC tinggi sangat rawan bergejolak ekstrem meski volume transaksi kecil karena suplai saham di pasar sangat terbatas.',
    riskTag: 'Waspada Risiko',
  },
  {
    id: 'term-multibagger',
    term: 'Multibagger',
    category: 'Istilah Retail & Bursa',
    summary: 'Saham yang harganya naik berkali-kali lipat (100% atau lebih) dari harga beli awal berkat pertumbuhan bisnis yang luar biasa.',
    example: 'Membeli saham di Rp 500 lalu menyimpannya hingga Rp 2.500 berarti mencetak 5-bagger (naik 400%).',
  },
  {
    id: 'term-scalping-swing',
    term: 'Scalping & Swing Trading',
    category: 'Istilah Retail & Bursa',
    summary: 'Scalping adalah jual-beli sangat cepat dalam hitungan menit/jam; Swing Trading menahan posisi beberapa hari hingga minggu mengikuti ayunan tren.',
    example: 'Karyawan penuh waktu umumnya lebih cocok menerapkan Swing Trading atau Value Investing dibanding Scalping.',
    riskTag: 'Strategi',
  },
  {
    id: 'term-window-dressing',
    term: 'Window Dressing',
    category: 'Istilah Retail & Bursa',
    summary: 'Fenomena kecenderungan penguatan saham-saham unggulan menjelang akhir kuartal atau Desember saat manajer investasi mempercantik portofolio.',
    example: 'Secara historis, saham perbankan besar di IHSG sering menguat pada bulan Desember akibat efek Window Dressing.',
  },

  // --- FUNDAMENTAL ---
  {
    id: 'term-per',
    term: 'PER',
    shortName: 'Price to Earnings Ratio',
    category: 'Fundamental',
    summary: 'Rasio harga saham dibagi laba bersih per saham untuk menilai mahal murahnya valuasi relatif terhadap laba.',
    example: 'Harga Rp 2.000 dengan EPS Rp 200 menghasilkan PER 10x.',
    riskTag: 'Populer Pemula',
  },
  {
    id: 'term-pbv',
    term: 'PBV',
    shortName: 'Price to Book Value',
    category: 'Fundamental',
    summary: 'Perbandingan harga pasar saham terhadap nilai buku ekuitas per lembar saham.',
    example: 'PBV 0,9x berarti saham diperdagangkan 10% di bawah nilai buku bersihnya.',
  },
  {
    id: 'term-roe',
    term: 'ROE',
    shortName: 'Return on Equity',
    category: 'Fundamental',
    summary: 'Persentase laba bersih tahunan yang dihasilkan perusahaan dari total ekuitas pemegang saham.',
    example: 'ROE konsisten di atas 15% menandakan efisiensi modal dan daya saing bisnis yang kuat.',
  },
  {
    id: 'term-eps',
    term: 'EPS',
    shortName: 'Earnings Per Share',
    category: 'Fundamental',
    summary: 'Bagian laba bersih perusahaan yang dialokasikan untuk setiap satu lembar saham beredar.',
    example: 'Pertumbuhan EPS tahunan yang konsisten menjadi penggerak utama harga saham jangka panjang.',
  },
  {
    id: 'term-der',
    term: 'DER',
    shortName: 'Debt to Equity Ratio',
    category: 'Fundamental',
    summary: 'Rasio total utang dibanding ekuitas untuk mengukur tingkat ketergantungan pembiayaan utang.',
    example: 'Perusahaan manufaktur dengan DER 0,5x memiliki utang separuh dari modal sendirinya.',
  },
  {
    id: 'term-market-cap',
    term: 'Market Cap',
    shortName: 'Kapitalisasi Pasar',
    category: 'Fundamental',
    summary: 'Total nilai pasar perusahaan yang dihitung dari harga saham saat ini dikalikan seluruh jumlah saham beredar.',
    example: 'Emiten dengan Market Cap di atas Rp 100 triliun umumnya tergolong saham big cap yang stabil.',
  },
  {
    id: 'term-free-float',
    term: 'Free Float',
    category: 'Fundamental',
    summary: 'Persentase saham perusahaan yang beredar bebas dan dapat diperdagangkan oleh publik di luar pemegang saham pengendali.',
    example: 'Free Float yang terlalu kecil membuat harga saham mudah bergejolak tajam walau volume transaksi tipis.',
  },
  {
    id: 'term-margin-of-safety',
    term: 'Margin of Safety',
    shortName: 'MOS',
    category: 'Fundamental',
    summary: 'Diskon harga beli terhadap taksiran nilai wajar untuk meredam risiko kesalahan analisis.',
    example: 'Jika nilai wajar ditaksir Rp 5.000, membeli di Rp 3.500 memberi batas aman 30%.',
    riskTag: 'Strategi',
  },

  // --- TEKNIKAL ---
  {
    id: 'term-support',
    term: 'Support',
    category: 'Teknikal',
    summary: 'Area harga bawah tempat permintaan beli cenderung muncul dan menahan penurunan lebih lanjut.',
    example: 'Harga yang memantul tiga kali di Rp 3.600 mengonfirmasi area tersebut sebagai support kuat.',
  },
  {
    id: 'term-resistance',
    term: 'Resistance',
    category: 'Teknikal',
    summary: 'Area harga atas tempat tekanan jual cenderung meningkat dan menahan kenaikan harga.',
    example: 'Penembusan resistance dengan volume besar sering menandai awal fase tren naik baru.',
  },
  {
    id: 'term-breakout',
    term: 'Breakout & Breakdown',
    category: 'Teknikal',
    summary: 'Breakout terjadi saat harga menembus ke atas resistance; Breakdown terjadi saat harga jebol ke bawah support.',
    example: 'Breakout yang valid biasanya disertai volume transaksi jauh di atas rata-rata 20 hari.',
  },
  {
    id: 'term-moving-average',
    term: 'Moving Average',
    shortName: 'MA / EMA',
    category: 'Teknikal',
    summary: 'Garis rata-rata harga penutupan dalam periode tertentu untuk menghaluskan fluktuasi harian dan membaca tren.',
    example: 'Harga di atas MA 20 dan MA 50 menandakan momentum jangka pendek hingga menengah masih positif.',
  },
  {
    id: 'term-golden-death-cross',
    term: 'Golden Cross & Death Cross',
    category: 'Teknikal',
    summary: 'Golden Cross terjadi saat MA jangka pendek memotong ke atas MA jangka panjang (sinyal bullish); Death Cross adalah kebalikannya.',
    example: 'Banyak trader teknikal memantau MA 50 memotong ke atas MA 200 sebagai konfirmasi awal tren naik besar.',
  },
  {
    id: 'term-rsi',
    term: 'RSI',
    shortName: 'Relative Strength Index',
    category: 'Teknikal',
    summary: 'Indikator momentum berskala 0 sampai 100 untuk membaca kondisi jenuh beli (overbought) atau jenuh jual (oversold).',
    example: 'RSI di atas 70 menandakan jenuh beli, sedangkan di bawah 30 menandakan jenuh jual.',
  },
  {
    id: 'term-candlestick',
    term: 'Candlestick',
    category: 'Teknikal',
    summary: 'Representasi visual harga pembukaan, tertinggi, terendah, dan penutupan (OHLC) dalam satu periode waktu.',
    example: 'Ekor bawah yang panjang (hammer) di area support menandakan penolakan kuat terhadap tekanan jual.',
  },
  {
    id: 'term-pullback',
    term: 'Pullback',
    shortName: 'Koreksi Sehat Sementara',
    category: 'Teknikal',
    summary: 'Penurunan harga sementara di tengah tren naik utama untuk menguji ulang area Support atau bekas Resistance sebelum melanjutkan kenaikan.',
    example: 'Banyak swing trader menunggu Pullback bervolume kecil di dekat MA 20 daripada mengejar harga tinggi.',
    riskTag: 'Strategi',
  },
  {
    id: 'term-overbought-oversold',
    term: 'Overbought & Oversold',
    shortName: 'Jenuh Beli & Jenuh Jual',
    category: 'Teknikal',
    summary: 'Overbought berarti harga sudah naik terlalu cepat dan rawan koreksi (RSI > 70); Oversold berarti harga sudah turun terlalu dalam dan berpeluang memantul (RSI < 30).',
    example: 'Saat RSI masuk zona Overbought, investor biasanya menahan diri untuk tidak FOMO masuk sekaligus.',
  },
  {
    id: 'term-gap',
    term: 'Gap (Gap Up & Gap Down)',
    shortName: 'Celah Harga Kosong',
    category: 'Teknikal',
    summary: 'Celah kosong pada grafik ketika harga pembukaan hari ini melompat jauh di atas (Gap Up) atau di bawah (Gap Down) penutupan hari sebelumnya.',
    example: 'Rilis laporan laba yang jauh melampaui ekspektasi sering memicu Gap Up di pembukaan pasar pukul 09.00 WIB.',
  },
  {
    id: 'term-trendline',
    term: 'Trendline',
    shortName: 'Garis Arah Tren',
    category: 'Teknikal',
    summary: 'Garis lurus yang menghubungkan titik lembah atau puncak harga untuk memetakan arah tren naik, turun, atau mendatar.',
    example: 'Selama harga bertahan di atas Trendline naik, struktur tren utama masih terjaga.',
  },

  // --- AKSI KORPORASI ---
  {
    id: 'term-cum-date',
    term: 'Cum Date',
    shortName: 'Cumulative Date',
    category: 'Aksi Korporasi',
    summary: 'Hari terakhir perdagangan di pasar reguler bagi investor yang ingin berhak menerima dividen atau hak aksi korporasi lainnya.',
    example: 'Membeli saham pada Cum Date dan menahannya hingga penutupan membuat Anda tercatat berhak atas dividen.',
  },
  {
    id: 'term-ex-date',
    term: 'Ex Date',
    shortName: 'Expired Date',
    category: 'Aksi Korporasi',
    summary: 'Satu hari bursa setelah Cum Date ketika pembeli baru tidak lagi berhak atas pembagian dividen periode tersebut.',
    example: 'Harga saham sering menyesuaikan turun sebesar nilai dividen pada pagi hari Ex Date (dividend trap jika tidak waspada).',
  },
  {
    id: 'term-stock-split',
    term: 'Stock Split',
    shortName: 'Pemecahan Saham',
    category: 'Aksi Korporasi',
    summary: 'Aksi memecah nilai nominal saham agar harga per lembar lebih terjangkau dan likuiditas meningkat tanpa mengubah total nilai investasi pemegang saham.',
    example: 'Stock split 1:5 mengubah 1 lot seharga Rp 10.000 menjadi 5 lot seharga Rp 2.000.',
  },
  {
    id: 'term-reverse-split',
    term: 'Reverse Split',
    shortName: 'Penggabungan Saham',
    category: 'Aksi Korporasi',
    summary: 'Kebalikan dari Stock Split: menggabungkan beberapa lembar saham menjadi satu lembar sehingga jumlah lembar berkurang dan harga per lembar menjadi lebih tinggi.',
    example: 'Reverse split 10:1 mengubah 10 lot saham Rp 50 menjadi 1 lot saham Rp 500; sering dilakukan emiten berharga sangat rendah agar kembali likuid.',
    riskTag: 'Waspada Risiko',
  },
  {
    id: 'term-rups',
    term: 'RUPS',
    shortName: 'Rapat Umum Pemegang Saham',
    category: 'Aksi Korporasi',
    summary: 'Forum pengambilan keputusan tertinggi dalam perusahaan terbuka untuk mengesahkan laporan tahunan, menentukan pembagian dividen, memilih direksi/komisaris, dan menyetujui aksi korporasi.',
    example: 'Besaran dividen tunai per lembar saham baru resmi diputuskan dan diumumkan setelah mendapat persetujuan dalam RUPS Tahunan.',
    riskTag: 'Populer Pemula',
  },
  {
    id: 'term-right-issue',
    term: 'Right Issue',
    shortName: 'HMETD',
    category: 'Aksi Korporasi',
    summary: 'Penerbitan saham baru dengan hak memesan terlebih dahulu bagi pemegang saham lama untuk menghimpun modal perusahaan.',
    example: 'Investor yang tidak menebus haknya akan mengalami penurunan persentase kepemilikan (dilusi).',
  },
  {
    id: 'term-buyback',
    term: 'Buyback',
    shortName: 'Pembelian Kembali Saham',
    category: 'Aksi Korporasi',
    summary: 'Aksi perusahaan membeli kembali sahamnya yang beredar di pasar karena manajemen menilai harga saham sedang terlalu murah (undervalued).',
    example: 'Program Buyback mengurangi jumlah saham beredar sehingga berpotensi menaikkan EPS dan kepercayaan pasar.',
  },
];

export const INVESTMENT_METHODS: InvestmentMethod[] = [
  // --- GRUP 1: EMPAT STRATEGI UTAMA (FILOSOFI INVESTASI) ---
  {
    id: 'value-investing',
    slug: 'value-investing',
    name: 'Value Investing',
    subtitle: 'Membeli saham di bawah nilai wajarnya berdasarkan analisis laporan keuangan',
    group: 'philosophy',
    riskLevel: 'Menengah',
    horizon: '2 – 5+ tahun',
    screenTime: '2 – 4 jam / minggu',
    suitableFor: 'Investor yang sabar dan suka menilai kesehatan bisnis dari laporan keuangan',
    summary:
      'Value Investing berfokus mencari perusahaan berfundamental solid yang harga pasarnya sedang terdiskon jauh di bawah nilai intrinsiknya (undervalued). Dengan membeli disertai Margin of Safety, risiko penurunan lebih terjaga sambil menunggu pasar menyadari nilai sebenarnya.',
    pros: [
      'Risiko penurunan harga lebih terukur karena membeli di harga diskon (Margin of Safety).',
      'Potensi keuntungan besar saat valuasi saham kembali ke rata-rata wajarnya (re-rating).',
      'Keputusan rasional berbasis data laporan keuangan, bukan rumor atau FOMO.',
    ],
    cons: [
      'Rawan Value Trap: saham tampak murah (PER/PBV rendah) karena bisnisnya memang sedang menurun.',
      'Harga saham undervalued bisa diam berbulan-bulan sebelum pasar menyadarinya.',
      'Membutuhkan pemahaman dasar membaca neraca, laba rugi, dan arus kas.',
    ],
    tips: [
      'Pastikan murah bukan karena laba turun terus; cari ROE stabil (>12%) dan utang sehat (DER < 1x).',
      'Bandingkan PER dan PBV saat ini dengan rata-rata historis 5 tahun perusahaan serta pesaing sesektor.',
      'Cari katalis pemicu kenaikan nilai seperti efisiensi biaya, ekspansi, atau program Buyback.',
    ],
    example: {
      scenarioTitle: 'Membeli emiten konsumsi saat pasar panik sementara',
      capitalIllustration: 'Harga Rp 2.400 (Nilai wajar Rp 3.600)',
      walkthrough:
        'Emiten konsumsi dengan rata-rata PER 15x sempat turun ke PER 10x (Rp 2.400) karena kenaikan sementara harga bahan baku, padahal penjualan tetap tumbuh 10%. Investor membeli dengan Margin of Safety ~33%. Dua tahun kemudian margin pulih dan harga kembali ke Rp 3.600 (+50%).',
      outcomeNote:
        'Value Investing bukan mencari saham berharga murah sembarangan, melainkan bisnis bagus yang sedang didiskon.',
    },
  },
  {
    id: 'growth-investing',
    slug: 'growth-investing',
    name: 'Growth Investing',
    subtitle: 'Membeli perusahaan dengan pertumbuhan laba dan ekspansi bisnis jauh di atas rata-rata industri',
    group: 'philosophy',
    riskLevel: 'Menengah – Tinggi',
    horizon: '2 – 5 tahun',
    screenTime: '2 – 3 jam / minggu',
    suitableFor: 'Investor yang mengincar potensi multibagger dan siap menghadapi volatilitas',
    summary:
      'Growth Investing memilih perusahaan yang pendapatan dan laba bersihnya melesat jauh di atas rata-rata industri (misalnya >15–20% per tahun). Investor bersedia membayar valuasi PER lebih tinggi selama laju ekspansi bisnis terus terjaga.',
    pros: [
      'Potensi capital gain sangat tinggi, bahkan berpeluang menjadi saham multibagger.',
      'Berfokus pada pemimpin tren industri masa depan (ritel modern, kesehatan, digital, energi baru).',
      'Pertumbuhan EPS cepat dapat membuat valuasi premium hari ini menjadi wajar di tahun depan.',
    ],
    cons: [
      'Valuasi premium rentan terkoreksi tajam jika pertumbuhan kuartalan melambat.',
      'Jarang membagikan dividen besar karena laba diputar kembali untuk ekspansi.',
      'Perlu memantau laporan keuangan kuartalan secara disiplin.',
    ],
    tips: [
      'Gunakan rasio PEG (PER dibagi tingkat pertumbuhan laba) agar tidak membayar terlalu mahal.',
      'Pastikan pertumbuhan berasal dari permintaan organik dan arus kas sehat, bukan sekadar menumpuk utang.',
      'Siapkan rencana evaluasi jika pertumbuhan laba melambat dua kuartal berturut-turut.',
    ],
    example: {
      scenarioTitle: 'Emiten ritel ekspansi gerai dengan pertumbuhan EPS 25%/thn',
      capitalIllustration: 'Modal Rp 10.000.000 di Rp 1.000',
      walkthrough:
        'Sebuah perusahaan ritel membuka puluhan gerai baru tiap tahun dengan arus kas positif, membuat EPS tumbuh 25% per tahun selama 3 tahun berturut-turut. Meski dibeli di PER 20x, kenaikan laba mendorong harga saham naik dari Rp 1.000 ke Rp 2.100 (+110%).',
      outcomeNote:
        'Selama mesin pertumbuhan laba masih menyala dan utang terkendali, biarkan saham pemenang terus bertumbuh.',
    },
  },
  {
    id: 'dividend-investing',
    slug: 'dividend-investing',
    name: 'Dividend (Income) Investing',
    subtitle: 'Fokus pada emiten mapan yang konsisten membagikan dividen rutin untuk arus kas pasif',
    group: 'philosophy',
    riskLevel: 'Rendah – Menengah',
    horizon: '3 – 10+ tahun',
    screenTime: '1 – 2 jam / bulan',
    suitableFor: 'Investor pencari passive income rutin dan profil konservatif–moderat',
    summary:
      'Dividend Investing berfokus mengoleksi saham perusahaan mapan yang rutin membagikan dividen tunai dengan Dividend Yield menarik (umumnya >5% per tahun). Tujuannya membangun arus kas berkala yang bisa dinikmati atau diinvestasikan kembali.',
    pros: [
      'Menghasilkan arus kas tunai nyata ke RDN meski harga saham sedang sideways.',
      'Emiten pembagi dividen rutin umumnya berbisnis matang dengan arus kas operasi kuat.',
      'Menjaga psikologi tetap tenang saat Bear Market karena dividen tetap mengalir.',
    ],
    cons: [
      'Rawan Dividend Trap: harga saham turun lebih dalam daripada nilai dividen saat Ex Date.',
      'Kenaikan harga saham (capital gain) sering lebih pelan dibanding saham growth.',
      'Dividen emiten siklikal (seperti komoditas) bisa turun saat harga komoditas melemah.',
    ],
    tips: [
      'Hindari membeli mepet Cum Date hanya demi yield sesaat; kumpulkan perlahan 3–6 bulan sebelumnya.',
      'Periksa konsistensi dividen 5 tahun terakhir dan pastikan Dividend Payout Ratio (DPR) didukung arus kas operasi.',
      'Reinvestasikan dividen ke lot tambahan agar efek compounding berjalan lebih cepat.',
    ],
    example: {
      scenarioTitle: 'Membangun portofolio dividen dengan yield 7%/tahun',
      capitalIllustration: 'Modal Rp 50.000.000',
      walkthrough:
        'Investor mengoleksi saham perbankan dan energi mapan yang rutin membagi dividen rata-rata 7% jauh sebelum musim RUPS (Maret–Mei). Setiap tahun ia menerima ~Rp 3.500.000 tunai ke RDN yang bisa langsung dibelikan saham lagi.',
      outcomeNote:
        'Cari konsistensi dan keberlanjutan laba, bukan sekadar satu kali dividen jumbo sesaat.',
    },
  },
  {
    id: 'index-investing',
    slug: 'index-investing',
    name: 'Index / Passive Investing',
    subtitle: 'Berinvestasi mengikuti kinerja indeks pasar (IDX30 / LQ45) lewat ETF atau reksa dana indeks',
    group: 'philosophy',
    riskLevel: 'Rendah',
    horizon: '5 – 20+ tahun',
    screenTime: '15 menit / bulan',
    suitableFor: 'Pemula, profesional sibuk, dan investor yang ingin hasil pasar tanpa pilih saham satu per satu',
    summary:
      'Index Investing tidak berusaha mengalahkan pasar dengan menebak saham pemenang, melainkan langsung memiliki sekeranjang saham unggulan (seperti IDX30, LQ45, atau SRI-KEHATI) melalui ETF saham atau reksa dana indeks berbiaya rendah.',
    pros: [
      'Otomatis terdiversifikasi ke 30–45 perusahaan besar sekaligus dalam satu kali beli.',
      'Biaya pengelolaan sangat rendah dan tidak butuh waktu menganalisis laporan keuangan tiap emiten.',
      'Secara historis jangka panjang sulit dikalahkan oleh banyak portofolio aktif yang sering keluar-masuk.',
    ],
    cons: [
      'Imbal hasil terbatas mengikuti rata-rata indeks (tidak bisa mencetak multibagger cepat dari satu saham).',
      'Tetap ikut terkoreksi saat seluruh pasar saham (IHSG) sedang mengalami Bear Market.',
      'Beberapa produk ETF di BEI memiliki likuiditas papan order yang perlu dicek spread-nya.',
    ],
    tips: [
      'Pilih ETF atau reksa dana indeks dengan tracking error kecil dan expense ratio rendah (misal indeks IDX30 atau LQ45).',
      'Kombinasikan Index Investing dengan metode eksekusi DCA bulanan agar sepenuhnya autopilot.',
      'Tetap disiplin menahan minimal 5 tahun agar siklus pasar bekerja menguntungkan Anda.',
    ],
    example: {
      scenarioTitle: 'Membeli ETF indeks IDX30 secara berkala',
      capitalIllustration: 'Rp 1.500.000 / bulan ke ETF IDX30',
      walkthrough:
        'Daripada bingung memilih 30 saham bank, konsumsi, dan telekomunikasi satu per satu, investor membeli ETF berbasis IDX30 di aplikasi sekuritas (minimal 1 lot). Dengan satu transaksi, dananya otomatis tersebar ke 30 emiten paling likuid di BEI.',
      outcomeNote:
        'Index Investing adalah jalur paling sederhana, murah, dan minim stres untuk ikut tumbuh bersama ekonomi Indonesia.',
    },
  },

  // --- GRUP 2: EMPAT METODE EKSEKUSI (CARA & WAKTU BELI) ---
  {
    id: 'dollar-cost-averaging',
    slug: 'dollar-cost-averaging',
    name: 'Dollar-Cost Averaging (DCA)',
    subtitle: 'Nabung saham nominal tetap secara rutin tiap bulan tanpa melihat harga naik atau turun',
    group: 'execution',
    riskLevel: 'Rendah – Menengah',
    horizon: '3 – 15+ tahun',
    screenTime: '15 menit / bulan',
    suitableFor: 'Karyawan bergaji bulanan dan investor jangka panjang yang ingin bebas stres',
    summary:
      'DCA adalah metode eksekusi membeli saham secara rutin (misalnya setiap tanggal gajian) dengan nominal rupiah yang selalu sama. Saat harga turun Anda otomatis mendapat lebih banyak lot, saat harga naik mendapat lebih sedikit lot sehingga harga rata-rata tetap seimbang.',
    pros: [
      'Menghilangkan beban menebak kapan harga terendah (market timing).',
      'Melatih disiplin investasi rutin dan meredam emosi FOMO maupun panik.',
      'Sangat cocok dipadukan dengan Index Investing, Dividend Investing, atau saham Blue Chip.',
    ],
    cons: [
      'Jika pasar terus naik tajam sejak awal, hasil bisa sedikit lebih rendah dibanding Lump Sum di awal.',
      'Tidak menyelamatkan portofolio jika dilakukan pada saham yang fundamentalnya terus memburuk.',
      'Memerlukan komitmen rutin bertahun-tahun agar efek compounding maksimal.',
    ],
    tips: [
      'Tentukan tanggal beli tetap (misal tanggal 25 tiap bulan) dan patuhi tanpa menunda-nunda.',
      'Fokus hanya pada 3–5 saham Blue Chip atau ETF indeks berkualitas.',
      'Evaluasi fundamental emiten tiap 6 bulan agar yakin bisnisnya masih bertumbuh.',
    ],
    example: {
      scenarioTitle: 'Cicil rutin saham bank besar Rp 1 juta/bulan',
      capitalIllustration: 'Rp 1.000.000 / bln',
      walkthrough:
        'Bulan 1 harga Rp 4.000 → dapat 2 lot (sisa Rp 200rb disimpan). Bulan 2 turun ke Rp 3.600 → dengan dana Rp 1,2jt dapat 3 lot. Bulan 3 naik ke Rp 4.200 → dapat 2 lot. Total 7 lot terkumpul di harga rata-rata ~Rp 3.885 tanpa pusing menebak titik terendah.',
      outcomeNote:
        'Konsistensi jadwal beli jauh lebih menentukan hasil DCA dibanding menebak arah pasar mingguan.',
    },
  },
  {
    id: 'lump-sum',
    slug: 'lump-sum',
    name: 'Lump Sum',
    subtitle: 'Menginvestasikan seluruh modal sekaligus di satu waktu tertentu (efektif saat koreksi dalam)',
    group: 'execution',
    riskLevel: 'Menengah',
    horizon: '3 – 10+ tahun',
    screenTime: '1 – 2 jam saat eksekusi',
    suitableFor: 'Investor yang memiliki dana besar siap pakai (bonus/hasil usaha) dan tahan volatilitas',
    summary:
      'Lump Sum berarti memasukkan seluruh dana investasi yang tersedia sekaligus pada satu momen. Secara historis, strategi ini sangat efektif ketika pasar sedang terkoreksi dalam (Bear Market) atau saat saham berkualitas dijual di harga diskon besar.',
    pros: [
      'Seluruh modal langsung bekerja penuh menghasilkan capital gain dan dividen sejak hari pertama.',
      'Sangat optimal saat pasar baru mengalami koreksi tajam sehingga mendapat harga beli murah sekaligus.',
      'Biaya transaksi lebih ringkas karena tidak perlu memecah puluhan kali order kecil.',
    ],
    cons: [
      'Risiko psikologis tinggi jika harga ternyata masih turun lagi tepat setelah Anda masuk penuh.',
      'Menuntut keyakinan valuasi yang kuat agar tidak panik menjual rugi.',
      'Tidak ada sisa kas untuk membeli lagi jika muncul diskon yang lebih dalam.',
    ],
    tips: [
      'Gunakan Lump Sum hanya pada aset berkualitas tinggi saat valuasi jelas di bawah rata-rata historisnya.',
      'Pastikan dana yang dipakai 100% dana dingin (dana darurat sudah terpisah aman).',
      'Jika ragu secara psikologis, Anda bisa membagi 50% Lump Sum sekarang dan 50% dicicil dalam 3 bulan.',
    ],
    example: {
      scenarioTitle: 'Masuk sekaligus saat IHSG terkoreksi -20%',
      capitalIllustration: 'Modal Rp 30.000.000 sekaligus',
      walkthrough:
        'Saat sentimen global menekan IHSG turun 20%, saham Blue Chip berkualitas ikut terdiskon ke PER 10x. Investor langsung menempatkan Rp 30 juta sekaligus dan menahannya 3 tahun. Begitu ekonomi pulih, portofolio tumbuh +45% ditambah dividen penuh sejak tahun pertama.',
      outcomeNote:
        'Lump Sum menang besar ketika disiplin dilakukan saat valuasi terdiskon, bukan saat pasar euforia di pucuk.',
    },
  },
  {
    id: 'buy-on-weakness',
    slug: 'buy-on-weakness',
    name: 'Buy on Weakness (BoW)',
    subtitle: 'Membeli secara bertahap hanya ketika harga saham melemah di area support kuat',
    group: 'execution',
    riskLevel: 'Menengah',
    horizon: 'Minggu – Tahun',
    screenTime: '30 – 60 menit / hari',
    suitableFor: 'Investor & swing trader yang sabar menunggu harga turun ke area diskon teknikal',
    summary:
      'Buy on Weakness adalah teknik eksekusi membeli saham secara bertahap ketika harga sedang mengalami koreksi wajar menuju area Support kuat atau garis Moving Average utama, dengan syarat tren besar atau fundamentalnya tetap sehat.',
    pros: [
      'Mendapatkan harga masuk yang jauh lebih rendah dibanding mengejar saat harga sedang hijau.',
      'Jarak ke batas Stop Loss lebih dekat sehingga rasio Risk-to-Reward jauh lebih menarik.',
      'Menghindari jebakan FOMO membeli di area puncak (pucuk).',
    ],
    cons: [
      'Berisiko menangkap pisau jatuh (catching a falling knife) jika Support ternyata jebol.',
      'Kadang harga saham kuat langsung terbang tanpa sempat menyentuh area tunggu Anda.',
      'Memerlukan kesabaran dan pemahaman membaca Support serta konfirmasi pantulan.',
    ],
    tips: [
      'Tunggu tanda pelemahan tekanan jual (volume jual mengecil atau muncul candle ekor bawah/hammer di Support).',
      'Cicil pembelian 2–3 tahap (misal 30% di Support 1, 40% saat terkonfirmasi memantul) agar risiko terjaga.',
      'Selalu siapkan batas Stop Loss ketat di bawah area Support jika ternyata terjadi Breakdown.',
    ],
    example: {
      scenarioTitle: 'Menunggu pantulan di area Support Rp 3.620',
      capitalIllustration: 'Modal Rp 10.000.000 (2 tahap beli)',
      walkthrough:
        'Saham dalam tren naik sempat terkoreksi dari Rp 3.940 menuju area Support kuat Rp 3.620. Investor tidak mengejar di atas, melainkan membeli bertahap di Rp 3.640 saat tekanan jual mereda, dengan Stop Loss di Rp 3.520 (-3,3%). Harga memantul kembali hingga Rp 4.180 (+14,8%).',
      outcomeNote:
        'Buy on Weakness hanya dilakukan pada saham yang trennya sehat—bukan saham yang terus jatuh tanpa lantai.',
    },
  },
  {
    id: 'buy-on-breakout',
    slug: 'buy-on-breakout',
    name: 'Buy on Breakout (BoB)',
    subtitle: 'Membeli ketika harga menembus batas resistensi atas dengan konfirmasi volume besar',
    group: 'execution',
    riskLevel: 'Menengah – Tinggi',
    horizon: 'Hari – Bulan',
    screenTime: '30 – 60 menit / hari',
    suitableFor: 'Investor momentum dan trader yang suka mengikuti kekuatan tren baru yang terkonfirmasi',
    summary:
      'Buy on Breakout berarti membeli tepat ketika harga berhasil menembus ke atas area Resistance kuat atau keluar dari fase Sideways panjang, disertai lonjakan volume transaksi jauh di atas rata-rata harian sebagai bukti minat beli besar.',
    pros: [
      'Tidak perlu menunggu lama di fase Sideways karena langsung masuk saat momentum kenaikan dimulai.',
      'Konfirmasi volume besar menandakan masuknya dana institusi atau pelaku pasar bermodal besar.',
      'Potensi kenaikan cepat karena hambatan penjual di area Resistance sudah berhasil dilewati.',
    ],
    cons: [
      'Rawan False Breakout: harga sempat menembus sebentar lalu berbalik turun kembali ke bawah Resistance.',
      'Harga beli sedikit lebih tinggi dibanding pembeli di area Support bawah.',
      'Membutuhkan disiplin Stop Loss cepat jika harga gagal bertahan di atas garis Breakout.',
    ],
    tips: [
      'Pastikan penembusan Resistance disertai volume minimal 1,5x hingga 2x rata-rata volume 20 hari terakhir.',
      'Lebih aman menunggu penutupan candle harian (menjelang pukul 15.45 WIB) atau saat harga retest ke area bekas Resistance.',
      'Pasang batas Stop Loss ketat (misal 3%–5% di bawah titik Breakout) untuk melindungi modal dari False Breakout.',
    ],
    example: {
      scenarioTitle: 'Masuk saat harga menembus Resistance Rp 4.180 dengan volume 2x lipat',
      capitalIllustration: 'Modal Rp 10.000.000 @ Rp 4.200',
      walkthrough:
        'Setelah dua bulan tertahan di bawah Rp 4.180, harga akhirnya menembus ke Rp 4.200 dengan volume transaksi dua kali rata-rata harian. Investor masuk di Rp 4.200, memasang Stop Loss di Rp 4.030 (-4%), dan mengincar target kenaikan ke Rp 4.650 (+10,7%).',
      outcomeNote:
        'Tanpa konfirmasi volume yang kuat, penembusan Resistance sangat rawan menjadi jebakan False Breakout.',
    },
  },
];
