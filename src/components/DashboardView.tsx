import { useMemo, useRef, useState, type CSSProperties } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  Briefcase,
  Calculator,
  CheckCircle2,
  Coins,
  Compass,
  Library,
  Quote,
  ShieldCheck,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import { useLocale } from '../i18n/LocaleContext';
import { getUiStrings } from '../i18n/uiStrings';
import { getLocalizedData } from '../data/localizedData';
import { getInvestorLegends } from '../data/legendsData';
import { EquityLabLogo } from './EquityLabLogo';
import { IhsgChartWidget } from './IhsgChartWidget';

export type AppViewId = 'dashboard' | 'market' | 'curriculum' | 'methods' | 'workbench' | 'glossary';

interface DashboardViewProps {
  totalLessonsCount: number;
  onNavigate: (view: AppViewId) => void;
}

function formatRupiah(value: number, locale: 'id' | 'en'): string {
  return new Intl.NumberFormat(locale === 'en' ? 'en-US' : 'id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(value);
}

function computeFutureValue(monthlyContribution: number, annualRatePct: number, years: number): number {
  const months = years * 12;
  const monthlyRate = annualRatePct / 100 / 12;
  if (monthlyRate === 0) {
    return monthlyContribution * months;
  }
  return monthlyContribution * ((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate);
}

export function DashboardView({
  totalLessonsCount,
  onNavigate,
}: DashboardViewProps) {
  const { locale } = useLocale();
  const ui = getUiStrings(locale).dashboard;
  const data = getLocalizedData(locale);
  const legends = getInvestorLegends(locale);
  const assetBase = import.meta.env.BASE_URL || '/';

  const [monthlyDeposit, setMonthlyDeposit] = useState<number>(1000000);
  const [investmentYears, setInvestmentYears] = useState<number>(10);
  const [expectedAnnualReturn, setExpectedAnnualReturn] = useState<number>(10);
  const [activeLegendIdx, setActiveLegendIdx] = useState<number>(0);
  const touchStartXRef = useRef<number | null>(null);

  const handlePrevLegend = () => {
    setActiveLegendIdx((prev) => (prev > 0 ? prev - 1 : legends.length - 1));
  };

  const handleNextLegend = () => {
    setActiveLegendIdx((prev) => (prev < legends.length - 1 ? prev + 1 : 0));
  };

  const handleSliderTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartXRef.current = e.touches[0]?.clientX ?? null;
  };

  const handleSliderTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartXRef.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartXRef.current;
    const delta = endX - touchStartXRef.current;
    touchStartXRef.current = null;
    if (Math.abs(delta) > 45) {
      if (delta < 0) handleNextLegend();
      else handlePrevLegend();
    }
  };

  const simulation = useMemo(() => {
    const totalPrincipal = monthlyDeposit * investmentYears * 12;
    const savingsValue = computeFutureValue(monthlyDeposit, 2, investmentYears);
    const equityValue = computeFutureValue(monthlyDeposit, expectedAnnualReturn, investmentYears);
    const advantage = Math.max(0, equityValue - savingsValue);
    const savingsWidthPct = equityValue > 0 ? Math.max(8, Math.round((savingsValue / equityValue) * 100)) : 50;
    return {
      totalPrincipal,
      savingsValue,
      equityValue,
      advantage,
      savingsWidthPct,
    };
  }, [monthlyDeposit, investmentYears, expectedAnnualReturn]);

  const pillarIcons = [Briefcase, TrendingUp, Coins];

  return (
    <div id="view-dashboard" className="landing-stack">
      {/* 1. Landing Page Hero Section with Parallax Orbs & Floating Card */}
      <section id="landing-hero-section" className="landing-hero" aria-labelledby="landing-hero-heading">
        <div className="parallax-layer parallax-orb--indigo" aria-hidden="true" />
        <div className="parallax-layer parallax-orb--emerald" aria-hidden="true" />

        <div className="landing-hero__grid">
          <div id="landing-hero-copy" className="landing-hero__copy" data-reveal="pop">
            <div id="dashboard-hero-brand-row" className="landing-hero__brand-row">
              <div id="dashboard-brand-logo-frame" className="dashboard-featured-logo">
                <EquityLabLogo id="dashboard-brand-logo" size="lg" variant="light" />
              </div>
              <span className="pill pill--primary">
                <Sparkles size={13} aria-hidden="true" />
                <span>{ui.heroBadge}</span>
              </span>
            </div>

            <h1 id="landing-hero-heading" className="landing-hero__title">
              {ui.heroTitlePrefix}
              <span className="text-gradient">{ui.heroTitleAccent}</span>
            </h1>

            <p className="landing-hero__lead">{ui.heroLead(data.glossaryTerms.length)}</p>

            <div id="landing-hero-cta-group" className="landing-hero__actions">
              <button
                id="btn-hero-start-curriculum"
                type="button"
                className="btn btn--primary btn--lg"
                onClick={() => onNavigate('curriculum')}
              >
                <BookOpen size={17} aria-hidden="true" />
                <span>{ui.ctaStart}</span>
                <ArrowRight size={16} aria-hidden="true" />
              </button>
              <button
                id="btn-hero-open-methods"
                type="button"
                className="btn btn--lg"
                onClick={() => onNavigate('methods')}
              >
                <Compass size={17} aria-hidden="true" />
                <span>{ui.ctaMethods}</span>
              </button>
            </div>

            <div id="landing-hero-trust-list" className="landing-trust-list">
              <span>
                <CheckCircle2 size={15} color="#059669" aria-hidden="true" />
                {ui.trust1}
              </span>
              <span>
                <CheckCircle2 size={15} color="#059669" aria-hidden="true" />
                {ui.trust2}
              </span>
              <span>
                <CheckCircle2 size={15} color="#059669" aria-hidden="true" />
                {ui.trust3}
              </span>
            </div>
          </div>

          {/* Right Side Parallax Visual Showcase Card */}
          <div className="parallax-float-card">
            <aside
              id="landing-hero-preview-card"
              className="landing-preview-card"
              data-reveal="pop"
              style={{ '--reveal-delay': '120ms' } as CSSProperties}
              aria-label={ui.previewTitle}
            >
              <div className="landing-preview-card__top">
                <div>
                  <span className="landing-preview-card__eyebrow">{ui.previewEyebrow}</span>
                  <h2 className="landing-preview-card__title">{ui.previewTitle}</h2>
                </div>
                <span className="pill pill--primary mono">{ui.previewPill}</span>
              </div>

              <ul id="landing-syllabus-preview-list" className="landing-syllabus-list">
                {data.learningTracks.map((track) => (
                  <li key={track.id} className="landing-syllabus-item">
                    <span className="landing-syllabus-code mono">{track.code}</span>
                    <div className="landing-syllabus-info">
                      <strong>{track.title}</strong>
                      <span>{track.duration}</span>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="landing-preview-card__footer">
                <button
                  id="btn-preview-open-workbench"
                  type="button"
                  className="btn btn--sm"
                  style={{ flex: 1 }}
                  onClick={() => onNavigate('workbench')}
                >
                  <Calculator size={14} aria-hidden="true" />
                  <span>{ui.previewWorkbenchBtn}</span>
                </button>
                <button
                  id="btn-preview-open-glossary"
                  type="button"
                  className="btn btn--sm"
                  style={{ flex: 1 }}
                  onClick={() => onNavigate('glossary')}
                >
                  <Library size={14} aria-hidden="true" />
                  <span>{ui.previewGlossaryBtn(data.glossaryTerms.length)}</span>
                </button>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* 2. Key Platform Metrics Strip */}
      <section
        id="landing-metrics-strip"
        className="landing-metrics-strip"
        data-reveal="pop"
        aria-label="Platform metrics"
      >
        <div className="landing-metric-item">
          <div className="landing-metric-val mono">{ui.metrics.modulesVal(data.learningTracks.length)}</div>
          <div className="landing-metric-lbl">{ui.metrics.modulesLbl(totalLessonsCount)}</div>
        </div>
        <div className="landing-metric-item">
          <div className="landing-metric-val mono">{ui.metrics.methodsVal(data.investmentMethods.length)}</div>
          <div className="landing-metric-lbl">{ui.metrics.methodsLbl}</div>
        </div>
        <div className="landing-metric-item">
          <div className="landing-metric-val mono">{ui.metrics.glossaryVal(data.glossaryTerms.length)}</div>
          <div className="landing-metric-lbl">{ui.metrics.glossaryLbl}</div>
        </div>
        <div className="landing-metric-item">
          <div className="landing-metric-val mono">{ui.metrics.labsVal}</div>
          <div className="landing-metric-lbl">{ui.metrics.labsLbl}</div>
        </div>
      </section>

      {/* 2.5 Live IHSG TradingView Chart Widget */}
      <IhsgChartWidget />

      {/* 3. Section: What Is a Stock? */}
      <section id="equity-definition-section" className="landing-section" aria-labelledby="equity-definition-heading">
        <div className="landing-section-head" data-reveal="pop">
          <div className="section-eyebrow">
            <Compass size={14} aria-hidden="true" />
            <span>{ui.introEyebrow}</span>
          </div>
          <h2 id="equity-definition-heading" className="landing-section-title">
            {ui.introTitle}
          </h2>
          <p className="landing-section-desc">{ui.introDesc}</p>
        </div>

        <div id="equity-pillar-grid" className="grid-3">
          {data.equityIntroPillars.map((pillar, index) => {
            const Icon = pillarIcons[index] ?? Briefcase;
            const iconBoxClass =
              index === 0
                ? 'icon-box icon-box--indigo'
                : index === 1
                  ? 'icon-box icon-box--emerald'
                  : 'icon-box icon-box--amber';

            return (
              <article
                id={pillar.id}
                key={pillar.id}
                className="card card--interactive"
                data-reveal="pop"
                style={{ '--reveal-delay': `${index * 90}ms` } as CSSProperties}
              >
                <div className={iconBoxClass} aria-hidden="true">
                  <Icon size={22} />
                </div>
                <h3>{pillar.title}</h3>
                <p className="pillar-card__subtitle">{pillar.subtitle}</p>
                <p className="pillar-card__desc">{pillar.description}</p>
                <div className="pillar-card__footer">{pillar.highlight}</div>
              </article>
            );
          })}
        </div>
      </section>

      {/* 4. Section: Why Invest + Compounding Simulator */}
      <section id="investment-importance-section" className="landing-section" aria-labelledby="investment-importance-heading">
        <div className="landing-section-head" data-reveal="pop">
          <div className="section-eyebrow">
            <TrendingUp size={14} aria-hidden="true" />
            <span>{ui.whyEyebrow}</span>
          </div>
          <h2 id="investment-importance-heading" className="landing-section-title">
            {ui.whyTitle}
          </h2>
          <p className="landing-section-desc">{ui.whyDesc}</p>
        </div>

        <div id="investment-benefits-grid" className="grid-2" style={{ marginBottom: 'var(--space-lg)' }}>
          {data.investmentBenefits.map((benefit, index) => (
            <article
              id={benefit.id}
              key={benefit.id}
              className="card card--interactive"
              data-reveal="pop"
              style={{ '--reveal-delay': `${index * 75}ms` } as CSSProperties}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px', marginBottom: '10px' }}>
                <h3>{benefit.title}</h3>
                <span className="pill pill--bullish">{benefit.metric}</span>
              </div>
              <p style={{ fontSize: '14px', color: 'var(--color-ink-secondary)' }}>
                {benefit.description}
              </p>
            </article>
          ))}
        </div>

        {/* Interactive Compounding Simulator */}
        <div id="compounding-simulator-panel" className="card" data-reveal="pop">
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
            <div>
              <h3 id="compounding-simulator-heading">{ui.simTitle}</h3>
              <p style={{ fontSize: '13.5px', color: 'var(--color-muted)', marginTop: '4px' }}>
                {ui.simSubtitle}
              </p>
            </div>
            <span className="pill pill--neutral">{ui.simBadge}</span>
          </div>

          <div className="simulator-grid">
            <div id="compounding-controls" className="sim-controls">
              <div className="range-field">
                <div className="range-field__head">
                  <label htmlFor="compounding-input-monthly" className="range-field__label">
                    {ui.simMonthlyLbl}
                  </label>
                  <span className="range-field__value">{formatRupiah(monthlyDeposit, locale)}</span>
                </div>
                <input
                  id="compounding-input-monthly"
                  className="range-slider"
                  type="range"
                  min={200000}
                  max={5000000}
                  step={100000}
                  value={monthlyDeposit}
                  onChange={(e) => setMonthlyDeposit(Number(e.target.value))}
                />
              </div>

              <div className="range-field">
                <div className="range-field__head">
                  <label htmlFor="compounding-input-years" className="range-field__label">
                    {ui.simYearsLbl}
                  </label>
                  <span className="range-field__value">
                    {investmentYears} {ui.simYearsUnit}
                  </span>
                </div>
                <input
                  id="compounding-input-years"
                  className="range-slider"
                  type="range"
                  min={3}
                  max={30}
                  step={1}
                  value={investmentYears}
                  onChange={(e) => setInvestmentYears(Number(e.target.value))}
                />
              </div>

              <div className="range-field">
                <div className="range-field__head">
                  <label htmlFor="compounding-input-return" className="range-field__label">
                    {ui.simReturnLbl}
                  </label>
                  <span className="range-field__value">
                    {expectedAnnualReturn}
                    {ui.simReturnUnit}
                  </span>
                </div>
                <input
                  id="compounding-input-return"
                  className="range-slider"
                  type="range"
                  min={6}
                  max={15}
                  step={1}
                  value={expectedAnnualReturn}
                  onChange={(e) => setExpectedAnnualReturn(Number(e.target.value))}
                />
              </div>
            </div>

            <div id="compounding-result-summary" className="sim-output">
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13.5px' }}>
                  <span style={{ color: 'var(--color-muted)' }}>{ui.simPrincipalLbl}</span>
                  <strong className="mono" style={{ color: 'var(--color-ink)' }}>
                    {formatRupiah(simulation.totalPrincipal, locale)}
                  </strong>
                </div>

                <div className="sim-comparison-row">
                  <div className="sim-bar-meta">
                    <span>{ui.simSavingsLbl}</span>
                    <span className="mono">{formatRupiah(simulation.savingsValue, locale)}</span>
                  </div>
                  <div className="sim-bar-track">
                    <div
                      className="sim-bar-fill--savings"
                      style={{ width: `${simulation.savingsWidthPct}%` }}
                    />
                  </div>
                </div>

                <div className="sim-comparison-row">
                  <div className="sim-bar-meta">
                    <span style={{ color: 'var(--color-primary)' }}>
                      {ui.simEquityLbl(expectedAnnualReturn)}
                    </span>
                    <span className="mono" style={{ color: 'var(--color-primary)' }}>
                      {formatRupiah(simulation.equityValue, locale)}
                    </span>
                  </div>
                  <div className="sim-bar-track">
                    <div className="sim-bar-fill--equity" style={{ width: '100%' }} />
                  </div>
                </div>
              </div>

              <div className="sim-highlight-box">
                <div>
                  <div style={{ fontSize: '12px', fontWeight: 600, color: 'var(--color-muted)' }}>
                    {ui.simAdvantageLbl}
                  </div>
                  <div className="mono" style={{ fontSize: '20px', fontWeight: 800, color: 'var(--color-bullish)' }}>
                    +{formatRupiah(simulation.advantage, locale)}
                  </div>
                </div>
                <ShieldCheck size={28} color="#059669" aria-hidden="true" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Section: Beginner Roadmap */}
      <section id="beginner-onboarding-roadmap" className="landing-section" aria-labelledby="onboarding-roadmap-heading">
        <div className="landing-section-head" data-reveal="pop">
          <div className="section-eyebrow">
            <BookOpen size={14} aria-hidden="true" />
            <span>{ui.roadmapEyebrow}</span>
          </div>
          <h2 id="onboarding-roadmap-heading" className="landing-section-title">
            {ui.roadmapTitle}
          </h2>
          <p className="landing-section-desc">{ui.roadmapDesc}</p>
        </div>

        <div id="onboarding-roadmap-grid" className="grid-4">
          {data.onboardingRoadmap.map((step, index) => (
            <article
              id={step.id}
              key={step.id}
              className="card card--interactive roadmap-card"
              data-reveal="pop"
              style={{ '--reveal-delay': `${index * 80}ms` } as CSSProperties}
            >
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <span className="roadmap-step-num">
                  {ui.roadmapStepPrefix} {step.stepNumber}
                </span>
                <h3 style={{ fontSize: '16px' }}>{step.title}</h3>
                <p style={{ fontSize: '13.5px', color: 'var(--color-ink-secondary)' }}>
                  {step.description}
                </p>
              </div>
              <div className="roadmap-card__hint">{step.actionHint}</div>
            </article>
          ))}
        </div>
      </section>

      {/* 5.5 Section: Inspiring Stories of Legendary Investors (Cartoon Portraits) */}
      <section
        id="investor-legends-section"
        className="landing-section"
        aria-labelledby="investor-legends-heading"
      >
        <div className="landing-section-head" data-reveal="pop">
          <div className="section-eyebrow">
            <Award size={14} aria-hidden="true" />
            <span>{ui.legendsEyebrow}</span>
          </div>
          <h2 id="investor-legends-heading" className="landing-section-title">
            {ui.legendsTitle}
          </h2>
          <p className="landing-section-desc">{ui.legendsDesc}</p>
        </div>

        <div id="investor-legends-slider-shell" className="legends-slider-shell" data-reveal="pop">
          <div className="legends-slider-controls">
            <div className="legends-slider-dots" role="tablist" aria-label="Investor legends slider">
              {legends.map((legend, idx) => (
                <button
                  id={`btn-legend-dot-${idx + 1}`}
                  key={legend.id}
                  type="button"
                  role="tab"
                  aria-selected={activeLegendIdx === idx}
                  aria-label={legend.name}
                  className={`legends-dot ${activeLegendIdx === idx ? 'is-active' : ''}`}
                  onClick={() => setActiveLegendIdx(idx)}
                />
              ))}
            </div>

            <div className="legends-slider-arrows">
              <span className="pill pill--neutral mono">
                {activeLegendIdx + 1} / {legends.length}
              </span>
              <button
                id="btn-legends-prev"
                type="button"
                className="legends-arrow-btn"
                aria-label="Previous legend"
                onClick={handlePrevLegend}
              >
                <ArrowLeft size={16} aria-hidden="true" />
              </button>
              <button
                id="btn-legends-next"
                type="button"
                className="legends-arrow-btn"
                aria-label="Next legend"
                onClick={handleNextLegend}
              >
                <ArrowRight size={16} aria-hidden="true" />
              </button>
            </div>
          </div>

          <div
            id="investor-legends-viewport"
            className="legends-slider-viewport"
            onTouchStart={handleSliderTouchStart}
            onTouchEnd={handleSliderTouchEnd}
          >
            <div
              id="investor-legends-grid"
              className="legends-slider-track"
              style={{ transform: `translate3d(-${activeLegendIdx * 100}%, 0, 0)` }}
            >
              {legends.map((legend) => (
                <div key={legend.id} className="legends-slide">
                  <article id={legend.id} className="legend-card legend-card--spotlight">
                    <div
                      className="legend-spotlight-media"
                      style={{ background: legend.accentBg }}
                    >
                      <img
                        src={`${assetBase}assets/legends/${legend.avatarFile}`}
                        alt={legend.name}
                        className="legend-avatar-img"
                        loading="lazy"
                      />
                    </div>

                    <div className="legend-spotlight-right">
                      <div className="legend-card__badges">
                        <span className="pill pill--primary">{legend.styleTag}</span>
                        <span className="pill pill--neutral mono">{legend.era}</span>
                      </div>

                      <div>
                        <h3 className="legend-card__name">{legend.name}</h3>
                        <p className="legend-card__nick">{legend.nickname}</p>
                      </div>

                      <div className="legend-card__story">
                        <h4 className="legend-card__story-title">{legend.storyTitle}</h4>
                        <p className="legend-card__story-text">{legend.story}</p>
                      </div>

                      <blockquote className="legend-card__quote">
                        <Quote size={15} className="legend-quote-icon" aria-hidden="true" />
                        <span>{legend.quote}</span>
                      </blockquote>

                      <div className="legend-card__takeaway">
                        <strong>{ui.legendLessonPrefix}</strong>
                        {legend.takeaway}
                      </div>
                    </div>
                  </article>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. Feature Showcase */}
      <section id="landing-features-showcase" className="landing-section" aria-labelledby="features-showcase-heading">
        <div className="landing-section-head" data-reveal="pop">
          <div className="section-eyebrow">
            <Sparkles size={14} aria-hidden="true" />
            <span>{ui.featuresEyebrow}</span>
          </div>
          <h2 id="features-showcase-heading" className="landing-section-title">
            {ui.featuresTitle}
          </h2>
        </div>

        <div className="grid-4">
          <div
            id="quick-launch-curriculum"
            className="card card--interactive"
            data-reveal="pop"
            style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '16px' }}
          >
            <div>
              <span className="pill pill--primary">
                {ui.quickCurriculumPill(data.learningTracks.length, totalLessonsCount)}
              </span>
              <h3 style={{ marginTop: '12px' }}>{ui.quickCurriculumTitle}</h3>
              <p style={{ marginTop: '8px', fontSize: '14px', color: 'var(--color-ink-secondary)' }}>
                {ui.quickCurriculumDesc}
              </p>
            </div>
            <button
              id="btn-quick-curriculum"
              type="button"
              className="btn btn--primary"
              onClick={() => onNavigate('curriculum')}
            >
              <span>{ui.quickCurriculumBtn}</span>
              <ArrowRight size={15} aria-hidden="true" />
            </button>
          </div>

          <div
            id="quick-launch-methods"
            className="card card--interactive"
            data-reveal="pop"
            style={{
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: '16px',
              '--reveal-delay': '80ms',
            } as CSSProperties}
          >
            <div>
              <span className="pill pill--primary">{ui.quickMethodsPill(data.investmentMethods.length)}</span>
              <h3 style={{ marginTop: '12px' }}>{ui.quickMethodsTitle}</h3>
              <p style={{ marginTop: '8px', fontSize: '14px', color: 'var(--color-ink-secondary)' }}>
                {ui.quickMethodsDesc}
              </p>
            </div>
            <button
              id="btn-quick-methods"
              type="button"
              className="btn"
              onClick={() => onNavigate('methods')}
            >
              <span>{ui.quickMethodsBtn}</span>
              <ArrowRight size={15} aria-hidden="true" />
            </button>
          </div>

          <div
            id="quick-launch-workbench"
            className="card card--interactive"
            data-reveal="pop"
            style={{
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: '16px',
              '--reveal-delay': '160ms',
            } as CSSProperties}
          >
            <div>
              <span className="pill pill--bullish">{ui.quickWorkbenchPill}</span>
              <h3 style={{ marginTop: '12px' }}>{ui.quickWorkbenchTitle}</h3>
              <p style={{ marginTop: '8px', fontSize: '14px', color: 'var(--color-ink-secondary)' }}>
                {ui.quickWorkbenchDesc}
              </p>
            </div>
            <button
              id="btn-quick-workbench"
              type="button"
              className="btn"
              onClick={() => onNavigate('workbench')}
            >
              <span>{ui.quickWorkbenchBtn}</span>
              <ArrowRight size={15} aria-hidden="true" />
            </button>
          </div>

          <div
            id="quick-launch-glossary"
            className="card card--interactive"
            data-reveal="pop"
            style={{
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: '16px',
              '--reveal-delay': '240ms',
            } as CSSProperties}
          >
            <div>
              <span className="pill pill--amber">{ui.quickGlossaryPill(data.glossaryTerms.length)}</span>
              <h3 style={{ marginTop: '12px' }}>{ui.quickGlossaryTitle}</h3>
              <p style={{ marginTop: '8px', fontSize: '14px', color: 'var(--color-ink-secondary)' }}>
                {ui.quickGlossaryDesc}
              </p>
            </div>
            <button
              id="btn-quick-glossary"
              type="button"
              className="btn"
              onClick={() => onNavigate('glossary')}
            >
              <span>{ui.quickGlossaryBtn}</span>
              <ArrowRight size={15} aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      {/* 7. Landing Page Closing CTA Banner with Parallax Glow */}
      <section
        id="landing-final-cta"
        className="landing-cta-banner"
        data-reveal="pop"
        aria-labelledby="landing-final-cta-heading"
      >
        <div className="parallax-layer parallax-orb--cta" aria-hidden="true" />
        <div className="landing-cta-banner__inner">
          <div style={{ marginBottom: '18px' }}>
            <EquityLabLogo id="final-cta-brand-logo" size="md" variant="dark" />
          </div>
          <h2 id="landing-final-cta-heading" className="landing-cta-banner__title">
            {ui.finalCtaTitle}
          </h2>
          <p className="landing-cta-banner__desc">{ui.finalCtaDesc}</p>
          <div className="landing-cta-banner__actions">
            <button
              id="btn-final-cta-curriculum"
              type="button"
              className="btn btn--light btn--lg"
              onClick={() => onNavigate('curriculum')}
            >
              <BookOpen size={17} aria-hidden="true" />
              <span>{ui.finalCtaPrimary}</span>
              <ArrowRight size={16} aria-hidden="true" />
            </button>
            <button
              id="btn-final-cta-glossary"
              type="button"
              className="btn btn--ghost-light btn--lg"
              onClick={() => onNavigate('glossary')}
            >
              <Library size={17} aria-hidden="true" />
              <span>{ui.finalCtaSecondary(data.glossaryTerms.length)}</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
