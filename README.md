# Equity Lab — Akademi Saham & Pasar Modal Indonesia

**Equity Lab** adalah platform edukasi pasar modal Indonesia modern bergaya *online course* yang dirancang untuk membantu investor ritel pemula hingga menengah memahami saham, analisis fundamental, analisis teknikal, strategi investasi, dan istilah Bursa Efek Indonesia (BEI) secara terstruktur.

---

## Fitur Utama

### 1. Dashboard Landing Page (`/`)
- **Pengenalan Dasar Saham**: Penjelasan konsep kepemilikan bisnis, *Capital Gain*, dan dividen tunai.
- **Pantauan Live IHSG (`IDX:COMPOSITE`)**: Widget interaktif TradingView dengan mode **Ringkas (Area)** & **Candlestick** serta filter rentang waktu resmi (`1D`, `1M`, `3M`, `1Y`, `5Y`, `ALL`).
- **Simulasi Efek Compounding Interaktif**: Bandingkan hasil menabung rutin (~2%/tahun) melawan investasi saham jangka panjang dengan slider nominal bulanan, durasi tahun, dan asumsi imbal hasil.
- **Roadmap 4 Langkah Pemula**: Panduan berurutan mulai dari menyiapkan dana dingin, membuka RDN di sekuritas OJK, mempelajari analisis, hingga eksekusi disiplin.
- **Parallax Scroll & Pop-Out Animations**: Efek scroll parallax ringan pada latar hero/CTA dan animasi *pop-out* saat elemen masuk layar.

### 2. Pasar Live IDX (`/market`)
- **Ringkasan Penggerak Pasar IDX**: Widget TradingView Hotlists (`exchange: "IDX"`) untuk melihat *Top Gainer*, *Top Loser*, dan saham paling aktif harian.
- **Screener Saham Indonesia**: Widget TradingView Screener (`market: "indonesia"`) dilengkapi tombol filter cepat (**Top Volume / Aktif**, **Top Market Cap**, **Top Gainer**, **Top Loser**, **Dividen Tinggi**).
- **Panduan Membaca Penggerak Pasar**: Edukasi singkat agar pemula memahami konteks likuiditas dan tidak terjebak FOMO.

### 3. Kurikulum Terstruktur (`/curriculum` & `/curriculum/:trackId`)
- **Tampilan Katalog Kelas → Detail Step-by-Step**: Menampilkan 4 kelas utama (*Fondasi Saham & Mekanisme BEI*, *Analisis Fundamental & Laporan Keuangan*, *Analisis Teknikal & Struktur Tren*, *Manajemen Risiko & Psikologi Pasar*).
- **Bahasa Orang Awam, Cerita & Analogi**: Setiap step dilengkapi penjelasan sederhana, cerita/analogi sehari-hari, serta ilustrasi SVG animasi kontekstual.
- **Pelacak Progres Lokal**: Progres penyelesaian step tampil khusus di halaman Kurikulum dan tersimpan otomatis di `localStorage`.

### 4. Strategi & Metode Investasi (`/methods` & `/methods/:slug`)
Dibagi ke dalam 2 kategori besar dengan halaman detail tersendiri (lengkap dengan **Kelebihan**, **Kekurangan**, **Tips Praktis**, dan **Contoh Kasus BEI**):
- **Empat Strategi Utama (Filosofi Investasi)**:
  1. `Value Investing` (`/methods/value-investing`)
  2. `Growth Investing` (`/methods/growth-investing`)
  3. `Dividend (Income) Investing` (`/methods/dividend-investing`)
  4. `Index / Passive Investing` (`/methods/index-investing`)
- **Empat Metode Eksekusi (Cara & Waktu Beli)**:
  1. `Dollar-Cost Averaging (DCA)` (`/methods/dollar-cost-averaging`)
  2. `Lump Sum` (`/methods/lump-sum`)
  3. `Buy on Weakness (BoW)` (`/methods/buy-on-weakness`)
  4. `Buy on Breakout (BoB)` (`/methods/buy-on-breakout`)

### 5. Lab Analisis Emiten (`/analysis-lab`)
- **Fundamental**: Tabel rasio utama (`PER`, `PBV`, `ROE`, `DER`, `Dividend Yield`) + **Kalkulator Valuasi Cepat** (`PER` & `PBV`).
- **Teknikal**: Grafik interaktif (toggle `MA 20`, `Support & Resistance`, `Volume`), **10 Chart Pattern Klasik** lengkap dengan diagram vektor & filter sinyal (`Bullish`, `Bearish`, `Netral`), serta **10 Istilah Kunci Teknikal** (`Support`, `Resistance`, `Pullback`, `Overbought`, `Oversold`, `Candlestick`, `Volume`, `Gap`, `Breakout`, `Trendline`).
- **Mekanisme BEI**: Aturan lot, sesi perdagangan, penyelesaian `T+2`, `Cum/Ex Date`, serta `ARA/ARB`.

### 6. Kamus Istilah Bursa (`/glossary`)
- Berisi **68 istilah pasar modal** lengkap dengan pencarian real-time, filter 6 kategori (*Dasar & Pasar*, *Order & Transaksi*, *Istilah Retail & Bursa*, *Fundamental*, *Teknikal*, *Aksi Korporasi*), dan tag risiko.
- Mencakup istilah resmi maupun bahasa harian ritel seperti `IHSG`, `Bull/Bear Market`, `IPO`, `HAKA`, `HAKI`, `Saham Konglo`, `Saham Gorengan`, `HSC`, `Warrant`, `Porto`, `P&L`, `Match`, `Pending`, `Active Order`, `GTC`, `GFD`, `Amend`, `Stop Loss`, `Take Profit`, `Leverage`, `Day Trade`, `Trading Limit`, `Bid`, `Ask`, `Freq`, `DCA`, dan `Compounding Interest`.

### 7. Bilingual Penuh (`ID | EN`) & URL Slug Persisten
- Switcher bahasa **`ID | EN`** di header menerjemahkan 100% teks antarmuka, materi kelas, analogi, metode, chart pattern, kamus istilah, hingga locale widget TradingView.
- Routing berbasis URL slug (`History API`) menjaga halaman aktif tetap sama saat browser di-reload dan mendukung tombol Back/Forward.

---

## Tech Stack

- **Framework**: React 19 + TypeScript 5.8
- **Build Tool**: Vite 6
- **Styling**: Tailwind CSS v4 + Custom CSS Design Tokens (`Plus Jakarta Sans` & `JetBrains Mono`)
- **Icons**: Lucide React
- **Live Market Data**: TradingView Embed Widgets (`IDX:COMPOSITE`, `IDX` Hotlists & Indonesia Screener)
- **CI/CD**: GitHub Actions → GitHub Pages

---

## Struktur Proyek

```text
equity-lab/
├── .github/
│   └── workflows/
│       └── deploy-pages.yml      # GitHub Actions auto-deploy ke GitHub Pages
├── public/
│   └── assets/
│       └── equity-lab-icon.svg   # Favicon SVG transparan
├── src/
│   ├── components/
│   │   ├── ChartPatternSvg.tsx           # Diagram SVG 10 pola grafik klasik
│   │   ├── CurriculumView.tsx            # Katalog kelas & detail step-by-step
│   │   ├── DashboardView.tsx             # Landing page dashboard & compounding sim
│   │   ├── EquityLabLogo.tsx             # Komponen logo selaras tema
│   │   ├── GlossaryView.tsx              # Direktori 68 istilah pasar modal
│   │   ├── IhsgChartWidget.tsx           # Widget chart live IHSG TradingView
│   │   ├── LessonVisualIllustration.tsx  # 12 ilustrasi SVG animasi kontekstual
│   │   ├── MarketMoversView.tsx          # Halaman Pasar live (Hotlists & Screener)
│   │   ├── MethodsView.tsx               # 2 grup strategi & halaman detail metode
│   │   ├── StudyWorkbench.tsx            # Lab Analisis (Fundamental/Teknikal/BEI)
│   │   └── TechnicalChart.tsx            # Grafik teknikal, chart pattern & istilah
│   ├── data/
│   │   ├── learningData.ts       # Dataset Bahasa Indonesia
│   │   ├── learningDataEn.ts     # Dataset Bahasa Inggris
│   │   ├── localizedData.ts      # Selector data bilingual
│   │   └── technicalData.ts      # Data 10 Chart Pattern & 10 Istilah Teknikal
│   ├── hooks/
│   │   ├── useMotion.ts          # Parallax scroll & IntersectionObserver pop-out
│   │   └── useRoute.ts           # URL slug router (supports GitHub Pages base path)
│   ├── i18n/
│   │   ├── LocaleContext.tsx     # Context & persistensi bahasa ID/EN
│   │   └── uiStrings.ts          # Kamus teks UI ID & EN
│   ├── styles/
│   │   ├── tokens.css            # Design tokens warna, tipografi & spasi
│   │   ├── base.css              # Reset & tipografi dasar
│   │   └── page.css              # Layout, komponen, parallax & animasi
│   ├── App.tsx
│   └── main.tsx
├── index.html
├── package.json
└── vite.config.ts
```

---

## Menjalankan Secara Lokal

```bash
# 1. Install dependencies
npm install

# 2. Jalankan development server
npm run dev

# 3. Build produksi (TypeScript check + Vite bundle)
npm run build

# 4. Preview hasil build produksi
npm run preview
```

---

## Deployment ke GitHub Pages

Repositori ini sudah dikonfigurasi dengan GitHub Actions workflow di [.github/workflows/deploy-pages.yml](.github/workflows/deploy-pages.yml).

1. Pastikan di pengaturan repositori GitHub: **Settings → Pages → Build and deployment → Source** dipilih **GitHub Actions**.
2. Setiap `git push` ke branch `main` akan otomatis membangun bundle dengan `base: '/equity-lab/'`, membuat `dist/404.html` untuk dukungan *client-side slug routing*, dan mempublikasikannya ke:
   - `https://luqmanulhakimdev.github.io/equity-lab/`

---

## Disclaimer Edukasi

Seluruh materi, simulasi compounding, kalkulator valuasi, dan contoh kasus di **Equity Lab** disusun semata-mata untuk tujuan edukasi pasar modal Indonesia dan **bukan** merupakan rekomendasi jual atau beli efek.
