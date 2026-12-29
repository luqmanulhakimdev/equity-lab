import { useEffect, useRef, useState } from 'react';
import { Activity, CandlestickChart, LineChart } from 'lucide-react';
import { useLocale, type Locale } from '../i18n/LocaleContext';
import { getUiStrings } from '../i18n/uiStrings';

type IhsgChartMode = 'overview' | 'advanced';
type IhsgTimeframe = '1D' | '1M' | '3M' | '1Y' | '5Y' | 'ALL';

// Official TradingView Symbol Overview & Advanced Chart compatible ranges
const TIMEFRAME_CONFIG: Record<
  IhsgTimeframe,
  {
    symbolRange: string;
    advancedRange: string;
  }
> = {
  '1D': { symbolRange: '1D', advancedRange: '1D' },
  '1M': { symbolRange: '1M', advancedRange: '1M' },
  '3M': { symbolRange: '3M', advancedRange: '3M' },
  '1Y': { symbolRange: '12M', advancedRange: '12M' },
  '5Y': { symbolRange: '60M', advancedRange: '60M' },
  ALL: { symbolRange: 'ALL', advancedRange: 'ALL' },
};

const OVERVIEW_DATE_RANGES = [
  '1d|1',
  '1m|30',
  '3m|60',
  '12m|1D',
  '60m|1W',
  'all|1M',
];

const TIMEFRAMES: IhsgTimeframe[] = ['1D', '1M', '3M', '1Y', '5Y', 'ALL'];

interface TradingViewEmbedProps {
  chartMode: IhsgChartMode;
  timeframe: IhsgTimeframe;
  locale: Locale;
}

function TradingViewEmbed({ chartMode, timeframe, locale }: TradingViewEmbedProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let cancelled = false;

    const mountTimer = window.setTimeout(() => {
      if (cancelled || !container.isConnected) return;

      const widgetHost = document.createElement('div');
      widgetHost.className = 'tradingview-widget-container__widget';
      widgetHost.style.height = '100%';
      widgetHost.style.width = '100%';
      container.appendChild(widgetHost);

      const script = document.createElement('script');
      script.type = 'text/javascript';
      script.async = true;

      const tvLocale = locale === 'en' ? 'en' : 'id';
      const tf = TIMEFRAME_CONFIG[timeframe];

      if (chartMode === 'overview') {
        script.src =
          'https://s3.tradingview.com/external-embedding/embed-widget-symbol-overview.js';
        script.textContent = JSON.stringify({
          symbols: [['IHSG (IDX Composite)', `IDX:COMPOSITE|${tf.symbolRange}`]],
          dateRanges: OVERVIEW_DATE_RANGES,
          chartOnly: false,
          width: '100%',
          height: 440,
          locale: tvLocale,
          colorTheme: 'light',
          autosize: false,
          showVolume: true,
          showMA: false,
          hideDateRanges: true,
          hideMarketStatus: false,
          hideSymbolLogo: false,
          scalePosition: 'right',
          scaleMode: 'Normal',
          fontFamily: 'Plus Jakarta Sans, -apple-system, BlinkMacSystemFont, sans-serif',
          fontSize: '12',
          noTimeScale: false,
          valuesTracking: '1',
          changeMode: 'price-and-percent',
          chartType: 'area',
          lineWidth: 2.5,
          lineType: 0,
          lineColor: '#4F46E5',
          topColor: 'rgba(79, 70, 229, 0.22)',
          bottomColor: 'rgba(79, 70, 229, 0.01)',
          backgroundColor: '#FFFFFF',
          gridLineColor: 'rgba(226, 232, 240, 0.7)',
          fontColor: '#334155',
        });
      } else {
        script.src =
          'https://s3.tradingview.com/external-embedding/embed-widget-advanced-chart.js';
        script.textContent = JSON.stringify({
          autosize: false,
          width: '100%',
          height: 540,
          symbol: 'IDX:COMPOSITE',
          range: tf.advancedRange,
          timezone: 'Asia/Jakarta',
          theme: 'light',
          style: '1',
          locale: tvLocale,
          backgroundColor: '#FFFFFF',
          gridColor: 'rgba(226, 232, 240, 0.65)',
          hide_top_toolbar: false,
          hide_legend: false,
          allow_symbol_change: false,
          save_image: false,
          calendar: false,
          support_host: 'https://www.tradingview.com',
        });
      }

      container.appendChild(script);
    }, 0);

    return () => {
      cancelled = true;
      window.clearTimeout(mountTimer);
      container.replaceChildren();
    };
  }, [chartMode, timeframe, locale]);

  return (
    <div
      id="tradingview-ihsg-container"
      ref={containerRef}
      className={`tradingview-widget-container ihsg-widget-viewport ${
        chartMode === 'advanced' ? 'is-advanced' : ''
      }`}
    />
  );
}

export function IhsgChartWidget() {
  const { locale } = useLocale();
  const ui = getUiStrings(locale).dashboard;
  const [chartMode, setChartMode] = useState<IhsgChartMode>('overview');
  const [timeframe, setTimeframe] = useState<IhsgTimeframe>('3M');

  return (
    <section
      id="dashboard-ihsg-live-section"
      className="landing-section"
      aria-labelledby="ihsg-live-heading"
    >
      <div className="landing-section-head" data-reveal="pop">
        <div className="section-eyebrow">
          <Activity size={14} aria-hidden="true" />
          <span>{ui.ihsgEyebrow}</span>
        </div>
        <h2 id="ihsg-live-heading" className="landing-section-title">
          {ui.ihsgTitle}
        </h2>
        <p className="landing-section-desc">{ui.ihsgDesc}</p>
      </div>

      <div id="ihsg-widget-card" className="ihsg-widget-card" data-reveal="pop">
        <div className="ihsg-widget-card__header">
          <div className="ihsg-widget-card__title-group">
            <span className="pill pill--bullish mono">IDX:COMPOSITE</span>
            <span className="ihsg-widget-card__note">{ui.ihsgSourceNote}</span>
          </div>

          <div className="ihsg-widget-controls">
            <div
              id="ihsg-timeframe-filter"
              className="ihsg-tf-group"
              role="group"
              aria-label="IHSG timeframe filter"
            >
              {TIMEFRAMES.map((tfKey) => (
                <button
                  id={`btn-ihsg-tf-${tfKey.toLowerCase()}`}
                  key={tfKey}
                  type="button"
                  className={`ihsg-tf-btn ${timeframe === tfKey ? 'is-active' : ''}`}
                  aria-pressed={timeframe === tfKey}
                  onClick={() => setTimeframe(tfKey)}
                >
                  {tfKey}
                </button>
              ))}
            </div>

            <div
              id="ihsg-chart-mode-toggle"
              className="tablist"
              role="group"
              aria-label="IHSG chart display mode"
            >
              <button
                id="btn-ihsg-mode-overview"
                type="button"
                className="tab-btn"
                aria-pressed={chartMode === 'overview'}
                onClick={() => setChartMode('overview')}
              >
                <LineChart size={14} aria-hidden="true" />
                <span>{ui.ihsgModeOverview}</span>
              </button>
              <button
                id="btn-ihsg-mode-advanced"
                type="button"
                className="tab-btn"
                aria-pressed={chartMode === 'advanced'}
                onClick={() => setChartMode('advanced')}
              >
                <CandlestickChart size={14} aria-hidden="true" />
                <span>{ui.ihsgModeAdvanced}</span>
              </button>
            </div>
          </div>
        </div>

        <TradingViewEmbed
          key={`${chartMode}-${timeframe}-${locale}`}
          chartMode={chartMode}
          timeframe={timeframe}
          locale={locale}
        />
      </div>
    </section>
  );
}
