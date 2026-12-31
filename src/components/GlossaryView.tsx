import { useMemo, useState, type CSSProperties } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  LayoutGrid,
  Library,
  List,
  Search,
  Sparkles,
} from 'lucide-react';
import type { GlossaryCategory } from '../data/learningData';
import { getLocalizedData } from '../data/localizedData';
import { useLocale } from '../i18n/LocaleContext';
import { getUiStrings } from '../i18n/uiStrings';
import { useScrollPopReveal } from '../hooks/useMotion';
import { GlossaryDetailModal } from './GlossaryDetailModal';

const GLOSSARY_CATEGORIES: GlossaryCategory[] = [
  'Semua',
  'Dasar & Pasar',
  'Order & Transaksi',
  'Istilah Retail & Bursa',
  'Fundamental',
  'Teknikal',
  'Aksi Korporasi',
];

export function GlossaryView() {
  const { locale } = useLocale();
  const ui = getUiStrings(locale).glossary;
  const { glossaryTerms } = getLocalizedData(locale);

  const [activeCategory, setActiveCategory] = useState<GlossaryCategory>('Semua');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTermId, setSelectedTermId] = useState<string | null>(null);
  const [layoutMode, setLayoutMode] = useState<'grid' | 'list'>('grid');

  const filteredTerms = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return glossaryTerms.filter((item) => {
      const matchesCategory = activeCategory === 'Semua' || item.category === activeCategory;
      const matchesQuery =
        !q ||
        item.term.toLowerCase().includes(q) ||
        (item.shortName && item.shortName.toLowerCase().includes(q)) ||
        item.summary.toLowerCase().includes(q) ||
        item.example.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [activeCategory, searchQuery, glossaryTerms]);

  const selectedIndex = selectedTermId
    ? filteredTerms.findIndex((item) => item.id === selectedTermId)
    : -1;
  const activeTerm = selectedIndex >= 0 ? filteredTerms[selectedIndex] : null;

  useScrollPopReveal(`glossary-${activeCategory}-${searchQuery}-${layoutMode}-${locale}`);

  return (
    <div id="view-glossary" className="view-stack">
      <section id="glossary-header" className="section-header" data-reveal="pop" style={{ marginBottom: 0 }}>
        <div>
          <div className="section-eyebrow">
            <Library size={14} aria-hidden="true" />
            <span>{ui.eyebrow}</span>
          </div>
          <h1 id="glossary-heading" className="section-title">
            {ui.title(glossaryTerms.length)}
          </h1>
          <p className="section-desc">{ui.desc}</p>
        </div>
      </section>

      <section
        id="glossary-filter-toolbar"
        className="glossary-toolbar"
        data-reveal="pop"
        aria-label={ui.eyebrow}
      >
        <div
          id="glossary-category-tablist"
          className="tablist"
          role="group"
          aria-label="Filter glossary categories"
        >
          {GLOSSARY_CATEGORIES.map((category) => {
            const slug = category.toLowerCase().replace(/[^a-z0-9]+/g, '-');
            return (
              <button
                id={`filter-category-${slug}`}
                key={category}
                type="button"
                className="tab-btn"
                aria-pressed={activeCategory === category}
                onClick={() => setActiveCategory(category)}
              >
                {ui.categories[category]}
              </button>
            );
          })}
        </div>

        <div className="search-input-wrap">
          <Search size={16} className="search-input-icon" aria-hidden="true" />
          <label htmlFor="glossary-search-input" className="sr-only">
            {ui.searchLabel}
          </label>
          <input
            id="glossary-search-input"
            className="search-input"
            type="search"
            placeholder={ui.searchPlaceholder}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </section>

      <div id="glossary-results-meta" className="glossary-meta-bar">
        <div style={{ fontSize: '13.5px', color: 'var(--color-muted)' }}>
          {ui.showingPrefix}{' '}
          <strong style={{ color: 'var(--color-ink)' }}>{filteredTerms.length}</strong> {ui.ofPrefix}{' '}
          {glossaryTerms.length} {ui.termsSuffix}
        </div>

        <div
          id="glossary-layout-toggle"
          className="glossary-layout-toggle"
          role="group"
          aria-label={ui.viewLabel}
        >
          <span className="glossary-layout-toggle__label">{ui.viewLabel}</span>
          <button
            id="btn-glossary-layout-grid"
            type="button"
            className={`layout-icon-btn ${layoutMode === 'grid' ? 'is-active' : ''}`}
            aria-pressed={layoutMode === 'grid'}
            aria-label={ui.viewGridAria}
            title={ui.viewGridAria}
            onClick={() => setLayoutMode('grid')}
          >
            <LayoutGrid size={17} aria-hidden="true" />
          </button>
          <button
            id="btn-glossary-layout-list"
            type="button"
            className={`layout-icon-btn ${layoutMode === 'list' ? 'is-active' : ''}`}
            aria-pressed={layoutMode === 'list'}
            aria-label={ui.viewListAria}
            title={ui.viewListAria}
            onClick={() => setLayoutMode('list')}
          >
            <List size={17} aria-hidden="true" />
          </button>
        </div>
      </div>

      {filteredTerms.length > 0 ? (
        <section
          id="glossary-term-directory"
          className={`glossary-grid ${layoutMode === 'list' ? 'glossary-grid--list' : ''}`}
          aria-label={ui.eyebrow}
        >
          {filteredTerms.map((item, idx) => (
            <article
              id={item.id}
              key={item.id}
              role="button"
              tabIndex={0}
              className={`term-card term-card--clickable ${layoutMode === 'list' ? 'term-card--list' : ''}`}
              data-reveal="pop"
              style={{ '--reveal-delay': `${Math.min((idx % 6) * 45, 225)}ms` } as CSSProperties}
              onClick={() => setSelectedTermId(item.id)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setSelectedTermId(item.id);
                }
              }}
            >
              <div className="term-card__head">
                <div>
                  <h2 className="term-card__title">{item.term}</h2>
                  {item.shortName && <p className="term-card__alias">{item.shortName}</p>}
                </div>
                <div className="term-card__tags">
                  <span className="pill pill--neutral">{ui.categories[item.category]}</span>
                  {item.riskTag === 'Waspada Risiko' && (
                    <span className="pill pill--bearish">
                      <AlertTriangle size={12} aria-hidden="true" />
                      {ui.riskTags['Waspada Risiko']}
                    </span>
                  )}
                  {item.riskTag === 'Populer Pemula' && (
                    <span className="pill pill--primary">
                      <Sparkles size={12} aria-hidden="true" />
                      {ui.riskTags['Populer Pemula']}
                    </span>
                  )}
                  {item.riskTag === 'Strategi' && (
                    <span className="pill pill--bullish">{ui.riskTags.Strategi}</span>
                  )}
                </div>
              </div>

              <p className="term-card__summary">{item.summary}</p>
              <div className="term-card__example">
                <strong>{ui.examplePrefix}</strong>
                {item.example}
              </div>

              <button
                type="button"
                className="term-card__cue"
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedTermId(item.id);
                }}
              >
                <span>{ui.cardOpenCue}</span>
                <ArrowRight size={13} aria-hidden="true" />
              </button>
            </article>
          ))}
        </section>
      ) : (
        <div id="glossary-empty-state" className="card" style={{ textAlign: 'center', padding: '48px 24px' }}>
          <h3>{ui.emptyTitle}</h3>
          <p style={{ color: 'var(--color-muted)', marginTop: '6px' }}>{ui.emptyDesc}</p>
          <button
            id="btn-reset-glossary-filters"
            type="button"
            className="btn btn--primary btn--sm"
            style={{ marginTop: '16px' }}
            onClick={() => {
              setActiveCategory('Semua');
              setSearchQuery('');
            }}
          >
            {ui.resetBtn}
          </button>
        </div>
      )}

      {activeTerm && (
        <GlossaryDetailModal
          term={activeTerm}
          locale={locale}
          hasPrev={selectedIndex > 0}
          hasNext={selectedIndex < filteredTerms.length - 1}
          onClose={() => setSelectedTermId(null)}
          onPrev={() => {
            if (selectedIndex > 0) {
              setSelectedTermId(filteredTerms[selectedIndex - 1].id);
            }
          }}
          onNext={() => {
            if (selectedIndex < filteredTerms.length - 1) {
              setSelectedTermId(filteredTerms[selectedIndex + 1].id);
            }
          }}
        />
      )}
    </div>
  );
}
