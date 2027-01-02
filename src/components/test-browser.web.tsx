import { Radius } from '@/constants/theme';
import { useBrowsingPage } from '@/hooks/use-browsing-page';

/** The web preview has no web view, so it shows the same pages in a closed-off frame. */
export function TestBrowser() {
  const { html } = useBrowsingPage();
  return (
    <iframe
      aria-hidden
      sandbox="allow-scripts"
      srcDoc={html}
      tabIndex={-1}
      style={{ border: 0, borderRadius: Radius.card, height: 320, pointerEvents: 'none' }}
    />
  );
}
