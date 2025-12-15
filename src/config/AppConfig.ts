import type { LocalePrefixMode } from 'next-intl/routing';

const localePrefix: LocalePrefixMode = 'as-needed';

export const AppConfig = {
  name: 'PetStore',
  locales: ['en', 'uk'],
  defaultLocale: 'uk',
  localePrefix,
};
