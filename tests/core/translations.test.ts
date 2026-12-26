import { en } from '@/i18n/en';
import { fr } from '@/i18n/fr';

/** Lists every text with its path. TypeScript checks keys, but not list lengths or empty texts. */
function texts(value: unknown, path = ''): [string, string | null][] {
  if (typeof value === 'string' || value === null) return [[path, value]];
  return Object.entries(value as object).flatMap(([key, child]) => texts(child, `${path}.${key}`));
}

describe('translations', () => {
  it('have the same entries in both languages', () => {
    expect(texts(fr).map(([path]) => path)).toEqual(texts(en).map(([path]) => path));
  });

  it('have no empty text', () => {
    const empty = [...texts(en), ...texts(fr)].filter(([, text]) => text?.trim() === '');
    expect(empty).toEqual([]);
  });

  it('link only to https pages', () => {
    const sources = [...en.buyer.sources, ...fr.buyer.sources];
    expect(sources.every((source) => source.url.startsWith('https://'))).toBe(true);
  });
});
