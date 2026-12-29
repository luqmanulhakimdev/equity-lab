import type { Locale } from '../i18n/LocaleContext';

export type PatternSignal = 'bullish' | 'bearish' | 'neutral';

export type ChartPatternId =
  | 'double-bottom'
  | 'double-top'
  | 'head-and-shoulders'
  | 'inverse-head-and-shoulders'
  | 'ascending-triangle'
  | 'descending-triangle'
  | 'symmetrical-triangle'
  | 'bull-flag'
  | 'cup-and-handle'
  | 'falling-wedge';

export interface ChartPatternItem {
  id: ChartPatternId;
  name: string;
  categoryLabel: string;
  signal: PatternSignal;
  signalLabel: string;
  description: string;
  confirmation: string;
}

export interface TechnicalTermItem {
  id: string;
  term: string;
  subtitle: string;
  summary: string;
  practicalTip: string;
}

const CHART_PATTERNS_ID: ChartPatternItem[] = [
  {
    id: 'double-bottom',
    name: 'Double Bottom (Pola W)',
    categoryLabel: 'Reversal',
    signal: 'bullish',
    signalLabel: 'Bullish Reversal',
    description:
      'Terbentuk saat harga turun dua kali menyentuh area support yang hampir sama (membentuk huruf W), menandakan tekanan jual mulai habis dan pembeli mengambil alih.',
    confirmation: 'Valid ketika harga menembus ke atas garis leher (neckline) dengan lonjakan volume.',
  },
  {
    id: 'double-top',
    name: 'Double Top (Pola M)',
    categoryLabel: 'Reversal',
    signal: 'bearish',
    signalLabel: 'Bearish Reversal',
    description:
      'Terbentuk saat harga dua kali gagal menembus puncak resistance yang sejajar (membentuk huruf M), menandakan tenaga beli melemah dan rawan berbalik turun.',
    confirmation: 'Valid ketika harga jebol ke bawah neckline (support tengah).',
  },
  {
    id: 'head-and-shoulders',
    name: 'Head and Shoulders',
    categoryLabel: 'Reversal',
    signal: 'bearish',
    signalLabel: 'Bearish Reversal',
    description:
      'Pola pembalikan turun klasik terdiri dari tiga puncak: bahu kiri, kepala (puncak tertinggi), dan bahu kanan yang lebih rendah dari kepala.',
    confirmation: 'Sinyal jual kuat muncul saat harga menembus ke bawah garis neckline.',
  },
  {
    id: 'inverse-head-and-shoulders',
    name: 'Inverse Head and Shoulders',
    categoryLabel: 'Reversal',
    signal: 'bullish',
    signalLabel: 'Bullish Reversal',
    description:
      'Kebalikan dari Head and Shoulders yang muncul di dasar tren turun: lembah bahu kiri, lembah terdalam (kepala), dan bahu kanan yang lebih tinggi.',
    confirmation: 'Konfirmasi tren naik baru ketika harga menembus ke atas neckline disertai volume besar.',
  },
  {
    id: 'ascending-triangle',
    name: 'Ascending Triangle',
    categoryLabel: 'Continuation',
    signal: 'bullish',
    signalLabel: 'Bullish Breakout',
    description:
      'Batas atas (resistance) mendatar sementara lembah bawah terus naik (higher lows), menandakan pembeli semakin agresif menekan ke atas.',
    confirmation: 'Peluang beli saat candle menembus resistance datar dengan volume tinggi.',
  },
  {
    id: 'descending-triangle',
    name: 'Descending Triangle',
    categoryLabel: 'Continuation',
    signal: 'bearish',
    signalLabel: 'Bearish Breakdown',
    description:
      'Batas bawah (support) mendatar sementara puncak atas terus menurun (lower highs), menandakan tekanan jual semakin mendominasi.',
    confirmation: 'Waspada penurunan lanjutan jika support datar akhirnya jebol ke bawah.',
  },
  {
    id: 'symmetrical-triangle',
    name: 'Symmetrical Triangle',
    categoryLabel: 'Konsolidasi',
    signal: 'neutral',
    signalLabel: 'Arah Mengikuti Breakout',
    description:
      'Rentang harga menyempit dengan puncak makin rendah dan lembah makin tinggi; pasar sedang mengumpulkan tenaga sebelum bergerak tajam.',
    confirmation: 'Tunggu harga benar-benar menembus garis atas (bullish) atau bawah (bearish) dengan volume.',
  },
  {
    id: 'bull-flag',
    name: 'Bull Flag (Bendera Naik)',
    categoryLabel: 'Continuation',
    signal: 'bullish',
    signalLabel: 'Bullish Continuation',
    description:
      'Diawali lonjakan harga tajam (tiang bendera), diikuti koreksi kecil menyempit miring ke bawah (kain bendera) sebagai jeda ambil napas sebelum lanjut naik.',
    confirmation: 'Masuk saat harga menembus garis atas bendera dengan volume kembali meningkat.',
  },
  {
    id: 'cup-and-handle',
    name: 'Cup and Handle',
    categoryLabel: 'Continuation',
    signal: 'bullish',
    signalLabel: 'Bullish Continuation',
    description:
      'Harga membentuk lekukan melandai seperti cangkir (akumulasi bertahap), lalu konsolidasi ringan di sisi kanan seperti gagang cangkir.',
    confirmation: 'Breakout di atas bibir cangkir/gagang sering memicu reli panjang.',
  },
  {
    id: 'falling-wedge',
    name: 'Falling Wedge',
    categoryLabel: 'Reversal / Breakout',
    signal: 'bullish',
    signalLabel: 'Bullish Breakout',
    description:
      'Harga bergerak turun dalam saluran yang makin menyempit; meskipun masih turun, momentum jual makin lemah dan siap berbalik arah ke atas.',
    confirmation: 'Sinyal positif ketika harga menembus garis tren atas wedge dengan volume meningkat.',
  },
];

const CHART_PATTERNS_EN: ChartPatternItem[] = [
  {
    id: 'double-bottom',
    name: 'Double Bottom (W Pattern)',
    categoryLabel: 'Reversal',
    signal: 'bullish',
    signalLabel: 'Bullish Reversal',
    description:
      'Forms when price tests a similar support floor twice (shaping a W), signaling selling exhaustion as buyers step in to reverse the downtrend.',
    confirmation: 'Confirmed when price breaks above the middle neckline on expanding volume.',
  },
  {
    id: 'double-top',
    name: 'Double Top (M Pattern)',
    categoryLabel: 'Reversal',
    signal: 'bearish',
    signalLabel: 'Bearish Reversal',
    description:
      'Forms when price fails twice to break a horizontal resistance peak (shaping an M), warning that buying momentum is fading.',
    confirmation: 'Confirmed when price breaks below the middle neckline support.',
  },
  {
    id: 'head-and-shoulders',
    name: 'Head and Shoulders',
    categoryLabel: 'Reversal',
    signal: 'bearish',
    signalLabel: 'Bearish Reversal',
    description:
      'Classic bearish reversal featuring three peaks: left shoulder, higher center head, and a lower right shoulder.',
    confirmation: 'Strong bearish signal triggers when price closes below the neckline.',
  },
  {
    id: 'inverse-head-and-shoulders',
    name: 'Inverse Head and Shoulders',
    categoryLabel: 'Reversal',
    signal: 'bullish',
    signalLabel: 'Bullish Reversal',
    description:
      'Bullish mirror appearing at market bottoms: left trough, deepest center head trough, and a higher right shoulder trough.',
    confirmation: 'Confirms a new uptrend once price breaks above the neckline on strong volume.',
  },
  {
    id: 'ascending-triangle',
    name: 'Ascending Triangle',
    categoryLabel: 'Continuation',
    signal: 'bullish',
    signalLabel: 'Bullish Breakout',
    description:
      'Flat upper resistance paired with rising higher lows, showing buyers pushing progressively higher against overhead supply.',
    confirmation: 'Entry signal appears when price breaks above flat resistance with strong volume.',
  },
  {
    id: 'descending-triangle',
    name: 'Descending Triangle',
    categoryLabel: 'Continuation',
    signal: 'bearish',
    signalLabel: 'Bearish Breakdown',
    description:
      'Flat lower support paired with falling lower highs, showing persistent selling pressure leaning on support.',
    confirmation: 'Watch for further downside if flat support breaks down cleanly.',
  },
  {
    id: 'symmetrical-triangle',
    name: 'Symmetrical Triangle',
    categoryLabel: 'Consolidation',
    signal: 'neutral',
    signalLabel: 'Follows Breakout Direction',
    description:
      'Coiling price range with lower highs and higher lows as the market builds energy before a sharp directional expansion.',
    confirmation: 'Wait for a confirmed volume breakout above the upper line (bullish) or below the lower line (bearish).',
  },
  {
    id: 'bull-flag',
    name: 'Bull Flag',
    categoryLabel: 'Continuation',
    signal: 'bullish',
    signalLabel: 'Bullish Continuation',
    description:
      'Starts with a sharp upward impulse (flagpole), followed by a tight, gently sloping consolidation (flag) as the trend catches its breath.',
    confirmation: 'Trigger occurs when price breaks above the upper flag boundary on renewed volume.',
  },
  {
    id: 'cup-and-handle',
    name: 'Cup and Handle',
    categoryLabel: 'Continuation',
    signal: 'bullish',
    signalLabel: 'Bullish Continuation',
    description:
      'Rounded U-shaped accumulation base (cup) followed by a shallow right-side pullback (handle) shaking out weak hands.',
    confirmation: 'Breaking above the handle/cup rim on heavy volume often launches an extended rally.',
  },
  {
    id: 'falling-wedge',
    name: 'Falling Wedge',
    categoryLabel: 'Reversal / Breakout',
    signal: 'bullish',
    signalLabel: 'Bullish Breakout',
    description:
      'Price drifts lower inside two converging downward trendlines; selling momentum steadily weakens as buyers prepare to break upward.',
    confirmation: 'Bullish trigger activates when price breaks above the upper trendline with rising volume.',
  },
];

const TECHNICAL_TERMS_ID: TechnicalTermItem[] = [
  {
    id: 'tech-support',
    term: 'Support',
    subtitle: 'Area Lantai Penahan Penurunan',
    summary:
      'Zona harga bawah tempat minat beli berulang kali muncul sehingga menahan harga agar tidak jatuh lebih dalam.',
    practicalTip: 'Gunakan area Support sebagai acuan Buy on Weakness dan letakkan Stop Loss sedikit di bawahnya.',
  },
  {
    id: 'tech-resistance',
    term: 'Resistance',
    subtitle: 'Area Atap Penahan Kenaikan',
    summary:
      'Zona harga atas tempat tekanan jual (ambil untung) cenderung meningkat dan menahan laju kenaikan harga.',
    practicalTip: 'Cocok dijadikan area target Take Profit atau dipantau untuk peluang Buy on Breakout.',
  },
  {
    id: 'tech-pullback',
    term: 'Pullback',
    subtitle: 'Koreksi Sehat Sementara',
    summary:
      'Penurunan harga sementara di tengah tren naik yang masih sehat—sering kali kembali menguji area Support atau bekas Resistance (retest) sebelum lanjut naik.',
    practicalTip: 'Pullback dengan volume jual mengecil adalah kesempatan masuk yang jauh lebih aman daripada mengejar harga tinggi.',
  },
  {
    id: 'tech-overbought',
    term: 'Overbought',
    subtitle: 'Kondisi Jenuh Beli',
    summary:
      'Situasi ketika harga sudah naik terlalu cepat dalam waktu singkat (misalnya RSI > 70), sehingga rawan mengalami koreksi jangka pendek akibat aksi ambil untung.',
    practicalTip: 'Hindari FOMO membeli sekaligus saat Overbought; tunggu konsolidasi atau Pullback wajar.',
  },
  {
    id: 'tech-oversold',
    term: 'Oversold',
    subtitle: 'Kondisi Jenuh Jual',
    summary:
      'Situasi ketika harga sudah turun terlalu dalam dalam waktu singkat (misalnya RSI < 30), menandakan tekanan jual ekstrem dan berpeluang memantul (rebound).',
    practicalTip: 'Jangan langsung tangkap pisau jatuh—tunggu tanda pantulan candle hijau atau Support kuat terlebih dahulu.',
  },
  {
    id: 'tech-candlestick',
    term: 'Candlestick',
    subtitle: 'Batang Harga OHLC',
    summary:
      'Grafik berbentuk lilin yang merangkum 4 harga penting dalam satu periode: Open (pembukaan), High (tertinggi), Low (terendah), dan Close (penutupan).',
    practicalTip: 'Ekor bawah panjang (hammer) di Support menandakan pembeli kuat menolak penurunan; ekor atas panjang di Resistance menandakan tekanan jual.',
  },
  {
    id: 'tech-volume',
    term: 'Volume',
    subtitle: 'Bahan Bakar Pergerakan Harga',
    summary:
      'Jumlah lembar atau lot saham yang berhasil diperdagangkan dalam periode tertentu. Volume menunjukkan seberapa kuat minat pasar di balik pergerakan harga.',
    practicalTip: 'Kenaikan harga + volume besar = tren sehat. Breakout tanpa volume besar = rawan False Breakout.',
  },
  {
    id: 'tech-gap',
    term: 'Gap (Gap Up & Gap Down)',
    subtitle: 'Celah Harga Kosong',
    summary:
      'Ruang kosong pada grafik ketika harga pembukaan hari ini melompat jauh di atas (Gap Up) atau di bawah (Gap Down) harga penutupan kemarin karena berita/sentimen besar.',
    practicalTip: 'Banyak Gap pada akhirnya "ditutup" kembali oleh harga di kemudian hari, namun Gap bervolume besar saat rilis laba sering menandai awal tren baru.',
  },
  {
    id: 'tech-breakout',
    term: 'Breakout & False Breakout',
    subtitle: 'Penembusan Level Kunci',
    summary:
      'Breakout adalah keberhasilan harga menembus Resistance untuk memulai tren naik baru. False Breakout terjadi bila harga sempat menembus sebentar lalu cepat turun kembali.',
    practicalTip: 'Cek konfirmasi volume (minimal 1,5x rata-rata) dan tunggu penutupan candle harian agar tidak terjebak False Breakout.',
  },
  {
    id: 'tech-trendline',
    term: 'Trendline',
    subtitle: 'Garis Arah Tren',
    summary:
      'Garis lurus yang menghubungkan minimal dua lembah yang makin tinggi (uptrend) atau dua puncak yang makin rendah (downtrend) untuk membaca arah pergerakan utama.',
    practicalTip: 'Selama harga bertahan di atas Trendline naik, tren utama masih sehat; jebolnya Trendline menjadi sinyal awal waspada.',
  },
];

const TECHNICAL_TERMS_EN: TechnicalTermItem[] = [
  {
    id: 'tech-support',
    term: 'Support',
    subtitle: 'Price Floor Absorbing Declines',
    summary:
      'A lower price zone where buying demand repeatedly steps in to stop the stock from falling further.',
    practicalTip: 'Use Support as a Buy on Weakness reference zone and place Stop Loss slightly below it.',
  },
  {
    id: 'tech-resistance',
    term: 'Resistance',
    subtitle: 'Price Ceiling Capping Rallies',
    summary:
      'An upper price zone where profit-taking supply tends to increase and slow down upward price movement.',
    practicalTip: 'Works well as a Take Profit reference or a breakout trigger zone when volume surges.',
  },
  {
    id: 'tech-pullback',
    term: 'Pullback',
    subtitle: 'Healthy Temporary Dip',
    summary:
      'A brief pause or dip within an intact uptrend—often retesting Support or prior Resistance before resuming higher.',
    practicalTip: 'A Pullback on shrinking red volume offers a far safer entry than chasing extended green candles.',
  },
  {
    id: 'tech-overbought',
    term: 'Overbought',
    subtitle: 'Stretched Buying Momentum',
    summary:
      'A condition where price has rallied too fast in a short span (e.g., RSI > 70), raising the odds of a short-term profit-taking dip.',
    practicalTip: 'Avoid FOMO chasing during Overbought readings; wait for consolidation or a Pullback.',
  },
  {
    id: 'tech-oversold',
    term: 'Oversold',
    subtitle: 'Stretched Selling Pressure',
    summary:
      'A condition where price has dropped sharply in a short span (e.g., RSI < 30), signaling extreme selling and potential rebound.',
    practicalTip: 'Never blindly catch a falling knife—wait for bullish candle confirmation at Support first.',
  },
  {
    id: 'tech-candlestick',
    term: 'Candlestick',
    subtitle: 'OHLC Price Bar',
    summary:
      'A candle-shaped bar displaying four key prices in one period: Open, High, Low, and Close, showing the battle between buyers and sellers.',
    practicalTip: 'A long lower wick (hammer) at Support shows buyers rejecting lower prices; a long upper wick at Resistance warns of selling.',
  },
  {
    id: 'tech-volume',
    term: 'Volume',
    subtitle: 'Fuel Behind Price Moves',
    summary:
      'The total shares or lots traded during a period, revealing the conviction and participation behind a price move.',
    practicalTip: 'Rising price + high volume = strong trend. Breakout on weak volume = high False Breakout risk.',
  },
  {
    id: 'tech-gap',
    term: 'Gap (Gap Up & Gap Down)',
    subtitle: 'Empty Price Space',
    summary:
      'An empty space on the chart when today’s open jumps sharply above (Gap Up) or below (Gap Down) yesterday’s close due to major news or earnings.',
    practicalTip: 'Many Gaps eventually get filled, though high-volume earnings breakaway Gaps often launch strong new trends.',
  },
  {
    id: 'tech-breakout',
    term: 'Breakout & False Breakout',
    subtitle: 'Clearing Key Price Levels',
    summary:
      'A Breakout pushes price decisively above Resistance to start a new leg up; a False Breakout pokes above briefly before reversing back down.',
    practicalTip: 'Verify strong volume (1.5x+ average) and wait for the daily close to filter out False Breakouts.',
  },
  {
    id: 'tech-trendline',
    term: 'Trendline',
    subtitle: 'Primary Trend Direction Line',
    summary:
      'A straight line connecting at least two rising lows (uptrend) or falling highs (downtrend) to visualize the dominant trend.',
    practicalTip: 'As long as price holds above an ascending Trendline, the uptrend remains intact; a clean break warns of a shift.',
  },
];

export function getTechnicalReferenceData(locale: Locale) {
  return {
    chartPatterns: locale === 'en' ? CHART_PATTERNS_EN : CHART_PATTERNS_ID,
    technicalTerms: locale === 'en' ? TECHNICAL_TERMS_EN : TECHNICAL_TERMS_ID,
  };
}
