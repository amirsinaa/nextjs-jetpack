import { getMessages } from '@/modules/core/i18n/messages';
import { routing } from '@/modules/core/i18n/routing';

const collectKeys = (messages: Record<string, Record<string, string>>) =>
  Object.entries(messages)
    .flatMap(([namespace, entries]) =>
      Object.keys(entries).map((key) => `${namespace}.${key}`),
    )
    .sort();

describe('locale messages', () => {
  it.each(routing.locales)(
    'defines the same keys in %s as in the default locale',
    async (locale) => {
      const expected = collectKeys(await getMessages(routing.defaultLocale));

      expect(collectKeys(await getMessages(locale))).toEqual(expected);
    },
  );
});
