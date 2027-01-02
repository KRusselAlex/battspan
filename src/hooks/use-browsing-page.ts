import { useEffect, useState } from 'react';

import { browsingPage, PAGE_TIME } from '@/core/battery/browsing-pages';

/** The web page to show now. `skip` moves on at once, for example after a page crashed. */
export function useBrowsingPage(): { html: string; skip: () => void } {
  const [page, setPage] = useState(0);
  const skip = () => setPage((current) => current + 1);

  useEffect(() => {
    const timer = setTimeout(() => setPage(page + 1), PAGE_TIME);
    return () => clearTimeout(timer);
  }, [page]);

  return { html: browsingPage(page), skip };
}
