import { en } from '@/i18n/en';
import { fr } from '@/i18n/fr';

const SAMPLES: Record<string, unknown[]> = {
  '.battery.rate': [{ low: 4.2, high: 5.1 }],
  '.gap.range': [{ low: 70, high: 79 }],
};

/** Lists every text with its path. TypeScript checks keys, but not list lengths or empty texts. */
function texts(value: unknown, path = ''): [string, string | null][] {
  if (typeof value === 'function') return [[path, String(value(...SAMPLES[path] ?? [89, 40]))]];
  if (typeof value === 'string' || value === null) return [[path, value]];
  return Object.entries(value as object).flatMap(([key, child]) => texts(child, `${path}.${key}`));
}

describe('translations', () => {
  it('have the same entries in both languages', () => {
    expect(texts(fr).map(([path]) => path)).toEqual(texts(en).map(([path]) => path));
  });

  it('round a rate outwards and use the local decimal mark', () => {
    expect(en.battery.rate({ low: 4.92, high: 5.08 })).toBe('4.5–5.5% per hour');
    expect(fr.battery.rate({ low: 4.92, high: 5.08 })).toBe('4,5–5,5\u00a0% par heure');
  });

  it('have no empty text', () => {
    const empty = [...texts(en), ...texts(fr)].filter(([, text]) => text?.trim() === '');
    expect(empty).toEqual([]);
  });

  it('list one icon-matched link per entry, in the same order', () => {
    expect(fr.online.links.map((link) => link.detail)).toEqual(
      en.online.links.map((link) => link.detail),
    );
  });

  it('link only to https pages', () => {
    const sources = [en, fr].flatMap((language) => [
      ...language.buyer.sources,
      ...language.online.links,
      language.online.scam,
      language.tips.source,
    ]);
    expect(sources.every((source) => source.url.startsWith('https://'))).toBe(true);
  });
});
