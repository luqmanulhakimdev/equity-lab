import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { Flame, ShieldAlert, TrendingDown, TrendingUp } from 'lucide-react';
import { useLocale, type Locale } from '../i18n/LocaleContext';
import { getUiStrings } from '../i18n/uiStrings';
import { useScrollPopReveal } from '../hooks/useMotion';

type ScreenerPreset =
  | 'volume_leaders'
  | 'most_capitalized'
  | 'top_gainers'
  | 'top_losers'
  | 'high_dividend';

const SCREENER_PRESETS: ScreenerPreset[] = [
  'volume_leaders',
  'most_capitalized',
  'top_gainers',
  'top_losers',
  'high_dividend',
];

function TradingViewHotlists({ locale }: { locale: Locale }) {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let cancelled = false;
    const timer = window.setTimeout(() => {
      if (cancelled || !container.isConnected) return;

      const host = document.createElement('div');
      host.className = 'tradingview-widget-container__widget';
      host.style.width = '100%';
      host.style.height = '100%';
      container.appendChild(host);

      const script = document.createElement('script');
      script.type = 'text/javascript';
      script.async = true;
      script.src = 'https://s3.tradingview.com/external-embedding/embed-widget-hotlists.js';
      script.textContent = JSON.stringify({
        colorTheme: 'light',
        dateRange: '1D',
        exchange: 'IDX',
        showChart: true,
        locale: locale === 'en' ? 'en' : 'id',
        width: '100%',
        height: 560,
        largeChartUrl: '',
        isTransparent: false,
        showSymbolLogo: true,
        showFloatingTooltip: false,
        plotLineColorGrowing: 'rgba(16, 185, 129, 1)',
        plotLineColorFalling: 'rgba(239, 68, 68, 1)',
        gridLineColor: 'rgba(226, 232, 240, 0.7)',
        scaleFontColor: 'rgba(100, 116, 139, 1)',
        belowLineFillColorGrowing: 'rgba(16, 185, 129, 0.14)',
        belowLineFillColorFalling: 'rgba(239, 68, 68, 0.14)',
        belowLineFillColorGrowingBottom: 'rgba(16, 185, 129, 0)',
        belowLineFillColorFallingBottom: 'rgba(239, 68, 68, 0)',
        symbolActiveColor: 'rgba(79, 70, 229, 0.12)',
      });
      container.appendChild(script);
    }, 0);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      container.replaceChildren();
    };
  }, [locale]);

  return (
    <div
      id="tradingview-idx-hotlists"
      ref={containerRef}
      className="tradingview-widget-container market-widget-viewport"
    />
  );
}

function TradingViewScreener({
  locale,
  preset,
}: {
  locale: Locale;
  preset: ScreenerPreset;
}) {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let cancelled = false;
    const timer = window.setTimeout(() => {
      if (cancelled || !container.isConnected) return;

      const host = document.createElement('div');
      host.className = 'tradingview-widget-container__widget';
      host.style.width = '100%';
      host.style.height = '100%';
      container.appendChild(host);

      const script = document.createElement('script');
      script.type = 'text/javascript';
      script.async = true;
      script.src = 'https://s3.tradingview.com/external-embedding/embed-widget-screener.js';
      script.textContent = JSON.stringify({
        width: '100%',
        height: 560,
        defaultColumn: 'overview',
        defaultScreen: preset,
        market: 'indonesia',
        showToolbar: true,
        colorTheme: 'light',
        locale: locale === 'en' ? 'en' : 'id',
        isTransparent: false,
      });
      container.appendChild(script);
    }, 0);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      container.replaceChildren();
    };
  }, [locale, preset]);

  return (
    <div
      id="tradingview-idx-screener"
      ref={containerRef}
      className="tradingview-widget-container market-widget-viewport"
    />
  );
}

export function MarketMoversView() {
  const { locale } = useLocale();
  const ui = getUiStrings(locale).market;
  const [screenerPreset, setScreenerPreset] = useState<ScreenerPreset>('volume_leaders');

  useScrollPopReveal(`market-${screenerPreset}-${locale}`);

  return (
    <div id="view-market-movers" className="view-stack">
      <section id="market-movers-header" className="section-header" data-reveal="pop" style={{ marginBottom: 0 }}>
        <div>
          <div className="section-eyebrow">
            <Flame size={14} aria-hidden="true" />
            <span>{ui.eyebrow}</span>
          </div>
          <h1 id="market-movers-heading" className="section-title">
            {ui.title}
          </h1>
          <p className="section-desc">{ui.desc}</p>
        </div>
        <span className="pill pill--bullish mono">{ui.sourceBadge}</span>
      </section>

      {/* Main Live Grid: Hotlists (Left) + Full Screener (Right) */}
      <section id="market-live-widgets-grid" className="market-widgets-grid" aria-label={ui.title}>
        <div id="market-hotlists-card" className="ihsg-widget-card" data-reveal="pop">
          <div className="ihsg-widget-card__header">
            <div>
              <h2 style={{ fontSize: '17px' }}>{ui.hotlistTitle}</h2>
              <p style={{ fontSize: '13px', color: 'var(--color-muted)', marginTop: '2px' }}>
                {ui.hotlistSubtitle}
              </p>
            </div>
            <span className="pill pill--primary mono">IDX</span>
          </div>
          <TradingViewHotlists key={`hotlists-${locale}`} locale={locale} />
        </div>

        <div id="market-screener-card" className="ihsg-widget-card" data-reveal="pop">
          <div className="ihsg-widget-card__header">
            <div>
              <h2 style={{ fontSize: '17px' }}>{ui.screenerTitle}</h2>
              <p style={{ fontSize: '13px', color: 'var(--color-muted)', marginTop: '2px' }}>
                {ui.screenerSubtitle}
              </p>
            </div>

            <div
              id="market-screener-preset-bar"
              className="tablist"
              role="group"
              aria-label="IDX screener filter presets"
            >
              {SCREENER_PRESETS.map((preset) => (
                <button
                  id={`btn-screener-${preset}`}
                  key={preset}
                  type="button"
                  className="tab-btn"
                  aria-pressed={screenerPreset === preset}
                  onClick={() => setScreenerPreset(preset)}
                >
                  {ui.screens[preset]}
                </button>
              ))}
            </div>
          </div>

          <TradingViewScreener
            key={`screener-${screenerPreset}-${locale}`}
            locale={locale}
            preset={screenerPreset}
          />
        </div>
      </section>

      {/* Beginner Reading Guide */}
      <section id="market-movers-guide" aria-labelledby="market-guide-heading">
        <div className="section-header" data-reveal="pop">
          <div>
            <div className="section-eyebrow">
              <ShieldAlert size={14} aria-hidden="true" />
              <span>{ui.guideEyebrow}</span>
            </div>
            <h2 id="market-guide-heading" className="section-title">
              {ui.guideTitle}
            </h2>
          </div>
        </div>

        <div className="grid-3">
          {ui.guides.map((item, idx) => (
            <article
              id={item.id}
              key={item.id}
              className="card card--interactive"
              data-reveal="pop"
              style={{ '--reveal-delay': `${idx * 80}ms` } as CSSProperties}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
                <span
                  className={
                    idx === 0
                      ? 'pill pill--amber'
                      : idx === 1
                        ? 'pill pill--bearish'
                        : 'pill pill--bullish'
                  }
                >
                  {idx === 0 && <TrendingUp size={12} aria-hidden="true" />}
                  {idx === 1 && <TrendingDown size={12} aria-hidden="true" />}
                  {idx === 2 && <Flame size={12} aria-hidden="true" />}
                  {item.badge}
                </span>
              </div>
              <h3 style={{ fontSize: '17px' }}>{item.title}</h3>
              <p style={{ marginTop: '8px', fontSize: '14px', color: 'var(--color-ink-secondary)' }}>
                {item.desc}
              </p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
