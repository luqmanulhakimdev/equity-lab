import { useState } from 'react';
import { Image as ImageIcon } from 'lucide-react';
import type { GlossaryTerm } from '../data/learningData';
import type { AnalogyVisualScene } from '../data/glossaryDetailMeta';
import type { Locale } from '../i18n/LocaleContext';

interface GlossaryAnalogyCanvasProps {
  term: GlossaryTerm;
  scene: AnalogyVisualScene;
  locale: Locale;
}

const SCENE_BG: Record<AnalogyVisualScene, string> = {
  'market-pulse': '#EEF2FF',
  'order-matching': '#ECFDF5',
  'retail-flow': '#FFFBEB',
  'fundamental-scale': '#E0F2FE',
  'technical-wave': '#FDF2F8',
  'corporate-vault': '#F5F3FF',
};

export function GlossaryAnalogyCanvas({ term, scene, locale }: GlossaryAnalogyCanvasProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const assetBase = import.meta.env.BASE_URL || '/';
  const imageSrc = `${assetBase}assets/glossary/${term.id}.webp`;

  return (
    <div
      id={`glossary-analogy-visual-${term.id}`}
      className="modal-analogy-stage"
      style={{ background: SCENE_BG[scene] }}
    >
      {!imgFailed ? (
        <img
          src={imageSrc}
          alt={term.term}
          className="glossary-analogy-img"
          decoding="async"
          onError={() => setImgFailed(true)}
        />
      ) : (
        <div className="glossary-analogy-placeholder">
          <div className="glossary-analogy-placeholder__icon" aria-hidden="true">
            <ImageIcon size={24} />
          </div>
          <strong className="glossary-analogy-placeholder__term">{term.term}</strong>
          <span className="glossary-analogy-placeholder__hint mono">
            {locale === 'en'
              ? `Illustration slot: public/assets/glossary/${term.id}.webp`
              : `Slot ilustrasi: public/assets/glossary/${term.id}.webp`}
          </span>
        </div>
      )}
    </div>
  );
}
