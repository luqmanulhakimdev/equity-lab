import type { Locale } from '../i18n/LocaleContext';

export interface InvestorLegend {
  id: string;
  name: string;
  nickname: string;
  era: string;
  styleTag: string;
  avatarFile: string;
  accentBg: string;
  storyTitle: string;
  story: string;
  quote: string;
  takeaway: string;
}

const INVESTOR_LEGENDS_ID: InvestorLegend[] = [
  {
    id: 'legend-warren-buffett',
    name: 'Warren Buffett',
    nickname: 'Oracle of Omaha · Berkshire Hathaway',
    era: '1930 – sekarang',
    styleTag: 'Value & Compounding',
    avatarFile: 'warren-buffett.webp',
    accentBg: '#FEF9C3',
    storyTitle: 'Mulai di Usia 11 Tahun, 99% Kekayaan Terbentuk Setelah Usia 50',
    story:
      'Buffett membeli saham pertamanya di usia 11 tahun dan sempat menyesal menjual terlalu cepat saat harga baru naik sedikit. Dari situ ia belajar kekuatan kesabaran: membeli perusahaan luar biasa seperti Coca-Cola dan Apple, lalu membiarkan efek compounding bekerja puluhan tahun tanpa panik oleh berita harian.',
    quote: '“Pasar saham adalah alat untuk memindahkan uang dari orang yang tidak sabar kepada orang yang sabar.”',
    takeaway: 'Waktu dan konsistensi compounding jauh lebih kuat daripada mencari cuan instan.',
  },
  {
    id: 'legend-charlie-munger',
    name: 'Charlie Munger',
    nickname: 'Arsitek Mental Model · Wakil Ketua Berkshire',
    era: '1924 – 2023',
    styleTag: 'Quality & Mental Models',
    avatarFile: 'charlie-munger.webp',
    accentBg: '#ECFDF5',
    storyTitle: 'Mengubah Cara Pandang Buffett dari "Murah Biasa" ke "Bisnis Hebat"',
    story:
      'Awalnya Buffett suka membeli perusahaan biasa yang sedang super murah. Munger meyakinkannya melalui akuisisi See’s Candies (1972) bahwa jauh lebih menguntungkan membeli perusahaan berkualitas unggul dengan merek kuat di harga wajar, daripada perusahaan biasa-biasa saja di harga murah.',
    quote: '“Uang besar tidak dihasilkan saat membeli atau menjual, melainkan saat menunggu.”',
    takeaway: 'Fokus pada kualitas bisnis jangka panjang dan hindari kesalahan bodoh yang bisa dicegah.',
  },
  {
    id: 'legend-benjamin-graham',
    name: 'Benjamin Graham',
    nickname: 'Bapak Value Investing · Penulis The Intelligent Investor',
    era: '1894 – 1976',
    styleTag: 'Margin of Safety',
    avatarFile: 'benjamin-graham.webp',
    accentBg: '#EEF2FF',
    storyTitle: 'Bangkit dari Krisis 1929 dan Menciptakan Konsep "Mr. Market"',
    story:
      'Setelah mengalami langsung kejatuhan besar pasar saham tahun 1929, Graham merumuskan disiplin analisis laporan keuangan modern dan Margin of Safety. Ia menciptakan perumpamaan "Mr. Market"—rekan bisnis yang emosional—untuk mengajarkan bahwa gejolak harga harian harus dimanfaatkan, bukan diikuti.',
    quote: '“Dalam jangka pendek pasar adalah mesin pemungutan suara, tetapi dalam jangka panjang ia adalah mesin penimbang.”',
    takeaway: 'Selalu beli dengan diskon dari nilai wajar agar modal terlindungi dari kesalahan proyeksi.',
  },
  {
    id: 'legend-peter-lynch',
    name: 'Peter Lynch',
    nickname: 'Legenda Magellan Fund · Pencetus Multibagger',
    era: '1944 – sekarang',
    styleTag: 'Growth & Multibagger',
    avatarFile: 'peter-lynch.webp',
    accentBg: '#E0F2FE',
    storyTitle: 'Mengembangkan Dana $18 Juta Menjadi $14 Miliar Lewat Riset Sehari-Hari',
    story:
      'Saat memimpin Fidelity Magellan Fund (1977–1990), Lynch mencetak rata-rata imbal hasil 29% per tahun. Rahasianya sederhana: ia sering menemukan ide saham multibagger dari produk yang laris di sekitar kita—seperti Dunkin’ Donuts dan mal lokal—lalu memverifikasi pertumbuhan labanya di laporan keuangan.',
    quote: '“Ketahui apa yang Anda miliki, dan ketahui alasan mengapa Anda memilikinya.”',
    takeaway: 'Investor ritel punya keunggulan mengamati bisnis laris sehari-hari lebih cepat daripada analis di menara kantor.',
  },
  {
    id: 'legend-john-templeton',
    name: 'Sir John Templeton',
    nickname: 'Pelopor Investasi Global & Contrarian',
    era: '1912 – 2008',
    styleTag: 'Contrarian Value',
    avatarFile: 'john-templeton.webp',
    accentBg: '#FFF7ED',
    storyTitle: 'Membeli 104 Saham di Tengah Kepanikan Perang 1939 dan Untung 4x Lipat',
    story:
      'Saat Perang Dunia II pecah tahun 1939 dan semua orang panik menjual saham, Templeton justru mengambil langkah berani: membeli 104 saham perusahaan AS yang harganya jatuh di bawah $1 per lembar. Empat tahun kemudian, 100 di antaranya mencetak keuntungan besar hingga modalnya berlipat lebih dari empat kali.',
    quote: '“Saat pesimisme mencapai titik paling ekstrem adalah waktu terbaik untuk membeli.”',
    takeaway: 'Keberanian membeli aset berkualitas saat pasar sedang ketakutan sering menghasilkan imbal hasil terbaik.',
  },
  {
    id: 'legend-lo-kheng-hong',
    name: 'Lo Kheng Hong',
    nickname: 'Warren Buffett-nya Indonesia · Value Investor BEI',
    era: '1959 – sekarang',
    styleTag: 'Value Investing BEI',
    avatarFile: 'lo-kheng-hong.webp',
    accentBg: '#FDF2F8',
    storyTitle: 'Dari Karyawan Bank Sederhana Hingga Kolektor "Mercy di Harga Bajaj"',
    story:
      'Memulai investasi saham di usia 30 tahun sambil bekerja sebagai karyawan bank, Pak Lo tekun membaca laporan keuangan tahunan emiten BEI. Saat krisis 1998 membuat saham berkualitas jatuh parah, ia membeli saham perusahaan alat berat besar di harga super murah dan menahannya bertahun-tahun hingga nilainya melonjak puluhan kali lipat.',
    quote: '“Membeli Mercy di harga bajaj, lalu tidur nyenyak menunggu pasar menyadari nilai sebenarnya.”',
    takeaway: 'Investor ritel Indonesia bisa sukses besar di BEI hanya dengan sabar membaca laporan keuangan dan membeli bisnis hebat saat terdiskon.',
  },
];

const INVESTOR_LEGENDS_EN: InvestorLegend[] = [
  {
    id: 'legend-warren-buffett',
    name: 'Warren Buffett',
    nickname: 'Oracle of Omaha · Berkshire Hathaway',
    era: '1930 – present',
    styleTag: 'Value & Compounding',
    avatarFile: 'warren-buffett.webp',
    accentBg: '#FEF9C3',
    storyTitle: 'Started at Age 11, Built 99% of His Wealth After Age 50',
    story:
      'Buffett bought his first stock at age 11 and regretted selling too early for a tiny gain. That early lesson taught him the power of patience: buying wonderful businesses like Coca-Cola and Apple, then letting compounding work quietly for decades without reacting to daily noise.',
    quote: '“The stock market is a device for transferring money from the impatient to the patient.”',
    takeaway: 'Time in the market and compounding beat chasing quick short-term wins.',
  },
  {
    id: 'legend-charlie-munger',
    name: 'Charlie Munger',
    nickname: 'Master of Mental Models · Berkshire Vice Chairman',
    era: '1924 – 2023',
    styleTag: 'Quality & Mental Models',
    avatarFile: 'charlie-munger.webp',
    accentBg: '#ECFDF5',
    storyTitle: 'Shifted Berkshire from "Cheap Bargains" to "Wonderful Businesses"',
    story:
      'Early on, Buffett favored cheap, mediocre companies. Through the 1972 See’s Candies acquisition, Munger convinced him it is far better to buy an extraordinary business with durable pricing power at a fair price than a mediocre company at a cheap price.',
    quote: '“The big money is not in the buying and the selling, but in the waiting.”',
    takeaway: 'Prioritize enduring business quality and stay disciplined by avoiding preventable mistakes.',
  },
  {
    id: 'legend-benjamin-graham',
    name: 'Benjamin Graham',
    nickname: 'Father of Value Investing · The Intelligent Investor',
    era: '1894 – 1976',
    styleTag: 'Margin of Safety',
    avatarFile: 'benjamin-graham.webp',
    accentBg: '#EEF2FF',
    storyTitle: 'Survived the 1929 Crash and Invented "Mr. Market"',
    story:
      'After living through the devastating 1929 market crash, Graham pioneered modern financial statement analysis and the Margin of Safety. He created the "Mr. Market" allegory—an emotional business partner—to show investors that mood swings are there to serve you, not instruct you.',
    quote: '“In the short run, the market is a voting machine, but in the long run, it is a weighing machine.”',
    takeaway: 'Always demand a discount to intrinsic value so your capital stays cushioned against surprises.',
  },
  {
    id: 'legend-peter-lynch',
    name: 'Peter Lynch',
    nickname: 'Magellan Fund Legend · Coined "Multibagger"',
    era: '1944 – present',
    styleTag: 'Growth & Multibagger',
    avatarFile: 'peter-lynch.webp',
    accentBg: '#E0F2FE',
    storyTitle: 'Grew $18 Million to $14 Billion by Spotting Everyday Winners',
    story:
      'Leading Fidelity’s Magellan Fund (1977–1990), Lynch averaged 29% annual returns. His edge was remarkably practical: spotting booming consumer brands in everyday life—like Dunkin’ Donuts and busy retail chains—then verifying their earnings growth in financial reports.',
    quote: '“Know what you own, and know why you own it.”',
    takeaway: 'Retail investors can spot thriving everyday businesses long before Wall Street catches on.',
  },
  {
    id: 'legend-john-templeton',
    name: 'Sir John Templeton',
    nickname: 'Pioneer of Global & Contrarian Investing',
    era: '1912 – 2008',
    styleTag: 'Contrarian Value',
    avatarFile: 'john-templeton.webp',
    accentBg: '#FFF7ED',
    storyTitle: 'Bought 104 Stocks During the 1939 War Panic and Quadrupled His Money',
    story:
      'When World War II broke out in 1939 and investors fled equities in fear, Templeton boldly bought shares in 104 U.S. companies trading under $1 per share. Four years later, 100 of them turned profitable and multiplied his capital more than fourfold.',
    quote: '“The time of maximum pessimism is the best time to buy.”',
    takeaway: 'Buying sound businesses when fear peaks often produces the greatest long-term rewards.',
  },
  {
    id: 'legend-lo-kheng-hong',
    name: 'Lo Kheng Hong',
    nickname: 'The Warren Buffett of Indonesia · IDX Value Investor',
    era: '1959 – present',
    styleTag: 'IDX Value Investing',
    avatarFile: 'lo-kheng-hong.webp',
    accentBg: '#FDF2F8',
    storyTitle: 'From Humble Bank Employee to Buying "Mercedes at Bajaj Prices"',
    story:
      'Starting his stock journey at age 30 while working at a bank, Lo Kheng Hong dedicated himself to reading annual IDX financial reports. During the 1998 Asian crisis, he accumulated deeply discounted blue-chip shares and held patiently for years as they multiplied dozens of times over.',
    quote: '“Buy a Mercedes at the price of a tuk-tuk, then sleep soundly until the market realizes its true worth.”',
    takeaway: 'Indonesian retail investors can build extraordinary wealth on IDX through patient financial-report reading and valuation discipline.',
  },
];

export function getInvestorLegends(locale: Locale): InvestorLegend[] {
  return locale === 'en' ? INVESTOR_LEGENDS_EN : INVESTOR_LEGENDS_ID;
}
