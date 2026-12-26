import { QueryClient } from '@tanstack/react-query';

const DEFAULT_STALE_TIME = 10_000;

export function buildQueryClient() {
  return new QueryClient({
    defaultOptions: {
      queries: {
        staleTime:
          Number(process.env.NEXT_PUBLIC_GLOBAL_STALE_TIME) ||
          DEFAULT_STALE_TIME,
      },
    },
  });
}
