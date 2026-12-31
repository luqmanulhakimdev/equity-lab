import { existsSync, statSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { getLocalizedData } from '../data/localizedData';
import { getInvestorLegends } from '../data/legendsData';

const PUBLIC_ASSETS_DIR = resolve(process.cwd(), 'public/assets');

describe('Static public/assets WebP & SVG integrity', () => {
  it('has a valid WebP illustration for every single glossary term (85/85)', () => {
    const { glossaryTerms } = getLocalizedData('id');
    const missing: string[] = [];

    for (const term of glossaryTerms) {
      const filePath = resolve(PUBLIC_ASSETS_DIR, 'glossary', `${term.id}.webp`);
      if (!existsSync(filePath) || statSync(filePath).size === 0) {
        missing.push(`${term.id}.webp`);
      }
    }

    expect(missing).toEqual([]);
  });

  it('has a valid WebP portrait for every legendary investor (6/6)', () => {
    const legends = getInvestorLegends('id');
    const missing: string[] = [];

    for (const legend of legends) {
      const filePath = resolve(PUBLIC_ASSETS_DIR, 'legends', legend.avatarFile);
      if (!existsSync(filePath) || statSync(filePath).size === 0) {
        missing.push(legend.avatarFile);
      }
    }

    expect(missing).toEqual([]);
  });

  it('has the SVG brand icon present', () => {
    const iconPath = resolve(PUBLIC_ASSETS_DIR, 'equity-lab-icon.svg');
    expect(existsSync(iconPath)).toBe(true);
    expect(statSync(iconPath).size).toBeGreaterThan(0);
  });
});
