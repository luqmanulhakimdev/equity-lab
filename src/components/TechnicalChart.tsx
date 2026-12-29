import { useMemo, useState, type CSSProperties } from 'react';
import { BookOpen, LineChart, TrendingDown, TrendingUp } from 'lucide-react';
import { useLocale } from '../i18n/LocaleContext';
import { getUiStrings } from '../i18n/uiStrings';
import { getLocalizedData } from '../data/localizedData';
import { getTechnicalReferenceData, type PatternSignal } from '../data/technicalData';
import { useScrollPopReveal } from '../hooks/useMotion';
import { ChartPatternSvg } from './ChartPatternSvg';

type PatternFilter = 'all' | PatternSignal;

export function TechnicalChart() {
  const { locale } = useLocale();
  const ui = getUiStrings(locale).chart;
  const { technicalSeries } = getLocalizedData(locale);
  const { chartPatterns, technicalTerms } = getTechnicalReferenceData(locale);

  const [showMa20, setShowMa20] = useState(true);
  const [showLevels, setShowLevels] = useState(true);
  const [showVolume, setShowVolume] = useState(true);
  const [patternFilter, setPatternFilter] = useState<PatternFilter>('all');

  const filteredPatterns = useMemo(() => {
    if (patternFilter === 'all') return chartPatterns;
    return chartPatterns.filter((p) => p.signal === patternFilter);
  }, [chartPatterns, patternFilter]);

  useScrollPopReveal(`technical-${patternFilter}-${locale}`);

  const width = 920;
  const height = 340;
  const padLeft = 64;
  const padRight = 32;
  const padTop = 28;
  const padBottom = 42;
  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;

  const minPrice = 3500;
  const maxPrice = 4350;
  const supportPrice = 3620;
  const resistancePrice = 4180;

  const xFor = (idx: number) =>
    padLeft + (idx / (technicalSeries.length - 1)) * plotW;

  const yFor = (price: number) =>
    padTop + ((maxPrice - price) / (maxPrice - minPrice)) * plotH;

  const pricePath = technicalSeries.map((pt, i) =>
    `${i === 0 ? 'M' : 'L'} ${xFor(i).toFixed(1)} ${yFor(pt.price).toFixed(1)}`
  ).join(' ');

  const maPath = technicalSeries.map((pt, i) =>
    `${i === 0 ? 'M' : 'L'} ${xFor(i).toFixed(1)} ${yFor(pt.ma20).toFixed(1)}`
  ).join(' ');

  const yTicks = [3600, 3800, 4000, 4200];

  return (
    <div id="technical-chart-module" className="technical-stack">
      {/* 1. Interactive Price Chart */}
      <div id="technical-interactive-chart">
        <div id="technical-chart-toolbar" className="chart-toolbar">
          <p style={{ fontSize: '13.5px', color: 'var(--color-muted)' }}>{ui.caption}</p>
          <div
            id="technical-overlay-controls"
            className="chart-toggles"
            role="group"
            aria-label="Chart indicator overlays"
          >
            <button
              id="toggle-indicator-ma20"
              type="button"
              className="toggle-chip"
              aria-pressed={showMa20}
              onClick={() => setShowMa20((prev) => !prev)}
            >
              {ui.toggleMa20}
            </button>
            <button
              id="toggle-indicator-levels"
              type="button"
              className="toggle-chip"
              aria-pressed={showLevels}
              onClick={() => setShowLevels((prev) => !prev)}
            >
              {ui.toggleLevels}
            </button>
            <button
              id="toggle-indicator-volume"
              type="button"
              className="toggle-chip"
              aria-pressed={showVolume}
              onClick={() => setShowVolume((prev) => !prev)}
            >
              {ui.toggleVolume}
            </button>
          </div>
        </div>

        <div id="technical-chart-viewport" className="chart-frame">
          <svg
            id="technical-chart-svg"
            className="chart-svg"
            viewBox={`0 0 ${width} ${height}`}
            role="img"
            aria-label={ui.ariaLabel}
          >
            {yTicks.map((tick) => {
              const y = yFor(tick);
              return (
                <g key={tick}>
                  <line
                    x1={padLeft}
                    y1={y}
                    x2={width - padRight}
                    y2={y}
                    className="chart-grid-line"
                  />
                  <text
                    x={padLeft - 10}
                    y={y + 4}
                    textAnchor="end"
                    className="chart-axis-text"
                  >
                    {tick.toLocaleString(locale === 'en' ? 'en-US' : 'id-ID')}
                  </text>
                </g>
              );
            })}

            {showVolume &&
              technicalSeries.map((pt, i) => {
                const barH = (pt.volume / 100) * 58;
                const barW = 24;
                return (
                  <rect
                    key={`vol-${pt.day}`}
                    x={xFor(i) - barW / 2}
                    y={padTop + plotH - barH}
                    width={barW}
                    height={barH}
                    className="chart-volume"
                  />
                );
              })}

            {showLevels && (
              <g id="technical-price-levels">
                <line
                  x1={padLeft}
                  y1={yFor(supportPrice)}
                  x2={width - padRight}
                  y2={yFor(supportPrice)}
                  className="chart-level-line--support"
                />
                <text
                  x={width - padRight}
                  y={yFor(supportPrice) - 6}
                  textAnchor="end"
                  className="chart-axis-text"
                  style={{ fill: '#059669' }}
                >
                  {ui.supportLabel}
                </text>

                <line
                  x1={padLeft}
                  y1={yFor(resistancePrice)}
                  x2={width - padRight}
                  y2={yFor(resistancePrice)}
                  className="chart-level-line--resistance"
                />
                <text
                  x={width - padRight}
                  y={yFor(resistancePrice) - 6}
                  textAnchor="end"
                  className="chart-axis-text"
                  style={{ fill: '#dc2626' }}
                >
                  {ui.resistanceLabel}
                </text>
              </g>
            )}

            {showMa20 && <path d={maPath} className="chart-ma-line" />}

            <path d={pricePath} className="chart-series" />

            {technicalSeries.map((pt, i) => {
              const cx = xFor(i);
              const cy = yFor(pt.price);
              return (
                <g key={pt.day}>
                  {pt.label && (
                    <>
                      <circle cx={cx} cy={cy} r={4.5} className="chart-point" />
                      <text
                        x={cx}
                        y={cy - 11}
                        textAnchor="middle"
                        className="chart-label-text"
                      >
                        {pt.label}
                      </text>
                    </>
                  )}
                  {i % 2 === 0 && (
                    <text
                      x={cx}
                      y={height - 12}
                      textAnchor="middle"
                      className="chart-axis-text"
                    >
                      {pt.day}
                    </text>
                  )}
                </g>
              );
            })}
          </svg>
        </div>

        <dl id="technical-chart-insights" className="chart-note-row">
          {ui.insights.map((item) => (
            <div key={item.title} className="chart-note-item">
              <dt>{item.title}</dt>
              <dd>{item.desc}</dd>
            </div>
          ))}
        </dl>
      </div>

      {/* 2. Classic Chart Patterns Visual Guide */}
      <section
        id="technical-chart-patterns-section"
        className="technical-subsection"
        aria-labelledby="chart-patterns-heading"
      >
        <div className="technical-subsection__head">
          <div>
            <div className="section-eyebrow">
              <LineChart size={14} aria-hidden="true" />
              <span>{ui.patternsEyebrow}</span>
            </div>
            <h3 id="chart-patterns-heading" style={{ fontSize: '20px' }}>
              {ui.patternsTitle}
            </h3>
            <p style={{ fontSize: '14px', color: 'var(--color-muted)', marginTop: '4px', maxWidth: '64ch' }}>
              {ui.patternsDesc}
            </p>
          </div>

          <div
            id="chart-pattern-filter-bar"
            className="tablist"
            role="group"
            aria-label="Filter chart patterns by signal"
          >
            {(['all', 'bullish', 'bearish', 'neutral'] as PatternFilter[]).map((key) => (
              <button
                id={`filter-pattern-${key}`}
                key={key}
                type="button"
                className="tab-btn"
                aria-pressed={patternFilter === key}
                onClick={() => setPatternFilter(key)}
              >
                {ui.patternFilters[key]}
              </button>
            ))}
          </div>
        </div>

        <div id="chart-patterns-grid" className="pattern-grid">
          {filteredPatterns.map((pattern, idx) => (
            <article
              id={`chart-pattern-${pattern.id}`}
              key={pattern.id}
              className="pattern-card"
              data-reveal="pop"
              style={{ '--reveal-delay': `${Math.min((idx % 4) * 55, 165)}ms` } as CSSProperties}
            >
              <div className="pattern-card__diagram">
                <ChartPatternSvg patternId={pattern.id} />
              </div>

              <div className="pattern-card__body">
                <div className="pattern-card__meta">
                  <span className="pill pill--neutral">{pattern.categoryLabel}</span>
                  <span
                    className={
                      pattern.signal === 'bullish'
                        ? 'pill pill--bullish'
                        : pattern.signal === 'bearish'
                          ? 'pill pill--bearish'
                          : 'pill pill--amber'
                    }
                  >
                    {pattern.signal === 'bullish' && <TrendingUp size={12} aria-hidden="true" />}
                    {pattern.signal === 'bearish' && <TrendingDown size={12} aria-hidden="true" />}
                    {pattern.signalLabel}
                  </span>
                </div>

                <h4 className="pattern-card__title">{pattern.name}</h4>
                <p className="pattern-card__desc">{pattern.description}</p>
                <div className="pattern-card__confirm">
                  <strong>{ui.confirmationPrefix}</strong>
                  {pattern.confirmation}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 3. Essential Technical Analysis Terms */}
      <section
        id="technical-key-terms-section"
        className="technical-subsection"
        aria-labelledby="technical-terms-heading"
      >
        <div>
          <div className="section-eyebrow">
            <BookOpen size={14} aria-hidden="true" />
            <span>{ui.termsEyebrow}</span>
          </div>
          <h3 id="technical-terms-heading" style={{ fontSize: '20px' }}>
            {ui.termsTitle}
          </h3>
          <p style={{ fontSize: '14px', color: 'var(--color-muted)', marginTop: '4px', maxWidth: '64ch' }}>
            {ui.termsDesc}
          </p>
        </div>

        <div id="technical-terms-grid" className="glossary-grid">
          {technicalTerms.map((item, idx) => (
            <article
              id={item.id}
              key={item.id}
              className="term-card"
              data-reveal="pop"
              style={{ '--reveal-delay': `${Math.min((idx % 4) * 50, 150)}ms` } as CSSProperties}
            >
              <div>
                <h4 className="term-card__title">{item.term}</h4>
                <p className="term-card__alias">{item.subtitle}</p>
              </div>
              <p className="term-card__summary">{item.summary}</p>
              <div className="term-card__example">
                <strong>{ui.tipPrefix}</strong>
                {item.practicalTip}
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
