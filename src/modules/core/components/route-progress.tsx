'use client';

import { usePathname, useSearchParams } from 'next/navigation';
import NProgress from 'nprogress';
import { useEffect } from 'react';

export function RouteProgress() {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  // biome-ignore lint/correctness/useExhaustiveDependencies: a URL change is what marks the transition as finished
  useEffect(() => {
    NProgress.done();
  }, [pathname, searchParams]);

  return null;
}
