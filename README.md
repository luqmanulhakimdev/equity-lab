# Equity Lab — Indonesian Stock Market & Investing Academy

**Equity Lab** is a modern, interactive online learning platform designed to help retail investors—from complete beginners to intermediate practitioners—master Indonesian equities, fundamental and technical analysis, investing methodologies, and Indonesia Stock Exchange (IDX / BEI) market terminology.

Live Demo: **https://luqmanulhakimdev.github.io/equity-lab/**

---

## Key Features

### 1. Landing Page Dashboard (`/`)
- **Equity Fundamentals Overview**: Clear breakdown of business ownership, capital gains, and cash dividends.
- **Live IHSG (`IDX:COMPOSITE`) Chart**: Interactive TradingView widget supporting both **Overview (Area)** and **Candlestick** views with compatible timeframe presets (`1D`, `1M`, `3M`, `1Y`, `5Y`, `ALL`).
- **Interactive Compounding Simulator**: Real-time comparison between regular bank savings (~2%/year) and long-term stock investing with adjustable monthly contributions, time horizon, and expected annual return.
- **4-Step Beginner Onboarding Roadmap**: Actionable progression from setting aside idle funds and opening an OJK-licensed RDN account to research-backed execution.
- **Parallax Scroll & Pop-Out Motion**: GPU-composited parallax layers and `IntersectionObserver`-driven pop-out scroll reveals (automatically respecting `prefers-reduced-motion`).

### 2. Live IDX Market Movers (`/market`)
- **IDX Market Movers Hotlist**: Live TradingView Hotlists widget (`exchange: "IDX"`) tracking daily **Top Gainers**, **Top Losers**, and **Most Active** stocks with mini charts.
- **Indonesia Stock Screener**: Live TradingView Screener (`market: "indonesia"`) with quick filter presets (**Top Volume / Active**, **Top Market Cap**, **Top Gainers**, **Top Losers**, **High Dividend**).
- **Beginner Interpretation Guide**: Concise guidance on evaluating liquidity and avoiding FOMO traps when reading daily movers.

### 3. Structured Curriculum (`/curriculum` & `/curriculum/:trackId`)
- **Course Catalog → Interactive Step-by-Step Detail**: Five structured courses (*Stock Foundations & IDX Mechanics*, *Fundamental Analysis & Financial Statements*, *Technical Analysis & Trend Structure*, *Risk Management & Market Psychology*, and *Hands-On RDN Signup & Buying Stocks with Stockbit / Ajaib*).
- **Everyday Language, Stories & Analogies**: Every lesson includes plain-language explanations, relatable real-world analogies, and custom animated SVG illustrations.
- **Persistent Progress Tracking**: Curriculum progress is displayed exclusively on the Curriculum page and persisted locally via `localStorage`.

### 4. Investing Strategies & Execution Methods (`/methods` & `/methods/:slug`)
Organized into two distinct pillars, each opening a dedicated detail page complete with **Pros**, **Cons**, **Practical Tips**, and **IDX Case Examples**:
- **Four Core Strategies (Investing Philosophy)**:
  1. `Value Investing` (`/methods/value-investing`)
  2. `Growth Investing` (`/methods/growth-investing`)
  3. `Dividend (Income) Investing` (`/methods/dividend-investing`)
  4. `Index / Passive Investing` (`/methods/index-investing`)
- **Four Execution Methods (How & When to Buy)**:
  1. `Dollar-Cost Averaging (DCA)` (`/methods/dollar-cost-averaging`)
  2. `Lump Sum` (`/methods/lump-sum`)
  3. `Buy on Weakness (BoW)` (`/methods/buy-on-weakness`)
  4. `Buy on Breakout (BoB)` (`/methods/buy-on-breakout`)

### 5. Equity Analysis Lab (`/analysis-lab`)
- **Fundamental**: Key valuation ratio reference (`PER`, `PBV`, `ROE`, `DER`, `Dividend Yield`) paired with an interactive **Quick Valuation Calculator** (`PER` & `PBV`).
- **Technical**: Interactive sample price chart (`MA 20`, `Support & Resistance`, `Volume` toggles), **10 Classic Chart Patterns** with clean vector diagrams and signal filters (`Bullish`, `Bearish`, `Neutral`), plus **10 Essential Technical Terms** (`Support`, `Resistance`, `Pullback`, `Overbought`, `Oversold`, `Candlestick`, `Volume`, `Gap`, `Breakout`, `Trendline`).
- **IDX Mechanics**: Lot sizing, trading sessions, `T+2` settlement, `Cum/Ex Date` rules, and `ARA/ARB` limits.

### 6. Capital Market Glossary (`/glossary`)
- **85 Comprehensive Terms** with real-time search, 6 category filters (*Basics & Market*, *Orders & Execution*, *Retail & Slang*, *Fundamental*, *Technical*, *Corporate Actions*), and risk/strategy badges.
- Covers both official exchange terminology and everyday Indonesian retail lingo (`IHSG`, `Bull/Bear Market`, `IPO`, `HAKA`, `HAKI`, `Saham Konglo`, `Saham Gorengan`, `HSC`, `Warrant`, `Porto`, `P&L`, `Match`, `Pending`, `Active Order`, `GTC`, `GFD`, `Amend`, `Stop Loss`, `Take Profit`, `Leverage`, `Day Trade`, `Trading Limit`, `Bid`, `Ask`, `Freq`, `DCA`, `Compounding Interest`, and more).

### 7. Full Bilingual Support (`ID | EN`) & Persistent URL Routing
- Instant **Indonesian / English** switcher (`ID | EN`) in the header translating 100% of UI strings, course lessons, analogies, methods, chart patterns, glossary entries, and TradingView widget locales.
- Client-side **History API slug routing** preserves the active view on browser reload and supports native Back/Forward navigation.

---

## Tech Stack

- **Framework**: React 19 + TypeScript 5.8
- **Build Tool**: Vite 6
- **Styling**: Tailwind CSS v4 + Custom CSS Design Tokens (`Plus Jakarta Sans` & `JetBrains Mono`)
- **Icons**: Lucide React
- **Live Market Widgets**: TradingView Embeds (`IDX:COMPOSITE`, `IDX` Hotlists & Indonesia Screener)
- **CI/CD**: GitHub Actions → GitHub Pages

---

## Project Structure

```text
equity-lab/
├── .github/
│   └── workflows/
│       └── deploy-pages.yml      # GitHub Actions workflow for GitHub Pages
├── public/
│   └── assets/
│       └── equity-lab-icon.svg   # Transparent SVG favicon
├── src/
│   ├── components/
│   │   ├── ChartPatternSvg.tsx           # Vector diagrams for 10 classic chart patterns
│   │   ├── CurriculumView.tsx            # Course catalog & interactive step-by-step view
│   │   ├── DashboardView.tsx             # Landing page dashboard & compounding simulator
│   │   ├── EquityLabLogo.tsx             # Theme-aligned brand logo component
│   │   ├── GlossaryView.tsx              # 85-term searchable market glossary
│   │   ├── IhsgChartWidget.tsx           # Live TradingView IHSG chart widget
│   │   ├── LessonVisualIllustration.tsx  # 12 animated contextual SVG illustrations
│   │   ├── MarketMoversView.tsx          # Live IDX Hotlists & Stock Screener page
│   │   ├── MethodsView.tsx               # 2-group strategy catalog & detail pages
│   │   ├── StudyWorkbench.tsx            # Analysis Lab (Fundamental / Technical / IDX)
│   │   └── TechnicalChart.tsx            # Interactive chart, patterns & technical terms
│   ├── data/
│   │   ├── learningData.ts       # Indonesian dataset
│   │   ├── learningDataEn.ts     # English dataset
│   │   ├── localizedData.ts      # Locale-aware data selector
│   │   └── technicalData.ts      # 10 Chart Patterns & 10 Technical Terms (ID & EN)
│   ├── hooks/
│   │   ├── useMotion.ts          # Parallax scroll & IntersectionObserver pop-out reveal
│   │   └── useRoute.ts           # URL slug router (GitHub Pages base-path aware)
│   ├── i18n/
│   │   ├── LocaleContext.tsx     # Language context & localStorage persistence
│   │   └── uiStrings.ts          # Complete ID & EN UI string dictionary
│   ├── styles/
│   │   ├── tokens.css            # Color, typography & spacing tokens
│   │   ├── base.css              # Base reset & typography rules
│   │   └── page.css              # Layout, components, parallax & animations
│   ├── App.tsx
│   ├── main.tsx
│   └── vite-env.d.ts
├── index.html
├── package.json
└── vite.config.ts
```

---

## Local Development

```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npm run dev

# 3. Run type-check and production build
npm run build

# 4. Preview the production bundle locally
npm run preview
```

---

## Deployment (GitHub Pages)

Automated deployment is configured in [.github/workflows/deploy-pages.yml](.github/workflows/deploy-pages.yml).

1. In your GitHub repository, go to **Settings → Pages → Build and deployment → Source** and select **GitHub Actions**.
2. Every push to `main` builds the app using `npm run build -- --mode pages` (setting `base: '/equity-lab/'`), generates `dist/404.html` to support client-side slug reloads, and publishes automatically to GitHub Pages.

---

## Educational Disclaimer

All content, compounding simulations, valuation calculators, and illustrative case studies in **Equity Lab** are provided strictly for Indonesian capital market education and do **not** constitute financial advice or a recommendation to buy or sell securities.
