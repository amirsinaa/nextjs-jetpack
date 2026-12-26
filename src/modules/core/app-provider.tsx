'use client';

import { QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { type ReactNode, Suspense, useState } from 'react';

import { EmotionRegistry } from '@/modules/core/components/emotion-registry';
import { RouteProgress } from '@/modules/core/components/route-progress';
import { buildQueryClient } from '@/modules/core/query-client-builder';
import { RtlProvider } from '@/modules/core/rtl-provider';

type AppProviderProps = {
  locale: string;
  children: ReactNode;
};

export function AppProvider({ locale, children }: AppProviderProps) {
  const [queryClient] = useState(buildQueryClient);

  return (
    <QueryClientProvider client={queryClient}>
      <EmotionRegistry>
        <RtlProvider locale={locale}>
          <Suspense>
            <RouteProgress />
          </Suspense>
          {children}
        </RtlProvider>
      </EmotionRegistry>
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  );
}
