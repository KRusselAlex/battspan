import { browsingPage, PAGE_COUNT } from '@/core/battery/browsing-pages';

const pages = Array.from({ length: PAGE_COUNT }, (_, page) => browsingPage(page));

describe('browsing test pages', () => {
  it('are always the same, different from each other, and repeat', () => {
    expect(browsingPage(0)).toBe(pages[0]);
    expect(browsingPage(PAGE_COUNT)).toBe(pages[0]);
    expect(new Set(pages).size).toBe(PAGE_COUNT);
  });

  it.each(pages.map((html, page) => [page, html]))('page %i contacts nothing', (_, html) => {
    expect(html).toContain("default-src 'none'");
    expect(html).not.toMatch(/https?:|\/\/\w|url\(|\ssrc=|href=|fetch|@import/);
  });
});
