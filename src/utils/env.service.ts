export const EnvService = {
  isNode: () => typeof window === 'undefined',
  isBrowser: () => typeof window !== 'undefined',
  isDev: () => process.env.NODE_ENV === 'development',
  isProd: () => process.env.NODE_ENV === 'production',
};
