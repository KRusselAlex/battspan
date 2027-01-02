/**
 * The pages of the Browsing test. They are complete web pages made here, so the test needs no
 * internet and gives the same load every time. Changing them makes older results incomparable.
 */
export const PAGE_COUNT = 6;
/** How long each page stays: loading, scrolling down, then a moment of rest. */
export const PAGE_TIME = 20_000;
const SCROLL_TIME = 14_000;
const SECTIONS = 14;
const COLOURS = ['#17607a', '#3fa37c', '#bee0ea', '#e8b04a', '#0e1011'];
const WORDS =
  'lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua enim ad minim veniam quis nostrud exercitation ullamco laboris nisi aliquip ex ea commodo consequat'.split(
    ' ',
  );

/** Always gives the same numbers for the same page, from 0 up to `limit`, without `limit`. */
function numbers(page: number) {
  let state = page + 1;
  return (limit: number) => {
    state = (state * 48271) % 2147483647;
    return state % limit;
  };
}

/** No page can load anything: the policy blocks every address, and only allows what is inside. */
export function browsingPage(page: number): string {
  const next = numbers(page % PAGE_COUNT);
  const text = (length: number) => {
    const words = Array.from({ length }, () => WORDS[next(WORDS.length)]).join(' ');
    return `${words[0].toUpperCase()}${words.slice(1)}.`;
  };
  const picture = () => {
    const shapes = Array.from(
      { length: 60 },
      () =>
        `<circle cx="${next(640)}" cy="${next(360)}" r="${8 + next(60)}" fill="${COLOURS[next(COLOURS.length)]}" opacity="0.6"/>`,
    );
    return `<svg viewBox="0 0 640 360">${shapes.join('')}</svg>`;
  };
  const table = () => {
    const rows = Array.from(
      { length: 6 },
      () => `<tr><td>${text(2)}</td><td>${next(1000)}</td><td>${next(1000)}</td></tr>`,
    );
    return `<table>${rows.join('')}</table>`;
  };
  const sections = Array.from(
    { length: SECTIONS },
    (_, index) =>
      `<h2>${text(4)}</h2>${index % 2 === 0 ? picture() : table()}<p>${text(60)}</p><p>${text(45)}</p>`,
  );

  return `<!DOCTYPE html><html><head><meta charset="utf-8">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; script-src 'unsafe-inline'">
<meta name="viewport" content="width=device-width, initial-scale=1">
<style>
body { background: #fff; color: #17191a; font: 16px/1.5 -apple-system, sans-serif; margin: 0; padding: 16px; }
svg { background: #e6eaec; border-radius: 12px; box-shadow: 0 2px 8px #0003; display: block; width: 100%; }
table { border-collapse: collapse; width: 100%; }
td { border-bottom: 1px solid #ccd3d6; padding: 6px; }
</style></head><body><h1>${text(5)}</h1>${sections.join('')}
<script>
const start = performance.now();
requestAnimationFrame(function scroll(now) {
  const part = Math.min(1, Math.max(0, now - start) / ${SCROLL_TIME});
  window.scrollTo(0, part * (document.documentElement.scrollHeight - window.innerHeight));
  if (part < 1) requestAnimationFrame(scroll);
});
</script></body></html>`;
}
