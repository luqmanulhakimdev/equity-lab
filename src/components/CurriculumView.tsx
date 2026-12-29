import { useState, type CSSProperties } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Circle,
  Clock,
  Lightbulb,
  Sparkles,
} from 'lucide-react';
import { useLocale } from '../i18n/LocaleContext';
import { getUiStrings } from '../i18n/uiStrings';
import { getLocalizedData } from '../data/localizedData';
import { useScrollPopReveal } from '../hooks/useMotion';
import { LessonVisualIllustration } from './LessonVisualIllustration';

interface CurriculumViewProps {
  selectedTrackSlug: string | null;
  onSelectTrack: (slug: string | null) => void;
  completedLessonIds: string[];
  onToggleLesson: (lessonId: string) => void;
}

export function CurriculumView({
  selectedTrackSlug,
  onSelectTrack,
  completedLessonIds,
  onToggleLesson,
}: CurriculumViewProps) {
  const { locale } = useLocale();
  const ui = getUiStrings(locale).curriculum;
  const { learningTracks } = getLocalizedData(locale);

  const [activeStepIndex, setActiveStepIndex] = useState<number>(0);

  const totalLessons = learningTracks.reduce((sum, track) => sum + track.lessons.length, 0);
  const overallProgressPct =
    totalLessons > 0 ? Math.round((completedLessonIds.length / totalLessons) * 100) : 0;

  const selectedTrack = selectedTrackSlug
    ? learningTracks.find((t) => t.id === selectedTrackSlug) ?? null
    : null;

  useScrollPopReveal(`curriculum-${selectedTrackSlug ?? 'catalog'}-${activeStepIndex}-${locale}`);

  const handleOpenCourse = (trackId: string) => {
    setActiveStepIndex(0);
    onSelectTrack(trackId);
  };

  const handleBackToCatalog = () => {
    setActiveStepIndex(0);
    onSelectTrack(null);
  };

  return (
    <div id="view-curriculum" className="view-stack">
      {/* Curriculum-only Progress Banner */}
      <section
        id="curriculum-progress-banner"
        className="curriculum-progress-card"
        data-reveal="pop"
        aria-label={ui.progressTitle}
      >
        <div className="curriculum-progress-card__head">
          <div>
            <span className="curriculum-progress-card__eyebrow">{ui.progressTitle}</span>
            <p className="curriculum-progress-card__sub">
              {ui.progressSubtitle(completedLessonIds.length, totalLessons)}
            </p>
          </div>
          <span id="curriculum-progress-percentage" className="curriculum-progress-card__pct mono">
            {overallProgressPct}%
          </span>
        </div>
        <div
          className="curriculum-progress-track"
          role="progressbar"
          aria-valuenow={overallProgressPct}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <div
            className="curriculum-progress-fill"
            style={{ width: `${overallProgressPct}%` }}
          />
        </div>
      </section>

      {/* STATE 1: Course Catalog (Curriculum details hidden until a course is clicked) */}
      {!selectedTrack && (
        <>
          <section id="curriculum-header" className="section-header" data-reveal="pop" style={{ marginBottom: 0 }}>
            <div>
              <div className="section-eyebrow">
                <BookOpen size={14} aria-hidden="true" />
                <span>{ui.eyebrow}</span>
              </div>
              <h1 id="curriculum-heading" className="section-title">
                {ui.title}
              </h1>
              <p className="section-desc">{ui.desc}</p>
            </div>
          </section>

          <section
            id="curriculum-course-catalog"
            className="course-catalog-grid"
            aria-label={ui.title}
          >
            {learningTracks.map((track, idx) => {
              const completedInTrack = track.lessons.filter((l) =>
                completedLessonIds.includes(l.id)
              ).length;
              const trackPct = Math.round((completedInTrack / track.lessons.length) * 100);
              const coverVisual = track.lessons[0]?.visualType ?? 'ownership-cafe';

              return (
                <article
                  id={`course-card-${track.id}`}
                  key={track.id}
                  className="course-catalog-card card--interactive"
                  data-reveal="pop"
                  style={{ '--reveal-delay': `${idx * 80}ms` } as CSSProperties}
                  onClick={() => handleOpenCourse(track.id)}
                >
                  <div className="course-catalog-card__cover">
                    <LessonVisualIllustration type={coverVisual} locale={locale} />
                  </div>

                  <div className="course-catalog-card__body">
                    <div className="track-trigger__meta-row">
                      <span className="pill pill--primary mono">{track.code}</span>
                      <span className="pill pill--neutral">{track.level}</span>
                      <span className="pill pill--bullish mono">
                        {ui.completedLabel(completedInTrack, track.lessons.length)}
                      </span>
                    </div>

                    <h2 className="course-catalog-card__title">{track.title}</h2>
                    <p className="course-catalog-card__summary">{track.summary}</p>

                    <div className="course-catalog-card__progress">
                      <div className="course-mini-bar">
                        <div className="course-mini-bar__fill" style={{ width: `${trackPct}%` }} />
                      </div>
                      <span className="mono" style={{ fontSize: '12px', color: 'var(--color-muted)' }}>
                        {track.duration}
                      </span>
                    </div>

                    <button
                      id={`btn-open-course-${track.id}`}
                      type="button"
                      className="btn btn--primary"
                      style={{ width: '100%' }}
                      onClick={(e) => {
                        e.stopPropagation();
                        handleOpenCourse(track.id);
                      }}
                    >
                      <span>{ui.openClassBtn}</span>
                      <ArrowRight size={15} aria-hidden="true" />
                    </button>
                  </div>
                </article>
              );
            })}
          </section>

          <section
            id="mindset-comparison-section"
            className="compare-panel"
            data-reveal="pop"
            aria-labelledby="mindset-comparison-heading"
          >
            <span className="pill pill--bullish" style={{ marginBottom: '12px' }}>
              {ui.mindsetBadge}
            </span>
            <h2 id="mindset-comparison-heading" style={{ fontSize: '24px' }}>
              {ui.mindsetTitle}
            </h2>
            <p style={{ color: '#cbd5e1', marginTop: '6px', maxWidth: '62ch', fontSize: '14.5px' }}>
              {ui.mindsetDesc}
            </p>

            <div className="compare-grid">
              <div id="comparison-before-card" className="compare-box">
                <h3 style={{ fontSize: '16px', color: '#fca5a5' }}>{ui.beforeTitle}</h3>
                <ul className="compare-list">
                  {ui.beforeItems.map((item) => (
                    <li key={item.key}>
                      <span className="compare-key">{item.key}</span>
                      <span>{item.text}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div id="comparison-after-card" className="compare-box compare-box--after">
                <h3 style={{ fontSize: '16px', color: '#6ee7b7' }}>{ui.afterTitle}</h3>
                <ul className="compare-list">
                  {ui.afterItems.map((item) => (
                    <li key={item.key}>
                      <span className="compare-key">{item.key}</span>
                      <span>{item.text}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
        </>
      )}

      {/* STATE 2: Course Detail & Step-by-Step Interactive Lesson View */}
      {selectedTrack && (() => {
        const activeLesson = selectedTrack.lessons[activeStepIndex] ?? selectedTrack.lessons[0];
        const isDone = completedLessonIds.includes(activeLesson.id);
        const completedInTrack = selectedTrack.lessons.filter((l) =>
          completedLessonIds.includes(l.id)
        ).length;

        return (
          <section
            id="curriculum-course-detail"
            className="course-detail-shell"
            aria-label={selectedTrack.title}
          >
            <div className="course-detail-topbar" data-reveal="pop">
              <button
                id="btn-back-to-catalog"
                type="button"
                className="btn btn--sm"
                onClick={handleBackToCatalog}
              >
                <ArrowLeft size={15} aria-hidden="true" />
                <span>{ui.backToCatalogBtn}</span>
              </button>

              <div className="track-trigger__meta-row">
                <span className="pill pill--primary mono">{selectedTrack.code}</span>
                <span className="pill pill--neutral">{selectedTrack.level}</span>
                <span className="pill pill--bullish mono">
                  {ui.completedLabel(completedInTrack, selectedTrack.lessons.length)}
                </span>
              </div>
            </div>

            <div className="course-detail-header" data-reveal="pop">
              <h1 id="course-detail-heading" className="section-title">
                {selectedTrack.title}
              </h1>
              <p className="section-desc">{selectedTrack.summary}</p>
            </div>

            {/* Step Tabs */}
            <div
              id="course-step-selector"
              className="course-step-tabs"
              role="tablist"
              aria-label="Course steps"
            >
              {selectedTrack.lessons.map((lesson, idx) => {
                const stepDone = completedLessonIds.includes(lesson.id);
                const isActive = idx === activeStepIndex;
                return (
                  <button
                    id={`btn-step-${idx + 1}-${lesson.id}`}
                    key={lesson.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`step-tab-card ${isActive ? 'is-active' : ''} ${stepDone ? 'is-done' : ''}`}
                    onClick={() => setActiveStepIndex(idx)}
                  >
                    <div className="step-tab-card__top">
                      <span className="mono step-tab-num">
                        {ui.stepPrefix} {idx + 1}
                      </span>
                      {stepDone ? (
                        <CheckCircle2 size={16} color="#059669" aria-hidden="true" />
                      ) : (
                        <Circle size={16} color="#94a3b8" aria-hidden="true" />
                      )}
                    </div>
                    <strong className="step-tab-title">{lesson.title}</strong>
                  </button>
                );
              })}
            </div>

            {/* Active Step Story + Animated Visual Card */}
            <article
              id={`active-lesson-panel-${activeLesson.id}`}
              className="lesson-detail-card"
              data-reveal="pop"
            >
              <div className="lesson-detail-grid">
                {/* Left: Contextual Animated Illustration */}
                <div className="lesson-detail-visual-col">
                  <LessonVisualIllustration type={activeLesson.visualType} locale={locale} />
                  <div className="lesson-takeaway-banner">
                    <div className="lesson-takeaway-banner__head">
                      <Sparkles size={15} color="#4f46e5" aria-hidden="true" />
                      <span>{ui.takeawayHeading}</span>
                    </div>
                    <p>{activeLesson.takeaway}</p>
                  </div>
                </div>

                {/* Right: Plain Explanation + Story Analogy */}
                <div className="lesson-detail-content-col">
                  <div className="lesson-detail-meta">
                    <span className="pill pill--primary mono">
                      {ui.stepPrefix} {activeStepIndex + 1} / {selectedTrack.lessons.length}
                    </span>
                    <span className="mono" style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', fontSize: '12.5px', color: 'var(--color-muted)' }}>
                      <Clock size={13} aria-hidden="true" />
                      {activeLesson.durationMin} min
                    </span>
                  </div>

                  <h2 className="lesson-detail-title">{activeLesson.title}</h2>

                  <div className="lesson-plain-block">
                    <h3 className="lesson-block-label">{ui.plainHeading}</h3>
                    <p>{activeLesson.plainExplanation}</p>
                  </div>

                  <div id={`lesson-analogy-${activeLesson.id}`} className="lesson-analogy-box">
                    <div className="lesson-analogy-box__head">
                      <Lightbulb size={17} color="#d97706" aria-hidden="true" />
                      <h3>{activeLesson.analogyTitle}</h3>
                    </div>
                    <p>{activeLesson.storyAnalogy}</p>
                  </div>

                  <div className="lesson-keypoint-box">
                    <strong>{ui.keyPointHeading}: </strong>
                    <span>{activeLesson.keyPoint}</span>
                  </div>

                  <div className="lesson-detail-actions">
                    <button
                      id={`btn-toggle-lesson-${activeLesson.id}`}
                      type="button"
                      className={`lesson-complete-btn ${isDone ? 'is-done' : ''}`}
                      onClick={() => onToggleLesson(activeLesson.id)}
                    >
                      {isDone ? (
                        <>
                          <CheckCircle2 size={16} aria-hidden="true" />
                          <span>{ui.markedDone}</span>
                        </>
                      ) : (
                        <>
                          <Circle size={16} aria-hidden="true" />
                          <span>{ui.markDone}</span>
                        </>
                      )}
                    </button>

                    <div className="lesson-step-nav-btns">
                      <button
                        id="btn-prev-step"
                        type="button"
                        className="btn btn--sm"
                        disabled={activeStepIndex === 0}
                        onClick={() => setActiveStepIndex((prev) => Math.max(0, prev - 1))}
                      >
                        <ArrowLeft size={14} aria-hidden="true" />
                        <span>{ui.prevStepBtn}</span>
                      </button>

                      <button
                        id="btn-next-step"
                        type="button"
                        className="btn btn--primary btn--sm"
                        disabled={activeStepIndex === selectedTrack.lessons.length - 1}
                        onClick={() =>
                          setActiveStepIndex((prev) =>
                            Math.min(selectedTrack.lessons.length - 1, prev + 1)
                          )
                        }
                      >
                        <span>{ui.nextStepBtn}</span>
                        <ArrowRight size={14} aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          </section>
        );
      })()}
    </div>
  );
}
