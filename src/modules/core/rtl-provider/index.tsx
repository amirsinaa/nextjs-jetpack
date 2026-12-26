'use client';

import { LocaleProvider } from '@chakra-ui/react';

import type { RtlProviderProps } from '@/modules/core/rtl-provider/types/rtl-provider-props';

export function RtlProvider({ locale, children }: RtlProviderProps) {
  return <LocaleProvider locale={locale}>{children}</LocaleProvider>;
}
