import { describe, expect, it } from 'vitest';
import { getLocalizedData, translateRiskLevel } from '../data/localizedData';
import { getGlossaryTermDetail } from '../data/glossaryDetailMeta';
import { getInvestorLegends } from '../data/legendsData';
import { getTechnicalReferenceData } from '../data/technicalData';
import { getUiStrings } from '../i18n/uiStrings';
import type { Locale } from '../i18n/LocaleContext';

const LOCALES: Locale[] = ['id', 'en'];

describe('Equity Lab bilingual content integrity', () => {
  it('has 85 unique glossary terms with complete deep-dive metadata in ID & EN', () => {
    const idData = getLocalizedData('id');
    const enData = getLocalizedData('en');

    expect(idData.glossaryTerms).toHaveLength(85);
    expect(enData.glossaryTerms).toHaveLength(85);

    const uniqueIds = new Set(idData.glossaryTerms.map((t) => t.id));
    expect(uniqueIds.size).toBe(85);

    // Ensure HSC has the exact corrected terminology
    const hscId = idData.glossaryTerms.find((t) => t.id === 'term-hsc');
    expect(hscId).toBeDefined();
    expect(hscId?.shortName?.toLowerCase()).toContain('high shareholding concentration');

    for (const locale of LOCALES) {
      const { glossaryTerms } = getLocalizedData(locale);
      for (const term of glossaryTerms) {
        expect(term.term.trim().length).toBeGreaterThan(0);
        expect(term.summary.trim().length).toBeGreaterThan(10);
        expect(term.example.trim().length).toBeGreaterThan(10);

        const detail = getGlossaryTermDetail(term, locale);
        expect(detail.professionalDeepDive.trim().length).toBeGreaterThan(20);
        expect(detail.pioneerOrOrigin.trim().length).toBeGreaterThan(10);
        expect(detail.analogyTitle.trim().length).toBeGreaterThan(3);
        expect(detail.analogyStory.trim().length).toBeGreaterThan(20);
      }
    }
  });

  it('has 5 curriculum courses with non-empty steps in ID & EN', () => {
    for (const locale of LOCALES) {
      const { learningTracks } = getLocalizedData(locale);
      expect(learningTracks.length).toBeGreaterThanOrEqual(5);

      const trackIds = new Set(learningTracks.map((t) => t.id));
      expect(trackIds.size).toBe(learningTracks.length);

      for (const track of learningTracks) {
        expect(track.lessons.length).toBeGreaterThanOrEqual(2);
        for (const lesson of track.lessons) {
          expect(lesson.title.trim().length).toBeGreaterThan(0);
          expect(lesson.plainExplanation.trim().length).toBeGreaterThan(10);
          expect(lesson.analogyTitle.trim().length).toBeGreaterThan(0);
          expect(lesson.storyAnalogy.trim().length).toBeGreaterThan(10);
        }
      }
    }
  });

  it('has 8 investment methods evenly split into 4 philosophy and 4 execution strategies', () => {
    for (const locale of LOCALES) {
      const { investmentMethods } = getLocalizedData(locale);
      expect(investmentMethods).toHaveLength(8);

      const philosophy = investmentMethods.filter((m) => m.group === 'philosophy');
      const execution = investmentMethods.filter((m) => m.group === 'execution');
      expect(philosophy).toHaveLength(4);
      expect(execution).toHaveLength(4);

      const slugs = new Set(investmentMethods.map((m) => m.slug));
      expect(slugs.size).toBe(8);

      for (const method of investmentMethods) {
        expect(method.pros.length).toBeGreaterThanOrEqual(2);
        expect(method.cons.length).toBeGreaterThanOrEqual(2);
        expect(method.tips.length).toBeGreaterThanOrEqual(2);
        expect(method.example.walkthrough.trim().length).toBeGreaterThan(20);
      }
    }
  });

  it('translates risk levels properly for both locales', () => {
    expect(translateRiskLevel('Rendah – Menengah', 'en')).toBe('Low – Medium');
    expect(translateRiskLevel('Menengah', 'en')).toBe('Medium');
    expect(translateRiskLevel('Menengah – Tinggi', 'en')).toBe('Medium – High');
    expect(translateRiskLevel('Menengah', 'id')).toBe('Menengah');
  });

  it('provides 6 legendary investors and 10 chart patterns + 10 technical terms in ID & EN', () => {
    for (const locale of LOCALES) {
      const legends = getInvestorLegends(locale);
      expect(legends).toHaveLength(6);
      for (const legend of legends) {
        expect(legend.avatarFile.endsWith('.webp')).toBe(true);
        expect(legend.quote.trim().length).toBeGreaterThan(10);
      }

      const tech = getTechnicalReferenceData(locale);
      expect(tech.chartPatterns).toHaveLength(10);
      expect(tech.technicalTerms).toHaveLength(10);
    }
  });

  it('maintains top-level UI string key parity between ID and EN', () => {
    const idKeys = Object.keys(getUiStrings('id')).sort();
    const enKeys = Object.keys(getUiStrings('en')).sort();
    expect(enKeys).toEqual(idKeys);
  });
});
