import type { Locale } from '../i18n/LocaleContext';
import {
  EQUITY_INTRO_PILLARS,
  FUNDAMENTAL_RATIOS,
  GLOSSARY_TERMS,
  INVESTMENT_BENEFITS,
  INVESTMENT_METHODS,
  LEARNING_TRACKS,
  MARKET_MECHANICS,
  ONBOARDING_ROADMAP,
  TECHNICAL_SERIES,
} from './learningData';
import {
  EQUITY_INTRO_PILLARS_EN,
  FUNDAMENTAL_RATIOS_EN,
  GLOSSARY_TERMS_EN,
  INVESTMENT_BENEFITS_EN,
  INVESTMENT_METHODS_EN,
  LEARNING_TRACKS_EN,
  MARKET_MECHANICS_EN,
  ONBOARDING_ROADMAP_EN,
  TECHNICAL_SERIES_EN,
} from './learningDataEn';

export function getLocalizedData(locale: Locale) {
  if (locale === 'en') {
    return {
      equityIntroPillars: EQUITY_INTRO_PILLARS_EN,
      investmentBenefits: INVESTMENT_BENEFITS_EN,
      onboardingRoadmap: ONBOARDING_ROADMAP_EN,
      fundamentalRatios: FUNDAMENTAL_RATIOS_EN,
      marketMechanics: MARKET_MECHANICS_EN,
      technicalSeries: TECHNICAL_SERIES_EN,
      learningTracks: LEARNING_TRACKS_EN,
      investmentMethods: INVESTMENT_METHODS_EN,
      glossaryTerms: GLOSSARY_TERMS_EN,
    };
  }

  return {
    equityIntroPillars: EQUITY_INTRO_PILLARS,
    investmentBenefits: INVESTMENT_BENEFITS,
    onboardingRoadmap: ONBOARDING_ROADMAP,
    fundamentalRatios: FUNDAMENTAL_RATIOS,
    marketMechanics: MARKET_MECHANICS,
    technicalSeries: TECHNICAL_SERIES,
    learningTracks: LEARNING_TRACKS,
    investmentMethods: INVESTMENT_METHODS,
    glossaryTerms: GLOSSARY_TERMS,
  };
}

export function translateRiskLevel(riskLevel: string, locale: Locale): string {
  if (locale === 'id') return riskLevel;
  switch (riskLevel) {
    case 'Rendah':
      return 'Low';
    case 'Rendah – Menengah':
      return 'Low – Medium';
    case 'Menengah':
      return 'Medium';
    case 'Menengah – Tinggi':
      return 'Medium – High';
    case 'Sangat Tinggi':
      return 'Very High';
    default:
      return riskLevel;
  }
}
