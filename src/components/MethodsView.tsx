import type { CSSProperties } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  Compass,
  Info,
  Lightbulb,
  PlayCircle,
  ShieldAlert,
  Sparkles,
  ThumbsDown,
  ThumbsUp,
} from 'lucide-react';
import { getLocalizedData, translateRiskLevel } from '../data/localizedData';
import { useLocale } from '../i18n/LocaleContext';
import { getUiStrings } from '../i18n/uiStrings';
import { useScrollPopReveal } from '../hooks/useMotion';

interface MethodsViewProps {
  selectedMethodSlug: string | null;
  onSelectMethod: (slug: string | null) => void;
}

function getRiskBadgeClass(riskLevel: string): string {
  if (riskLevel === 'Menengah – Tinggi') return 'pill pill--amber';
  if (riskLevel === 'Menengah') return 'pill pill--primary';
  return 'pill pill--bullish';
}

export function MethodsView({ selectedMethodSlug, onSelectMethod }: MethodsViewProps) {
  const { locale } = useLocale();
  const ui = getUiStrings(locale).methods;
  const { investmentMethods } = getLocalizedData(locale);

  const philosophyMethods = investmentMethods.filter((m) => m.group === 'philosophy');
  const executionMethods = investmentMethods.filter((m) => m.group === 'execution');

  const activeMethod = selectedMethodSlug
    ? investmentMethods.find((m) => m.slug === selectedMethodSlug) ?? null
    : null;

  useScrollPopReveal(`methods-${selectedMethodSlug ?? 'catalog'}-${locale}`);

  // Dedicated Method Detail Page (/methods/:slug)
  if (activeMethod) {
    const activeIdx = investmentMethods.findIndex((m) => m.slug === activeMethod.slug);
    const prevMethod = activeIdx > 0 ? investmentMethods[activeIdx - 1] : null;
    const nextMethod =
      activeIdx >= 0 && activeIdx < investmentMethods.length - 1
        ? investmentMethods[activeIdx + 1]
        : null;

    return (
      <div id="view-method-detail" className="view-stack">
        <div className="course-detail-topbar" data-reveal="pop">
          <button
            id="btn-back-to-methods"
            type="button"
            className="btn btn--sm"
            onClick={() => onSelectMethod(null)}
          >
            <ArrowLeft size={15} aria-hidden="true" />
            <span>{ui.backToMethodsBtn}</span>
          </button>

          <span
            className={
              activeMethod.group === 'philosophy' ? 'pill pill--primary' : 'pill pill--bullish'
            }
          >
            {activeMethod.group === 'philosophy'
              ? ui.groupPhilosophyLabel
              : ui.groupExecutionLabel}
          </span>
        </div>

        <article id={`method-detail-page-${activeMethod.slug}`} className="method-card" data-reveal="pop">
          <div className="method-card__header">
            <div>
              <div className="method-card__badges">
                <span
                  className={
                    activeMethod.group === 'philosophy' ? 'pill pill--primary' : 'pill pill--bullish'
                  }
                >
                  {activeMethod.group === 'philosophy'
                    ? ui.groupPhilosophyLabel
                    : ui.groupExecutionLabel}
                </span>
                <span className={getRiskBadgeClass(activeMethod.riskLevel)}>
                  <ShieldAlert size={12} aria-hidden="true" />
                  {ui.riskPrefix} {translateRiskLevel(activeMethod.riskLevel, locale)}
                </span>
                <span className="pill pill--neutral mono">
                  <Clock size={12} aria-hidden="true" />
                  {activeMethod.horizon}
                </span>
              </div>
              <h1 id="method-detail-heading" className="method-card__title" style={{ fontSize: 'clamp(1.6rem, 2.2vw, 2.1rem)' }}>
                {activeMethod.name}
              </h1>
              <p className="method-card__subtitle">{activeMethod.subtitle}</p>
            </div>

            <div className="method-card__meta-box">
              <div className="method-meta-row">
                <span>{ui.screenTimeLbl}</span>
                <strong>{activeMethod.screenTime}</strong>
              </div>
              <div className="method-meta-row">
                <span>{ui.suitableForLbl}</span>
                <strong>{activeMethod.suitableFor}</strong>
              </div>
            </div>
          </div>

          <p className="method-card__summary">{activeMethod.summary}</p>

          {/* Pros & Cons */}
          <div id={`method-procons-${activeMethod.slug}`} className="procons-grid">
            <div className="procons-box procons-box--pros">
              <h2 className="procons-box__title procons-box__title--pros">
                <ThumbsUp size={18} aria-hidden="true" />
                <span>{ui.prosTitle}</span>
              </h2>
              <ul className="method-bullet-list">
                {activeMethod.pros.map((pro) => (
                  <li key={pro}>
                    <CheckCircle2 size={17} className="bullet-icon--pros" aria-hidden="true" />
                    <span>{pro}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="procons-box procons-box--cons">
              <h2 className="procons-box__title procons-box__title--cons">
                <ThumbsDown size={18} aria-hidden="true" />
                <span>{ui.consTitle}</span>
              </h2>
              <ul className="method-bullet-list">
                {activeMethod.cons.map((con) => (
                  <li key={con}>
                    <AlertCircle size={17} className="bullet-icon--cons" aria-hidden="true" />
                    <span>{con}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Tips & Case Example */}
          <div className="method-bottom-grid">
            <div id={`method-tips-${activeMethod.slug}`} className="method-tips-box">
              <h2 className="method-subhead">
                <Lightbulb size={18} color="#d97706" aria-hidden="true" />
                <span>{ui.tipsTitle}</span>
              </h2>
              <ul className="method-tips-list">
                {activeMethod.tips.map((tip) => (
                  <li key={tip}>
                    <Sparkles size={16} className="tip-bullet-icon" aria-hidden="true" />
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div id={`method-example-${activeMethod.slug}`} className="method-example-box">
              <div className="method-example-box__head">
                <h2 className="method-subhead">
                  <PlayCircle size={18} color="#4f46e5" aria-hidden="true" />
                  <span>
                    {ui.examplePrefix} {activeMethod.example.scenarioTitle}
                  </span>
                </h2>
                <span className="pill pill--primary mono">
                  {activeMethod.example.capitalIllustration}
                </span>
              </div>
              <p className="method-example-box__text">{activeMethod.example.walkthrough}</p>
              <div className="method-example-box__outcome">
                <strong>{ui.lessonPrefix}</strong>{' '}
                {activeMethod.example.outcomeNote}
              </div>
            </div>
          </div>

          {/* Previous / Next Method Pagination */}
          <div className="method-detail-pagination">
            {prevMethod ? (
              <button
                id="btn-prev-method"
                type="button"
                className="btn btn--sm"
                onClick={() => onSelectMethod(prevMethod.slug)}
              >
                <ArrowLeft size={14} aria-hidden="true" />
                <span>
                  {ui.prevMethodBtn}: {prevMethod.name}
                </span>
              </button>
            ) : (
              <span />
            )}
            {nextMethod && (
              <button
                id="btn-next-method"
                type="button"
                className="btn btn--primary btn--sm"
                onClick={() => onSelectMethod(nextMethod.slug)}
              >
                <span>
                  {ui.nextMethodBtn}: {nextMethod.name}
                </span>
                <ArrowRight size={14} aria-hidden="true" />
              </button>
            )}
          </div>
        </article>
      </div>
    );
  }

  // Catalog Overview Page (/methods): 2 Clean Strategy Groups
  return (
    <div id="view-investment-methods" className="view-stack">
      <section id="methods-header" className="section-header" data-reveal="pop" style={{ marginBottom: 0 }}>
        <div>
          <div className="section-eyebrow">
            <Compass size={14} aria-hidden="true" />
            <span>{ui.eyebrow}</span>
          </div>
          <h1 id="methods-heading" className="section-title">
            {ui.title}
          </h1>
          <p className="section-desc">{ui.desc}</p>
        </div>
      </section>

      {/* GROUP 1: 4 Core Strategies (Investing Philosophy) */}
      <section id="methods-group-philosophy" className="method-group-section" aria-labelledby="group-philosophy-heading">
        <div className="method-group-header" data-reveal="pop">
          <span className="pill pill--primary">{ui.group1Badge}</span>
          <h2 id="group-philosophy-heading" className="method-group-title">
            {ui.group1Title}
          </h2>
          <p className="method-group-desc">{ui.group1Desc}</p>
        </div>

        <div id="philosophy-methods-grid" className="grid-2">
          {philosophyMethods.map((method, idx) => (
            <article
              id={`method-tile-${method.slug}`}
              key={method.slug}
              className="card card--interactive method-tile-card"
              data-reveal="pop"
              style={{ '--reveal-delay': `${idx * 70}ms` } as CSSProperties}
              onClick={() => onSelectMethod(method.slug)}
            >
              <div className="method-tile-card__top">
                <span className="mono method-tile-num">0{idx + 1}</span>
                <span className={getRiskBadgeClass(method.riskLevel)}>
                  {ui.riskPrefix} {translateRiskLevel(method.riskLevel, locale)}
                </span>
              </div>
              <h3 className="method-tile-card__title">{method.name}</h3>
              <p className="method-tile-card__desc">{method.subtitle}</p>
              <div className="method-tile-card__footer">
                <span className="mono" style={{ fontSize: '12px', color: 'var(--color-muted)' }}>
                  {method.horizon}
                </span>
                <span className="method-tile-link">
                  {ui.openDetailBtn} <ArrowRight size={14} aria-hidden="true" />
                </span>
              </div>
            </article>
          ))}
        </div>

        <div id="trading-distinction-callout" className="method-note-callout" data-reveal="pop">
          <Info size={18} color="#4f46e5" style={{ flexShrink: 0, marginTop: '2px' }} aria-hidden="true" />
          <p>
            <strong>{ui.group1NoteTitle} </strong>
            {ui.group1NoteBody}
          </p>
        </div>
      </section>

      {/* GROUP 2: 4 Execution Methods (How & When to Buy) */}
      <section id="methods-group-execution" className="method-group-section" aria-labelledby="group-execution-heading">
        <div className="method-group-header" data-reveal="pop">
          <span className="pill pill--bullish">{ui.group2Badge}</span>
          <h2 id="group-execution-heading" className="method-group-title">
            {ui.group2Title}
          </h2>
          <p className="method-group-desc">{ui.group2Desc}</p>
        </div>

        <div id="execution-methods-grid" className="grid-2">
          {executionMethods.map((method, idx) => (
            <article
              id={`method-tile-${method.slug}`}
              key={method.slug}
              className="card card--interactive method-tile-card"
              data-reveal="pop"
              style={{ '--reveal-delay': `${idx * 70}ms` } as CSSProperties}
              onClick={() => onSelectMethod(method.slug)}
            >
              <div className="method-tile-card__top">
                <span className="mono method-tile-num method-tile-num--emerald">0{idx + 1}</span>
                <span className={getRiskBadgeClass(method.riskLevel)}>
                  {ui.riskPrefix} {translateRiskLevel(method.riskLevel, locale)}
                </span>
              </div>
              <h3 className="method-tile-card__title">{method.name}</h3>
              <p className="method-tile-card__desc">{method.subtitle}</p>
              <div className="method-tile-card__footer">
                <span className="mono" style={{ fontSize: '12px', color: 'var(--color-muted)' }}>
                  {method.horizon}
                </span>
                <span className="method-tile-link">
                  {ui.openDetailBtn} <ArrowRight size={14} aria-hidden="true" />
                </span>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
