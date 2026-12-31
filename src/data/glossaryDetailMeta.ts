import type { GlossaryCategory, GlossaryTerm } from './learningData';
import type { Locale } from '../i18n/LocaleContext';

export type AnalogyVisualScene =
  | 'market-pulse'
  | 'order-matching'
  | 'retail-flow'
  | 'fundamental-scale'
  | 'technical-wave'
  | 'corporate-vault';

export interface GlossaryTermDetail {
  professionalDeepDive: string;
  pioneerOrOrigin: string;
  analogyTitle: string;
  analogyStory: string;
  visualScene: AnalogyVisualScene;
}

interface CuratedMeta {
  id: {
    deepDive: string;
    pioneer: string;
    analogyTitle: string;
    analogyStory: string;
  };
  en: {
    deepDive: string;
    pioneer: string;
    analogyTitle: string;
    analogyStory: string;
  };
  scene: AnalogyVisualScene;
}

const CURATED_GLOSSARY_META: Record<string, CuratedMeta> = {
  'term-ihsg': {
    scene: 'market-pulse',
    id: {
      deepDive:
        'IHSG dihitung menggunakan metode rata-rata tertimbang kapitalisasi pasar (market-cap weighted) terhadap seluruh saham tercatat di papan reguler BEI. Emiten berkapitalisasi raksasa seperti perbankan besar memiliki bobot jauh lebih besar dalam menggerakkan arah indeks dibanding emiten kecil.',
      pioneer:
        'Diperkenalkan resmi oleh Bursa Efek Jakarta (kini Bursa Efek Indonesia / BEI) pada 1 April 1983 dengan tanggal dasar 10 Agustus 1982 pada nilai indeks 100.',
      analogyTitle: 'Analogi: Rapor Rata-Rata Satu Sekolah',
      analogyStory:
        'IHSG seperti nilai rata-rata seluruh siswa dalam satu sekolah besar. Jika beberapa kelas unggulan nilainya naik kompak, rapor rata-rata sekolah ikut naik meski ada beberapa siswa yang nilainya turun.',
    },
    en: {
      deepDive:
        'IHSG (Jakarta Composite Index) is calculated using a market-capitalization weighted methodology across all regular-board issuers on IDX. Mega-cap banks and conglomerates carry substantially heavier weight in moving the index than small caps.',
      pioneer:
        'Officially launched by the Jakarta Stock Exchange (now Indonesia Stock Exchange / IDX) on April 1, 1983, using August 10, 1982 as its base date at 100.',
      analogyTitle: 'Analogy: A School-Wide Average Report Card',
      analogyStory:
        'IHSG works like the average grade of an entire school. When the largest, highest-weighted classes perform well together, the overall school average climbs even if a few individual students dip.',
    },
  },
  'term-ath': {
    scene: 'market-pulse',
    id: {
      deepDive:
        'All-Time High (ATH) menandai rekor harga tertinggi sepanjang sejarah pencatatan suatu efek. Meski pemula sering mengira harga ATH sudah "terlalu mahal", banyak analis momentum justru melihat breakout ATH bervolume tinggi sebagai sinyal kekuatan tren karena tidak ada lagi antrean investor nyangkut yang menunggu impas di atasnya.',
      pioneer:
        'Konsep membeli saham di rekor tertinggi baru dipopulerkan oleh Nicolas Darvas (1960) dan William J. O’Neil lewat metodologi CAN SLIM dalam buku "How to Make Money in Stocks" (1988).',
      analogyTitle: 'Analogi: Atlet Memecahkan Rekor Dunia Baru',
      analogyStory:
        'Seperti pelari atau pelompat tinggi yang baru saja memecahkan rekor dunia di stadion—alih-alih berarti ia akan langsung berhenti, pencapaian rekor baru sering membuktikan bahwa performanya sedang di puncak terbaik.',
    },
    en: {
      deepDive:
        'All-Time High (ATH) marks the highest price a security has ever traded since listing. While beginners often assume an ATH is "too expensive," momentum analysts frequently view high-volume ATH breakouts as a sign of institutional strength with zero overhead trapped supply.',
      pioneer:
        'Buying leading stocks at new highs was popularized by Nicolas Darvas (1960) and William J. O’Neil through the CAN SLIM framework in "How to Make Money in Stocks" (1988).',
      analogyTitle: 'Analogy: An Athlete Setting a New World Record',
      analogyStory:
        'Like an Olympic sprinter shattering a world record—breaking into uncharted highs often proves peak form rather than immediate exhaustion, provided fundamentals keep backing the momentum.',
    },
  },
  'term-bull-market': {
    scene: 'market-pulse',
    id: {
      deepDive:
        'Bull Market mencerminkan ekspansi ekonomi, pertumbuhan laba emiten, dan tingginya selera risiko investor. Secara konvensional, fase ini ditandai kenaikan indeks minimal 20% dari titik terendah sebelumnya disertai aliran dana institusi yang berkelanjutan.',
      pioneer:
        'Berasal dari bahasa pasar keuangan London awal abad ke-18 (era South Sea Bubble, ~1714) yang menggambarkan banteng menyeruduk lawannya dari bawah ke atas.',
      analogyTitle: 'Analogi: Banteng Menyeruduk ke Atas',
      analogyStory:
        'Saat bertarung, banteng selalu menundukkan kepala lalu mengayunkan tanduknya ke atas. Begitulah pasar Bullish: setiap koreksi ringan justru disambut pembeli yang mendorong harga naik lebih tinggi.',
    },
    en: {
      deepDive:
        'A Bull Market reflects economic expansion, rising corporate earnings, and strong investor risk appetite. Conventionally defined as a sustained 20%+ rally from prior lows backed by persistent institutional inflows.',
      pioneer:
        'Originated in early 18th-century London financial circles (circa 1714, South Sea Bubble era), inspired by how a bull thrusts its horns upward when attacking.',
      analogyTitle: 'Analogy: A Bull Thrusting Upward',
      analogyStory:
        'When a bull charges, it drives its horns sharply upward. In a Bull Market, buyers eagerly step in on dips and propel prices progressively higher.',
    },
  },
  'term-bear-market': {
    scene: 'market-pulse',
    id: {
      deepDive:
        'Bear Market menandakan fase kontraksi atau pesimisme pasar ketika indeks atau aset turun lebih dari 20% dari puncak tertingginya. Bagi investor berorientasi nilai, fase ini sering menjadi periode akumulasi terbaik karena perusahaan berkualitas ikut terdiskon.',
      pioneer:
        'Muncul di bursa London awal abad ke-18 dari ungkapan pedagang kulit beruang ("bearskin jobbers") yang menjual kulit sebelum beruangnya tertangkap, serta cara beruang mencakar dari atas ke bawah.',
      analogyTitle: 'Analogi: Cakaran Beruang ke Bawah',
      analogyStory:
        'Beruang menyerang dengan mengayunkan cakarnya dari atas ke bawah. Begitu pula Bear Market: sentimen negatif terus menekan harga turun sehingga investor pemula cenderung panik, sementara investor sabar menyiapkan kas.',
    },
    en: {
      deepDive:
        'A Bear Market signals prolonged pessimism or economic contraction when an index falls 20% or more from its peak. For disciplined value investors, Bear Markets often create the best long-term buying discounts.',
      pioneer:
        'Traced to early 18th-century London "bearskin jobbers" who sold skins before catching the bear—expecting prices to drop—paired with how a bear swipes its paws downward.',
      analogyTitle: 'Analogy: A Bear Swiping Downward',
      analogyStory:
        'A bear strikes downward with heavy paws. During a Bear Market, selling pressure repeatedly pushes rallies lower until valuations become deeply attractive again.',
    },
  },
  'term-ipo': {
    scene: 'corporate-vault',
    id: {
      deepDive:
        'IPO merupakan proses transformasi perusahaan tertutup menjadi perusahaan terbuka (Tbk) melalui penawaran saham perdana ke publik. Dana hasil IPO umumnya dipakai untuk ekspansi bisnis, pelunasan utang, atau penguatan modal kerja sesuai prospektus resmi.',
      pioneer:
        'IPO modern pertama di dunia dipelopori oleh Vereenigde Oostindische Compagnie (VOC) di Bursa Efek Amsterdam pada tahun 1602.',
      analogyTitle: 'Analogi: Membuka Kemitraan Warung ke Publik',
      analogyStory:
        'Seperti pemilik restoran keluarga yang ingin membuka 50 cabang baru, lalu mengundang masyarakat luas ikut menyetor modal dan resmi berbagi kepemilikan lewat pendaftaran bursa.',
    },
    en: {
      deepDive:
        'An IPO transforms a private company into a publicly traded corporation by offering shares to public investors for the first time. Proceeds typically fund business expansion, debt reduction, or working capital per the official prospectus.',
      pioneer:
        'The world’s first modern IPO was pioneered by the Dutch East India Company (VOC) on the Amsterdam Stock Exchange in 1602.',
      analogyTitle: 'Analogy: Opening a Family Restaurant to Public Co-Owners',
      analogyStory:
        'Like a thriving family restaurant inviting the public to contribute expansion capital in exchange for official ownership certificates traded openly on an exchange.',
    },
  },
  'term-blue-chip': {
    scene: 'fundamental-scale',
    id: {
      deepDive:
        'Saham Blue Chip merujuk pada emiten berkapitalisasi pasar besar, neraca keuangan kokoh, pangsa pasar dominan, serta rekam jejak laba dan dividen konsisten melewati berbagai siklus ekonomi.',
      pioneer:
        'Dipelopori oleh Oliver Gingold, jurnalis Dow Jones, pada tahun 1923 setelah mengamati saham-saham unggulan berharga tinggi dan menyamakannya dengan keping poker berwarna biru yang bernilai paling tinggi.',
      analogyTitle: 'Analogi: Keping Poker Biru Bernilai Tertinggi',
      analogyStory:
        'Di meja permainan poker tradisional, keping biru adalah keping paling bernilai dibanding merah dan putih. Di pasar saham, Blue Chip adalah perusahaan paling tangguh yang menjadi fondasi portofolio.',
    },
    en: {
      deepDive:
        'Blue Chip stocks represent large-cap industry leaders with fortress balance sheets, durable competitive moats, high liquidity, and dependable earnings across economic cycles.',
      pioneer:
        'Coined by Dow Jones reporter Oliver Gingold in 1923, inspired by the blue poker chip traditionally carrying the highest value on the table.',
      analogyTitle: 'Analogy: The Highest-Value Blue Poker Chip',
      analogyStory:
        'Just as blue chips hold the highest value in poker, Blue Chip companies are the battle-tested anchors of a long-term stock portfolio.',
    },
  },
  'term-dca': {
    scene: 'market-pulse',
    id: {
      deepDive:
        'DCA adalah metode alokasi modal sistematis dengan membeli aset secara berkala menggunakan nominal tetap. Secara matematis, metode ini menurunkan rata-rata harga beli per lembar (weighted average cost) karena membeli lebih banyak unit saat pasar turun.',
      pioneer:
        'Dipopulerkan oleh Benjamin Graham, bapak Value Investing, melalui buku klasiknya "The Intelligent Investor" (1949).',
      analogyTitle: 'Analogi: Belanja Beras dengan Anggaran Tetap Tiap Bulan',
      analogyStory:
        'Jika tiap bulan Anda selalu menyisihkan Rp 100 ribu untuk membeli beras, saat harga beras sedang turun Anda otomatis membawa pulang lebih banyak kilogram, dan saat mahal Anda membeli lebih sedikit tanpa perlu stres menebak harga.',
    },
    en: {
      deepDive:
        'DCA systematically invests a fixed amount on a set schedule regardless of price swings. Mathematically, it lowers your weighted average cost per share by purchasing more units during dips and fewer during rallies.',
      pioneer:
        'Popularized by Benjamin Graham, the father of Value Investing, in his landmark 1949 book "The Intelligent Investor."',
      analogyTitle: 'Analogy: Fixed Monthly Grocery Budget',
      analogyStory:
        'Spending the exact same budget every month means you automatically bring home more units whenever prices go on sale and fewer when prices are high—without ever guessing the bottom.',
    },
  },
  'term-compounding-interest': {
    scene: 'market-pulse',
    id: {
      deepDive:
        'Compounding terjadi ketika imbal hasil (capital gain dan dividen) diinvestasikan kembali sehingga ikut menghasilkan keuntungan baru. Dalam jangka panjang (10–20 tahun), pertumbuhan aset berubah dari garis lurus menjadi kurva eksponensial.',
      pioneer:
        'Konsep matematisnya dirumuskan oleh Jacob Bernoulli (1683) saat meneliti konstanta e, dan prinsip investasinya dipopulerkan secara luas oleh Warren Buffett.',
      analogyTitle: 'Analogi: Bola Salju Menggelinding dari Puncak Bukit',
      analogyStory:
        'Bola salju kecil yang didorong dari puncak bukit panjang perlahan menempelkan salju baru di setiap putaran—semakin jauh menggelinding, ukurannya membesar berkali-kali lipat dengan sendirinya.',
    },
    en: {
      deepDive:
        'Compounding occurs when reinvested gains and dividends generate their own earnings. Over 10–20 years, portfolio growth shifts from linear accumulation into a steep exponential curve.',
      pioneer:
        'Mathematically formalized by Jacob Bernoulli in 1683 while studying the constant e, and championed in modern investing by Warren Buffett.',
      analogyTitle: 'Analogy: A Snowball Rolling Down a Long Hill',
      analogyStory:
        'Push a small snowball down a very long snowy hill: every rotation picks up a thicker outer layer until the snowball grows exponentially on its own.',
    },
  },
  'term-per': {
    scene: 'fundamental-scale',
    id: {
      deepDive:
        'Price to Earnings Ratio (PER) mengukur berapa kali lipat harga pasar saham dibandingkan laba bersih per saham (EPS) tahunannya. PER membantu menilai ekspektasi pasar terhadap pertumbuhan laba emiten dibandingkan rata-rata sektor dan historisnya.',
      pioneer:
        'Dipopulerkan sebagai fondasi analisis sekuritas modern oleh Benjamin Graham dan David Dodd dalam buku "Security Analysis" (1934).',
      analogyTitle: 'Analogi: Waktu Balik Modal Membeli Kost-Kostan',
      analogyStory:
        'Jika sebuah kost dijual Rp 1 miliar dan menghasilkan untung bersih Rp 100 juta per tahun, butuh 10 tahun untuk balik modal—itulah PER 10x. Makin rendah PER pada bisnis sehat, makin cepat balik modalnya.',
    },
    en: {
      deepDive:
        'Price to Earnings Ratio (PER) compares a company’s share price to its annual Earnings Per Share (EPS), showing how many years of current earnings the market is willing to pay for the business.',
      pioneer:
        'Standardized as a cornerstone of modern security analysis by Benjamin Graham and David Dodd in "Security Analysis" (1934).',
      analogyTitle: 'Analogy: Payback Years on a Rental Property',
      analogyStory:
        'Buying a Rp 1 billion rental property that nets Rp 100 million a year takes 10 years to pay back—a PER of 10x. Lower PER on a healthy business means faster payback.',
    },
  },
  'term-margin-of-safety': {
    scene: 'fundamental-scale',
    id: {
      deepDive:
        'Margin of Safety adalah prinsip membeli aset secara signifikan di bawah estimasi nilai intrinsiknya untuk menyerap risiko kesalahan proyeksi, perlambatan ekonomi, atau gejolak pasar tak terduga.',
      pioneer:
        'Dirumuskan oleh Benjamin Graham dan David Dodd (1934) serta disebut Warren Buffett sebagai "tiga kata paling penting dalam investasi".',
      analogyTitle: 'Analogi: Jembatan Kapasitas 10 Ton untuk Truk 6 Ton',
      analogyStory:
        'Insinyur selalu membangun jembatan jauh lebih kuat dari beban harian truk yang melintas. Selisih kekuatan ekstra itulah bantalan pengaman yang melindungi modal Anda dari kejutan buruk.',
    },
    en: {
      deepDive:
        'Margin of Safety is the discipline of buying a security well below its estimated intrinsic value to absorb forecasting errors, economic shocks, or unexpected business setbacks.',
      pioneer:
        'Coined by Benjamin Graham and David Dodd (1934) and famously called "the three most important words in investing" by Warren Buffett.',
      analogyTitle: 'Analogy: A 10-Ton Bridge Carrying a 6-Ton Truck',
      analogyStory:
        'Engineers always build bridges far stronger than everyday truck loads. That extra structural cushion is the safety buffer protecting your capital from surprises.',
    },
  },
  'term-candlestick': {
    scene: 'technical-wave',
    id: {
      deepDive:
        'Grafik Candlestick memvisualisasikan empat titik harga krusial (Open, High, Low, Close) dalam satu batang lilin. Warna badan (body) menunjukkan pemenang sesi antara pembeli vs penjual, sementara sumbu (wick) merekam penolakan harga ekstrem.',
      pioneer:
        'Dipelopori oleh pedagang beras legendaris Jepang, Munehisa Homma, pada abad ke-18 di Bursa Beras Dojima (Osaka), lalu diperkenalkan ke Barat oleh Steve Nison pada 1991.',
      analogyTitle: 'Analogi: Rekaman Tarik Tambang Pembeli vs Penjual',
      analogyStory:
        'Satu batang candlestick ibarat rekaman pertandingan tarik tambang harian: bagian badan menunjukkan siapa yang menang di akhir hari, sedangkan ekor panjangnya menunjukkan seberapa jauh tali sempat ditarik lawan.',
    },
    en: {
      deepDive:
        'Candlestick charts visualize four vital price points (Open, High, Low, Close) in one bar. The real body reveals who won the session—buyers or sellers—while wicks expose rejected price extremes.',
      pioneer:
        'Pioneered by 18th-century Japanese rice trader Munehisa Homma at the Dojima Rice Exchange in Osaka, and brought to Western markets by Steve Nison in 1991.',
      analogyTitle: 'Analogy: A Tug-of-War Match Recap',
      analogyStory:
        'Each candle summarizes a daily tug-of-war: the solid body shows who won at the closing bell, while the wicks mark how far the opposing side managed to pull during the match.',
    },
  },
  'term-rsi': {
    scene: 'technical-wave',
    id: {
      deepDive:
        'Relative Strength Index (RSI) menghitung rasio rata-rata kenaikan terhadap rata-rata penurunan harga (standar 14 periode) dalam skala 0–100 untuk mendeteksi kejenuhan momentum (overbought/oversold) serta divergensi tren.',
      pioneer:
        'Diciptakan oleh insinyur mekanik sekaligus analis teknikal ternama, J. Welles Wilder Jr., dalam bukunya "New Concepts in Technical Trading Systems" (1978).',
      analogyTitle: 'Analogi: Jarum Suhu Mesin Mobil',
      analogyStory:
        'RSI bekerja seperti pengukur suhu mesin: di atas 70 artinya mesin sudah terlalu panas (jenuh beli, butuh pendinginan), sedangkan di bawah 30 artinya terlalu dingin (jenuh jual, berpeluang bangkit).',
    },
    en: {
      deepDive:
        'Relative Strength Index (RSI) compares average upward closes against average downward closes (typically 14 periods) on a 0–100 scale to identify overbought/oversold extremes and momentum divergences.',
      pioneer:
        'Invented by mechanical engineer and technical analyst J. Welles Wilder Jr. in his 1978 book "New Concepts in Technical Trading Systems."',
      analogyTitle: 'Analogy: A Car Engine Temperature Gauge',
      analogyStory:
        'RSI acts like a dashboard temperature needle: above 70 the engine is overheating (overbought and due for a breather), while below 30 it is running cold (oversold and primed for a bounce).',
    },
  },
  'term-support': {
    scene: 'technical-wave',
    id: {
      deepDive:
        'Support adalah zona keseimbangan permintaan di mana minat beli institusi maupun ritel secara historis menyerap tekanan jual. Semakin sering suatu area diuji dan memantul disertai volume, semakin kuat signifikansi psikologisnya.',
      pioneer:
        'Berakar dari Teori Dow yang dirumuskan oleh Charles H. Dow (pendiri Wall Street Journal & Dow Jones) pada akhir abad ke-19.',
      analogyTitle: 'Analogi: Lantai Trampolin di Dalam Ruangan',
      analogyStory:
        'Support ibarat lantai trampolin: tiap kali bola harga jatuh menyentuh lantai tersebut, daya pantul pembeli mendorongnya naik lagi—kecuali beban jual terlalu berat hingga lantai jebol.',
    },
    en: {
      deepDive:
        'Support is a historical demand zone where institutional and retail buying consistently absorbs selling pressure. The more times price respects a zone on solid volume, the stronger its psychological weight.',
      pioneer:
        'Rooted in Dow Theory formulated by Charles H. Dow (co-founder of Dow Jones & The Wall Street Journal) in the late 19th century.',
      analogyTitle: 'Analogy: A Trampoline Floor Inside a Room',
      analogyStory:
        'Support behaves like a sturdy floor: whenever price drops onto it, waiting buyers cushion the fall and bounce it back up—unless overwhelming selling breaks straight through.',
    },
  },
  'term-resistance': {
    scene: 'technical-wave',
    id: {
      deepDive:
        'Resistance adalah zona pasokan di mana aksi ambil untung dan penjual yang sebelumnya nyangkut cenderung membanjiri pasar, menahan kenaikan harga hingga ada tenaga beli (volume) yang cukup besar untuk menembusnya.',
      pioneer:
        'Berakar dari Teori Dow oleh Charles H. Dow dan dikembangkan lebih lanjut oleh Richard Schabacker serta Edwards & Magee (1948).',
      analogyTitle: 'Analogi: Langit-Langit Ruangan',
      analogyStory:
        'Resistance ibarat atap ruangan yang menahan bola pantulan naik lebih tinggi. Namun begitu bola dilempar sangat kencang (volume besar) hingga menembus atap, atap lama itu berubah menjadi lantai baru!',
    },
    en: {
      deepDive:
        'Resistance is a supply ceiling where profit-taking and prior trapped sellers flood the market, capping rallies until strong volume demand absorbs all overhead shares.',
      pioneer:
        'Rooted in Charles H. Dow’s Dow Theory and codified in classic chart analysis by Richard Schabacker and Edwards & Magee (1948).',
      analogyTitle: 'Analogy: The Ceiling of a Room',
      analogyStory:
        'Resistance acts like a ceiling stopping a bouncing ball from rising higher. Once thrown with enough force (heavy volume) to break through, that old ceiling becomes the new floor.',
    },
  },
  'term-multibagger': {
    scene: 'fundamental-scale',
    id: {
      deepDive:
        'Multibagger menggambarkan saham yang harganya berlipat ganda (2x = two-bagger, 10x = ten-bagger) berkat ekspansi laba berkelanjutan, keunggulan kompetitif kuat, serta kesabaran investor menahannya dalam jangka panjang.',
      pioneer:
        'Dipelopori oleh manajer investasi legendaris Fidelity Magellan Fund, Peter Lynch, dalam buku "One Up On Wall Street" (1988), terinspirasi dari istilah "bags/bases" di olahraga bisbol.',
      analogyTitle: 'Analogi: Menanam Bibit Pohon Buah Unggul',
      analogyStory:
        'Anda membeli bibit pohon kecil seharga murah dan merawatnya dengan sabar selama beberapa tahun. Saat pohon tumbuh raksasa dan panen berlimpah tiap musim, nilainya melesat berkali-kali lipat dari modal bibit awal.',
    },
    en: {
      deepDive:
        'A Multibagger describes a stock multiplying several times over (2x = two-bagger, 10x = ten-bagger) driven by compounding earnings growth, durable moats, and long-term investor patience.',
      pioneer:
        'Coined by legendary Fidelity Magellan Fund manager Peter Lynch in "One Up On Wall Street" (1988), inspired by baseball bases ("bags").',
      analogyTitle: 'Analogy: Planting a Prize Fruit Sapling',
      analogyStory:
        'You buy a young sapling at a modest price and nurture it patiently for years. Once it matures into a giant fruit-bearing tree, its worth multiplies many times over your initial cost.',
    },
  },
  'term-fomo': {
    scene: 'retail-flow',
    id: {
      deepDive:
        'Dalam keuangan perilaku (behavioral finance), FOMO adalah bias kognitif yang membuat investor mengabaikan valuasi dan manajemen risiko karena tekanan sosial melihat orang lain mencetak profit cepat.',
      pioneer:
        'Istilah FOMO pertama kali dipopulerkan oleh penulis dan pemodal ventura Patrick J. McGinnis di majalah Harvard Business School pada tahun 2004.',
      analogyTitle: 'Analogi: Ikut Antre Panjang Tanpa Tahu Apa yang Dijual',
      analogyStory:
        'Melihat kerumunan orang berlari masuk toko lalu Anda ikut berebut membeli barang mahal tanpa mengecek kualitasnya—hanya karena takut kehabisan.',
    },
    en: {
      deepDive:
        'In behavioral finance, FOMO is a cognitive bias causing investors to abandon valuation discipline and risk controls out of social anxiety over watching others make rapid gains.',
      pioneer:
        'Coined by author and venture capitalist Patrick J. McGinnis in a 2004 Harvard Business School publication.',
      analogyTitle: 'Analogy: Joining a Huge Line Without Knowing What’s Sold',
      analogyStory:
        'Seeing a crowd sprint into a store and rushing to buy an overpriced item without checking its quality—simply out of fear of being left behind.',
    },
  },
  'term-haka': {
    scene: 'order-matching',
    id: {
      deepDive:
        'HAKA (Hajar Kanan) adalah eksekusi beli agresif dengan menembak langsung harga antrean jual terendah (Ask/Offer) di sisi kanan order book. Strategi ini memprioritaskan kecepatan eksekusi di atas diskon harga antrean.',
      pioneer:
        'Lahir dan populer dari komunitas trader ritel pasar modal Indonesia sejak era aplikasi online trading BEI berkembang pesat pada dekade 2010-an.',
      analogyTitle: 'Analogi: Langsung Bayar Harga Pas di Kasir Tanpa Menawar',
      analogyStory:
        'Di pasar ramai, daripada mengantre menawar dan takut barangnya habis diborong orang lain, Anda langsung membayar sesuai label harga penjual agar barang detik itu juga jadi milik Anda.',
    },
    en: {
      deepDive:
        'HAKA (Hajar Kanan / "Hit the Right") is an aggressive market-taking buy directly against the lowest Ask/Offer on the right side of the order book, prioritizing instant fill over waiting in the Bid queue.',
      pioneer:
        'Originated organically within Indonesia’s retail stock trading community as mobile online trading apps surged on IDX during the 2010s.',
      analogyTitle: 'Analogy: Paying Sticker Price Immediately Without Haggling',
      analogyStory:
        'At a busy stall, instead of haggling and risking the last item selling out, you immediately pay the seller’s asking price to secure it on the spot.',
    },
  },
  'term-haki': {
    scene: 'order-matching',
    id: {
      deepDive:
        'HAKI (Hajar Kiri) adalah eksekusi jual agresif dengan langsung melepas saham ke antrean pembeli tertinggi (Bid) di sisi kiri order book demi segera mengamankan likuiditas kas atau menjalankan Cut Loss cepat.',
      pioneer:
        'Populer bersamaan dengan istilah HAKA di kalangan trader ritel Indonesia untuk menggambarkan eksekusi jual instan pada tampilan order book kiri-kanan sekuritas.',
      analogyTitle: 'Analogi: Langsung Melepas Barang ke Penawar Pertama',
      analogyStory:
        'Saat Anda butuh uang tunai segera atau melihat cuaca mulai badai, Anda langsung menyerahkan dagangan ke pembeli yang sudah memegang uang di depan mata tanpa menunggu penawar lebih tinggi.',
    },
    en: {
      deepDive:
        'HAKI (Hajar Kiri / "Hit the Left") is an aggressive sell order hitting the highest Bid on the left side of the order book to exit instantly into cash or execute an urgent Stop Loss.',
      pioneer:
        'Emerged alongside HAKA among Indonesian retail traders referencing the left-Bid / right-Ask layout of local brokerage order books.',
      analogyTitle: 'Analogy: Accepting the First Cash Offer on the Spot',
      analogyStory:
        'When you need immediate cash or spot a storm brewing, you hand over your goods to the first buyer holding cash rather than waiting for a higher offer.',
    },
  },
  'term-bandarmology': {
    scene: 'retail-flow',
    id: {
      deepDive:
        'Bandarmology adalah pendekatan analisis aliran dana (tape reading & broker flow) yang mengamati pola akumulasi dan distribusi pelaku bermodal besar melalui data Broker Summary serta perubahan struktur kepemilikan KSEI.',
      pioneer:
        'Dikembangkan dan dipopulerkan oleh komunitas edukator dan praktisi pasar modal ritel Indonesia sejak awal 2010-an (mengadaptasi prinsip Wyckoff Accumulation/Distribution untuk karakter BEI).',
      analogyTitle: 'Analogi: Mengikuti Jejak Kaki Gajah di Hutan',
      analogyStory:
        'Pemodal raksasa ibarat gajah—sekali berjalan, jejak kakinya pasti terlihat jelas di tanah (volume & broker summary). Analis bandarmology membaca arah jejak tersebut agar tidak berjalan melawan arus.',
    },
    en: {
      deepDive:
        'Bandarmology is an Indonesian order-flow methodology tracking accumulation and distribution by major capital players via Broker Summary data and KSEI ownership shifts.',
      pioneer:
        'Popularized by Indonesian retail market educators in the early 2010s, adapting Richard Wyckoff’s classic Accumulation/Distribution framework to IDX market structure.',
      analogyTitle: 'Analogy: Tracking Elephant Footprints in a Forest',
      analogyStory:
        'Massive capital players are like elephants—they cannot move without leaving visible footprints in volume and broker flows. Analysts read those tracks to avoid standing in their way.',
    },
  },
  'term-hsc': {
    scene: 'retail-flow',
    id: {
      deepDive:
        'High Shareholding Concentration (HSC) terjadi ketika sebagian besar saham perusahaan (misalnya >90%) hanya dikuasai oleh segelintir pemegang saham pengendali atau kelompok terafiliasi. Akibatnya, jumlah saham yang benar-benar beredar di publik sangat tipis sehingga harga dapat melonjak atau anjlok tajam hanya dengan nilai transaksi kecil—meningkatkan risiko volatilitas dan manipulasi harga.',
      pioneer:
        'Istilah dan mekanisme peringatan publik HSC dipopulerkan oleh regulator pasar modal Asia seperti Securities and Futures Commission (SFC) Hong Kong dan diadopsi dalam pengawasan free float serta konsentrasi kepemilikan di berbagai bursa termasuk BEI.',
      analogyTitle: 'Analogi: 95 dari 100 Tiket Konser Dikuasai Satu Kelompok',
      analogyStory:
        'Bayangkan dari 100 tiket konser, 95 tiketnya disimpan oleh 3 orang saja dan hanya 5 tiket yang beredar di luar. Karena barang di pasar super langka, satu orang saja yang membeli atau menjual tiket bisa membuat harganya langsung melonjak gila-gilaan atau jatuh drastis.',
    },
    en: {
      deepDive:
        'High Shareholding Concentration (HSC) occurs when the overwhelming majority of a company’s shares (often >90%) are held by a tiny cluster of controlling or affiliated shareholders. With an extremely thin effective public float, modest trading volume can trigger extreme price swings—heightening volatility and market manipulation risk.',
      pioneer:
        'Formalized as a public investor-warning framework by Asian capital market regulators such as Hong Kong’s Securities and Futures Commission (SFC) and echoed in free-float and ownership concentration oversight across regional exchanges including IDX.',
      analogyTitle: 'Analogy: 95 of 100 Concert Tickets Held by Three People',
      analogyStory:
        'Imagine 95 out of 100 concert tickets are locked away by three insiders, leaving just 5 tickets circulating publicly. Because supply is razor-thin, a single buyer or seller can send the ticket price skyrocketing or crashing overnight.',
    },
  },
  'term-fca': {
    scene: 'market-pulse',
    id: {
      deepDive:
        'Full Call Auction (FCA) adalah mekanisme pencocokan order secara berkala (periodic call auction) pada Papan Pemantauan Khusus BEI. Tujuannya meningkatkan transparansi pembentukan harga wajar pada saham berlikuiditas rendah atau berkondisi khusus.',
      pioneer:
        'Diterapkan secara resmi oleh Bursa Efek Indonesia (BEI) bersama OJK dalam implementasi Papan Pemantauan Khusus Tahap II mulai Maret 2024.',
      analogyTitle: 'Analogi: Balai Lelang Tertutup per Sesi',
      analogyStory:
        'Berbeda dari pasar biasa yang transaksinya terjadi tiap detik, FCA seperti balai lelang: semua penawaran dikumpulkan dulu dalam amplop, lalu pada jam tertentu palu diketuk untuk menetapkan satu harga transaksi.',
    },
    en: {
      deepDive:
        'Full Call Auction (FCA) is a periodic batch-matching mechanism on IDX’s Special Monitoring Board designed to improve fair price discovery for low-liquidity or specially monitored issuers.',
      pioneer:
        'Officially introduced by the Indonesia Stock Exchange (IDX) and OJK under Phase II of the Special Monitoring Board in March 2024.',
      analogyTitle: 'Analogy: Scheduled Sealed-Bid Auction Sessions',
      analogyStory:
        'Instead of continuous second-by-second trading, FCA collects all buy and sell orders first, then bangs the auction gavel at fixed session times to match them at one clearing price.',
    },
  },
};

function getCategoryFallback(term: GlossaryTerm, locale: Locale): GlossaryTermDetail {
  const cat: Exclude<GlossaryCategory, 'Semua'> = term.category;

  if (locale === 'en') {
    switch (cat) {
      case 'Dasar & Pasar':
        return {
          visualScene: 'market-pulse',
          professionalDeepDive: `${term.term} is a foundational capital-market concept on the Indonesia Stock Exchange (IDX). Understanding how it works helps retail investors evaluate market structure, regulatory safeguards, and liquidity before deploying capital.`,
          pioneerOrOrigin:
            'Standardized through global exchange practices and formally regulated in Indonesia by the Indonesia Stock Exchange (IDX / BEI), OJK, and KSEI.',
          analogyTitle: 'Everyday Analogy: Learning Road Signs Before Driving',
          analogyStory: `Just as every driver must understand traffic signs before entering a highway, mastering "${term.term}" keeps you oriented and protected while navigating live market sessions.`,
        };
      case 'Order & Transaksi':
        return {
          visualScene: 'order-matching',
          professionalDeepDive: `${term.term} governs how buy and sell instructions interact with the exchange matching engine (JATS on IDX). Mastering execution mechanics prevents slippage, unintended fills, and avoidable settlement risks.`,
          pioneerOrOrigin:
            'Evolved from modern electronic order-matching systems adopted by major global stock exchanges and implemented on IDX via the Jakarta Automated Trading System (JATS).',
          analogyTitle: 'Everyday Analogy: Placing a Precise Order at a Busy Counter',
          analogyStory: `Using "${term.term}" correctly is like giving exact instructions to a cashier—specifying your exact price limit, quantity, and validity so your order executes exactly as intended.`,
        };
      case 'Istilah Retail & Bursa':
        return {
          visualScene: 'retail-flow',
          professionalDeepDive: `${term.term} is widely used across Indonesian retail investing and trading communities to describe real-world market behavior, capital flows, or behavioral traps encountered during live sessions.`,
          pioneerOrOrigin:
            'Coined and popularized organically by Indonesian retail trading communities, market forums, and financial educators alongside the rise of mobile stock trading.',
          analogyTitle: 'Everyday Analogy: Reading Crowd Psychology at a Marketplace',
          analogyStory: `Recognizing "${term.term}" is like noticing whether shoppers at a market are calmly buying quality goods or rushing into a sudden hype—helping you stay rational under pressure.`,
        };
      case 'Fundamental':
        return {
          visualScene: 'fundamental-scale',
          professionalDeepDive: `${term.term} is a core fundamental analysis metric used by institutional analysts and long-term investors to assess intrinsic business quality, financial resilience, and fair valuation relative to peers.`,
          pioneerOrOrigin:
            'Grounded in modern financial statement analysis pioneered by Benjamin Graham & David Dodd (1934) and refined by global accounting standards (IFRS / PSAK).',
          analogyTitle: 'Everyday Analogy: Medical Checkup for a Business',
          analogyStory: `Checking "${term.term}" is like reading a key lab result on a health checkup—it reveals whether the company is genuinely strong underneath its headline share price.`,
        };
      case 'Teknikal':
        return {
          visualScene: 'technical-wave',
          professionalDeepDive: `${term.term} is a technical analysis tool for reading price action, trend momentum, and supply-demand imbalances on stock charts to time entries, exits, and risk limits with greater discipline.`,
          pioneerOrOrigin:
            'Developed from classical market technical analysis traditions spanning Charles Dow’s Dow Theory, Japanese price-action studies, and quantitative charting systems.',
          analogyTitle: 'Everyday Analogy: Reading Weather Radar Before Sailing',
          analogyStory: `Watching "${term.term}" is like checking wind direction and wave height before sailing—it does not guarantee the future, but it keeps you aligned with the strongest currents.`,
        };
      case 'Aksi Korporasi':
        return {
          visualScene: 'corporate-vault',
          professionalDeepDive: `${term.term} is an official corporate action decided by an issuer’s management and shareholders that directly impacts share structure, cash payouts, or ownership percentage.`,
          pioneerOrOrigin:
            'Governed by modern corporate governance law and supervised in Indonesia under OJK and IDX corporate action regulations.',
          analogyTitle: 'Everyday Analogy: Official Shareholder Decisions in a Company',
          analogyStory: `Like formal resolutions agreed upon by business co-owners to share profits, raise fresh capital, or restructure ownership certificates transparently.`,
        };
    }
  }

  switch (cat) {
    case 'Dasar & Pasar':
      return {
        visualScene: 'market-pulse',
        professionalDeepDive: `${term.term} merupakan konsep fondasi penting di pasar modal Indonesia (BEI). Memahami mekanisme dan konteksnya membantu investor ritel menilai struktur pasar, aturan perlindungan investor, serta likuiditas sebelum menempatkan dana.`,
        pioneerOrOrigin:
          'Berasal dari standar praktik bursa efek global yang diadopsi dan diatur secara resmi di Indonesia oleh Bursa Efek Indonesia (BEI), OJK, dan KSEI.',
        analogyTitle: 'Analogi: Mengenal Rambu Lalu Lintas Sebelum Mengemudi',
        analogyStory: `Sebagaimana pengemudi wajib memahami rambu sebelum masuk jalan tol, memahami "${term.term}" membuat Anda lebih tenang, terarah, dan terlindungi saat bertransaksi di bursa.`,
      };
    case 'Order & Transaksi':
      return {
        visualScene: 'order-matching',
        professionalDeepDive: `${term.term} mengatur bagaimana instruksi beli dan jual diproses oleh mesin pencocokan order bursa (JATS di BEI). Penguasaan istilah eksekusi ini mencegah kesalahan harga (slippage), order nyangkut, maupun risiko penyelesaian dana.`,
        pioneerOrOrigin:
          'Berkembang dari sistem pencocokan order elektronik bursa efek modern global dan diterapkan di BEI melalui sistem Jakarta Automated Trading System (JATS).',
        analogyTitle: 'Analogi: Memberi Instruksi Jelas ke Kasir',
        analogyStory: `Menggunakan "${term.term}" dengan tepat ibarat memberi pesanan presisi di loket—menentukan harga batas, jumlah, dan masa berlaku agar transaksi dieksekusi persis sesuai rencana Anda.`,
      };
    case 'Istilah Retail & Bursa':
      return {
        visualScene: 'retail-flow',
        professionalDeepDive: `${term.term} merupakan istilah populer di ekosistem pasar modal Indonesia yang menggambarkan dinamika perilaku pelaku pasar, pergerakan aliran dana, maupun jebakan psikologis yang sering ditemui saat jam bursa.`,
        pioneerOrOrigin:
          'Tumbuh dan dipopulerkan secara organik oleh komunitas investor serta trader ritel Indonesia di forum bursa dan edukasi pasar modal sejak era aplikasi trading online.',
        analogyTitle: 'Analogi: Membaca Suasana Keramaian di Pasar',
        analogyStory: `Memahami "${term.term}" ibarat jeli membaca apakah keramaian di sebuah toko terjadi karena kualitas barangnya memang bagus atau sekadar euforia sesaat—sehingga keputusan Anda tetap rasional.`,
      };
    case 'Fundamental':
      return {
        visualScene: 'fundamental-scale',
        professionalDeepDive: `${term.term} adalah indikator analisis fundamental yang digunakan analis institusi maupun investor jangka panjang untuk menilai kesehatan bisnis, efisiensi modal, serta kewajaran valuasi emiten dibandingkan pesaing sesektor.`,
        pioneerOrOrigin:
          'Berakar dari kerangka analisis laporan keuangan modern yang dipelopori Benjamin Graham & David Dodd (1934) serta standar akuntansi internasional (IFRS / PSAK).',
        analogyTitle: 'Analogi: Hasil Lab Medical Check-Up Perusahaan',
        analogyStory: `Memeriksa "${term.term}" ibarat membaca salah satu angka penting pada hasil medical check-up—membantu memastikan bisnisnya benar-benar sehat di balik naik-turunnya harga saham.`,
      };
    case 'Teknikal':
      return {
        visualScene: 'technical-wave',
        professionalDeepDive: `${term.term} merupakan perangkat analisis teknikal untuk membaca pergerakan harga, momentum tren, dan keseimbangan permintaan-penawaran pada grafik guna menyusun titik masuk, target keluar, dan batas risiko secara disiplin.`,
        pioneerOrOrigin:
          'Berkembang dari tradisi analisis teknikal klasik mulai dari Teori Dow (Charles Dow), studi pergerakan harga Jepang, hingga sistem charting kuantitatif modern.',
        analogyTitle: 'Analogi: Membaca Radar Cuaca Sebelum Berlayar',
        analogyStory: `Mengamati "${term.term}" ibarat mengecek arah angin dan tinggi ombak sebelum melaut—tidak meramal masa depan secara pasti, tetapi membantu Anda berlayar searah arus terkuat.`,
      };
    case 'Aksi Korporasi':
      return {
        visualScene: 'corporate-vault',
        professionalDeepDive: `${term.term} adalah keputusan strategis resmi dari manajemen dan pemegang saham emiten yang berdampak langsung pada struktur kepemilikan, jumlah lembar saham beredar, atau arus kas dividen investor.`,
        pioneerOrOrigin:
          'Bagian dari prinsip tata kelola perusahaan terbuka (Good Corporate Governance) modern yang diatur secara ketat oleh regulasi OJK dan Bursa Efek Indonesia.',
        analogyTitle: 'Analogi: Keputusan Resmi Para Pemilik Usaha',
        analogyStory: `Seperti kesepakatan resmi dalam rapat para pemilik bisnis untuk membagi keuntungan, menambah modal ekspansi, atau menata ulang porsi lembar kepemilikan secara transparan.`,
      };
  }
}

export function getGlossaryTermDetail(term: GlossaryTerm, locale: Locale): GlossaryTermDetail {
  const curated = CURATED_GLOSSARY_META[term.id];
  if (curated) {
    const localized = locale === 'en' ? curated.en : curated.id;
    return {
      professionalDeepDive: localized.deepDive,
      pioneerOrOrigin: localized.pioneer,
      analogyTitle: localized.analogyTitle,
      analogyStory: localized.analogyStory,
      visualScene: curated.scene,
    };
  }
  return getCategoryFallback(term, locale);
}
