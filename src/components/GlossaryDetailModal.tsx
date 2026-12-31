import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  Lightbulb,
  Sparkles,
  X,
} from 'lucide-react';
import type { GlossaryTerm } from '../data/learningData';
import { getGlossaryTermDetail } from '../data/glossaryDetailMeta';
import type { Locale } from '../i18n/LocaleContext';
import { getUiStrings } from '../i18n/uiStrings';
import { GlossaryAnalogyCanvas } from './GlossaryAnalogyCanvas';

interface GlossaryDetailModalProps {
  term: GlossaryTerm;
  locale: Locale;
  hasPrev: boolean;
  hasNext: boolean;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export function GlossaryDetailModal({
  term,
  locale,
  hasPrev,
  hasNext,
  onClose,
  onPrev,
  onNext,
}: GlossaryDetailModalProps) {
  const ui = getUiStrings(locale).glossary;
  const detail = getGlossaryTermDetail(term, locale);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft' && hasPrev) onPrev();
      if (e.key === 'ArrowRight' && hasNext) onNext();
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [onClose, onPrev, onNext, hasPrev, hasNext]);

  return createPortal(
    <div
      id="glossary-detail-modal-backdrop"
      className="glossary-modal-backdrop"
      role="presentation"
      onClick={onClose}
    >
      <div
        id="glossary-detail-modal"
        className="glossary-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="glossary-modal-title"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="glossary-modal__header">
          <div>
            <div className="glossary-modal__badges">
              <span className="pill pill--neutral">{ui.categories[term.category]}</span>
              {term.riskTag === 'Waspada Risiko' && (
                <span className="pill pill--bearish">
                  <AlertTriangle size={12} aria-hidden="true" />
                  {ui.riskTags['Waspada Risiko']}
                </span>
              )}
              {term.riskTag === 'Populer Pemula' && (
                <span className="pill pill--primary">
                  <Sparkles size={12} aria-hidden="true" />
                  {ui.riskTags['Populer Pemula']}
                </span>
              )}
              {term.riskTag === 'Strategi' && (
                <span className="pill pill--bullish">{ui.riskTags.Strategi}</span>
              )}
            </div>
            <h2 id="glossary-modal-title" className="glossary-modal__title">
              {term.term}
            </h2>
            {term.shortName && <p className="glossary-modal__alias">{term.shortName}</p>}
          </div>

          <button
            id="btn-close-glossary-modal"
            type="button"
            className="glossary-modal__close"
            aria-label={ui.modalCloseAria}
            onClick={onClose}
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        <div className="glossary-modal__body">
          {/* Illustration Slot (Nano Banana ready) */}
          <GlossaryAnalogyCanvas
            key={term.id}
            term={term}
            scene={detail.visualScene}
            locale={locale}
          />

          <div className="glossary-modal-columns">
            {/* Left Column: Professional Deep-Dive + Pioneer */}
            <div className="glossary-modal-col">
              <div id="glossary-modal-deep-dive" className="glossary-modal-block">
                <h3 className="glossary-modal-block__head">
                  <BookOpen size={15} color="#4f46e5" aria-hidden="true" />
                  <span>{ui.modalDeepDiveHeading}</span>
                </h3>
                <p className="glossary-modal-block__lead">{term.summary}</p>
                <p className="glossary-modal-block__text">{detail.professionalDeepDive}</p>
              </div>

              <div id="glossary-modal-pioneer" className="glossary-modal-pioneer">
                <h3 className="glossary-modal-block__head">
                  <Award size={15} color="#059669" aria-hidden="true" />
                  <span>{ui.modalPioneerHeading}</span>
                </h3>
                <p>{detail.pioneerOrOrigin}</p>
              </div>
            </div>

            {/* Right Column: Analogy + Concrete IDX Example */}
            <div className="glossary-modal-col">
              <div id="glossary-modal-analogy" className="lesson-analogy-box">
                <div className="lesson-analogy-box__head">
                  <Lightbulb size={16} color="#d97706" aria-hidden="true" />
                  <h3>{detail.analogyTitle}</h3>
                </div>
                <p>{detail.analogyStory}</p>
              </div>

              <div id="glossary-modal-example" className="term-card__example" style={{ marginTop: 0 }}>
                <strong>{ui.examplePrefix}</strong>
                {term.example}
              </div>
            </div>
          </div>
        </div>

        <div className="glossary-modal__footer">
          <button
            id="btn-modal-prev-term"
            type="button"
            className="btn btn--sm"
            disabled={!hasPrev}
            onClick={onPrev}
          >
            <ArrowLeft size={14} aria-hidden="true" />
            <span>{ui.modalPrevBtn}</span>
          </button>

          <button
            id="btn-modal-next-term"
            type="button"
            className="btn btn--primary btn--sm"
            disabled={!hasNext}
            onClick={onNext}
          >
            <span>{ui.modalNextBtn}</span>
            <ArrowRight size={14} aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
}
