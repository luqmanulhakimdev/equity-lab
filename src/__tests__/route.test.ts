import { describe, expect, it } from 'vitest';
import { buildPath, parsePathname } from '../hooks/useRoute';

describe('useRoute: parsePathname & buildPath', () => {
  it('parses root and top-level views accurately', () => {
    expect(parsePathname('/')).toEqual({ view: 'dashboard', slug: null });
    expect(parsePathname('/market')).toEqual({ view: 'market', slug: null });
    expect(parsePathname('/market/')).toEqual({ view: 'market', slug: null });
    expect(parsePathname('/curriculum')).toEqual({ view: 'curriculum', slug: null });
    expect(parsePathname('/methods')).toEqual({ view: 'methods', slug: null });
    expect(parsePathname('/analysis-lab')).toEqual({ view: 'workbench', slug: null });
    expect(parsePathname('/workbench')).toEqual({ view: 'workbench', slug: null });
    expect(parsePathname('/glossary')).toEqual({ view: 'glossary', slug: null });
  });

  it('parses nested curriculum and methods slugs', () => {
    expect(parsePathname('/curriculum/track-foundations')).toEqual({
      view: 'curriculum',
      slug: 'track-foundations',
    });
    expect(parsePathname('/methods/value-investing')).toEqual({
      view: 'methods',
      slug: 'value-investing',
    });
    expect(parsePathname('/methods/dollar-cost-averaging/')).toEqual({
      view: 'methods',
      slug: 'dollar-cost-averaging',
    });
  });

  it('falls back to dashboard for unknown routes', () => {
    expect(parsePathname('/unknown-route')).toEqual({ view: 'dashboard', slug: null });
    expect(parsePathname('/foo/bar/baz')).toEqual({ view: 'dashboard', slug: null });
  });

  it('builds canonical paths for every view and slug', () => {
    expect(buildPath('dashboard')).toBe('/');
    expect(buildPath('market')).toBe('/market');
    expect(buildPath('curriculum')).toBe('/curriculum');
    expect(buildPath('curriculum', 'track-beginner-buying')).toBe(
      '/curriculum/track-beginner-buying'
    );
    expect(buildPath('methods')).toBe('/methods');
    expect(buildPath('methods', 'value-investing')).toBe('/methods/value-investing');
    expect(buildPath('workbench')).toBe('/analysis-lab');
    expect(buildPath('glossary')).toBe('/glossary');
    // Non-slug views ignore passed slugs
    expect(buildPath('glossary', 'ignored')).toBe('/glossary');
  });
});
