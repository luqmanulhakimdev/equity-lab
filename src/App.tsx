import { useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  Calculator,
  Compass,
  Flame,
  Globe,
  LayoutDashboard,
  Library,
} from 'lucide-react';
import { useLocale } from './i18n/LocaleContext';
import { getUiStrings } from './i18n/uiStrings';
import { getLocalizedData } from './data/localizedData';
import { useParallaxScroll, useScrollPopReveal } from './hooks/useMotion';
import { useAppRoute } from './hooks/useRoute';
import { EquityLabLogo } from './components/EquityLabLogo';
import { DashboardView, type AppViewId } from './components/DashboardView';
import { MarketMoversView } from './components/MarketMoversView';
import { CurriculumView } from './components/CurriculumView';
import { MethodsView } from './components/MethodsView';
import { StudyWorkbench } from './components/StudyWorkbench';
import { GlossaryView } from './components/GlossaryView';

const STORAGE_KEY = 'equity-lab-completed-lessons-v1';

export default function App() {
  const { locale, setLocale } = useLocale();
  const ui = getUiStrings(locale);
  const data = getLocalizedData(locale);

  const { route, navigate } = useAppRoute();
  const activeView = route.view;

  const [completedLessonIds, setCompletedLessonIds] = useState<string[]>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          return parsed;
        }
      }
    } catch {
      // Ignore storage read errors
    }
    return [];
  });

  useParallaxScroll();
  useScrollPopReveal(`${activeView}-${route.slug ?? 'root'}-${locale}`);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(completedLessonIds));
    } catch {
      // Ignore storage write errors
    }
  }, [completedLessonIds]);

  const totalLessonsCount = useMemo(
    () => data.learningTracks.reduce((sum, track) => sum + track.lessons.length, 0),
    [data.learningTracks]
  );

  const handleNavigate = (view: AppViewId, slug?: string | null) => {
    navigate(view, slug);
  };

  const handleToggleLesson = (lessonId: string) => {
    setCompletedLessonIds((prev) =>
      prev.includes(lessonId)
        ? prev.filter((id) => id !== lessonId)
        : [...prev, lessonId]
    );
  };

  return (
    <div id="app-shell" className="app-shell">
      <a id="skip-to-main-content" className="skip-link" href="#main-workspace">
        {ui.skipLink}
      </a>

      <header id="app-topbar" className="course-topbar">
        <div className="container course-topbar__inner">
          <button
            id="brand-home-button"
            type="button"
            className="brand-button"
            onClick={() => handleNavigate('dashboard')}
            aria-label="Equity Lab Dashboard"
          >
            <EquityLabLogo
              id="topbar-brand-logo"
              size="sm"
              variant="light"
              showTagline
              tagline={ui.brandSubtitle}
            />
          </button>

          <nav id="primary-navigation" className="primary-nav" aria-label={ui.nav.ariaLabel}>
            <button
              id="nav-tab-dashboard"
              type="button"
              className={`nav-tab ${activeView === 'dashboard' ? 'is-active' : ''}`}
              aria-current={activeView === 'dashboard' ? 'page' : undefined}
              onClick={() => handleNavigate('dashboard')}
            >
              <LayoutDashboard size={15} aria-hidden="true" />
              <span>{ui.nav.dashboard}</span>
            </button>

            <button
              id="nav-tab-market"
              type="button"
              className={`nav-tab ${activeView === 'market' ? 'is-active' : ''}`}
              aria-current={activeView === 'market' ? 'page' : undefined}
              onClick={() => handleNavigate('market')}
            >
              <Flame size={15} aria-hidden="true" />
              <span>{ui.nav.market}</span>
            </button>

            <button
              id="nav-tab-curriculum"
              type="button"
              className={`nav-tab ${activeView === 'curriculum' ? 'is-active' : ''}`}
              aria-current={activeView === 'curriculum' ? 'page' : undefined}
              onClick={() => handleNavigate('curriculum')}
            >
              <BookOpen size={15} aria-hidden="true" />
              <span>{ui.nav.curriculum}</span>
              <span className="nav-tab__badge">{data.learningTracks.length}</span>
            </button>

            <button
              id="nav-tab-methods"
              type="button"
              className={`nav-tab ${activeView === 'methods' ? 'is-active' : ''}`}
              aria-current={activeView === 'methods' ? 'page' : undefined}
              onClick={() => handleNavigate('methods')}
            >
              <Compass size={15} aria-hidden="true" />
              <span>{ui.nav.methods}</span>
              <span className="nav-tab__badge">{data.investmentMethods.length}</span>
            </button>

            <button
              id="nav-tab-workbench"
              type="button"
              className={`nav-tab ${activeView === 'workbench' ? 'is-active' : ''}`}
              aria-current={activeView === 'workbench' ? 'page' : undefined}
              onClick={() => handleNavigate('workbench')}
            >
              <Calculator size={15} aria-hidden="true" />
              <span>{ui.nav.workbench}</span>
            </button>

            <button
              id="nav-tab-glossary"
              type="button"
              className={`nav-tab ${activeView === 'glossary' ? 'is-active' : ''}`}
              aria-current={activeView === 'glossary' ? 'page' : undefined}
              onClick={() => handleNavigate('glossary')}
            >
              <Library size={15} aria-hidden="true" />
              <span>{ui.nav.glossary}</span>
              <span className="nav-tab__badge">{data.glossaryTerms.length}</span>
            </button>
          </nav>

          <div id="topbar-utility-actions" className="topbar-actions">
            <div
              id="language-switcher-toggle"
              className="lang-switcher"
              role="group"
              aria-label={ui.nav.langSwitchAria}
            >
              <Globe size={14} className="lang-switcher__icon" aria-hidden="true" />
              <button
                id="btn-locale-id"
                type="button"
                className={`lang-btn ${locale === 'id' ? 'is-active' : ''}`}
                aria-pressed={locale === 'id'}
                onClick={() => setLocale('id')}
              >
                ID
              </button>
              <button
                id="btn-locale-en"
                type="button"
                className={`lang-btn ${locale === 'en' ? 'is-active' : ''}`}
                aria-pressed={locale === 'en'}
                onClick={() => setLocale('en')}
              >
                EN
              </button>
            </div>
          </div>
        </div>
      </header>

      <main id="main-workspace" className="workspace-main">
        <div className="container">
          {activeView === 'dashboard' && (
            <DashboardView
              totalLessonsCount={totalLessonsCount}
              onNavigate={handleNavigate}
            />
          )}

          {activeView === 'market' && <MarketMoversView />}

          {activeView === 'curriculum' && (
            <CurriculumView
              selectedTrackSlug={route.slug}
              onSelectTrack={(slug) => handleNavigate('curriculum', slug)}
              completedLessonIds={completedLessonIds}
              onToggleLesson={handleToggleLesson}
            />
          )}

          {activeView === 'methods' && (
            <MethodsView
              selectedMethodSlug={route.slug}
              onSelectMethod={(slug) => handleNavigate('methods', slug)}
            />
          )}

          {activeView === 'workbench' && <StudyWorkbench />}

          {activeView === 'glossary' && <GlossaryView />}
        </div>
      </main>

      <footer id="app-footer" className="course-footer">
        <div className="container course-footer__inner">
          <EquityLabLogo id="footer-brand-logo" size="sm" variant="light" />
          <p className="footer-disclaimer">{ui.footer.disclaimer}</p>
        </div>
      </footer>
    </div>
  );
}
