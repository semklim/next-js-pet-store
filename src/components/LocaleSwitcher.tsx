'use client';

import type { ChangeEventHandler } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { usePathname, useRouter } from '@/libs/I18nNavigation';
import { routing } from '@/libs/I18nRouting';

export const LocaleSwitcher = () => {
  const pathname = usePathname();
  const router = useRouter();
  const locale = useLocale();
  const t = useTranslations('LocaleSwitcher');

  const handleChange: ChangeEventHandler<HTMLSelectElement> = (event) => {
    router.replace(pathname, { locale: event.target.value });
  };

  return (
    <select
      defaultValue={locale}
      onChange={handleChange}
      className="border border-gray-300 font-medium focus:outline-hidden focus-visible:ring-3"
      aria-label={t('aria-label')}
    >
      {routing.locales.map(elt => (
        <option key={elt} value={elt}>
          {elt === 'en' ? t('locale-en') : t('locale-uk')}
        </option>
      ))}
    </select>
  );
};
