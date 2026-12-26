import type { NextConfig } from 'next';
import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin('./src/modules/core/i18n/request.ts');

const nextConfig: NextConfig = {
  experimental: {
    optimisticRouting: false,
  },
};

export default withNextIntl(nextConfig);
