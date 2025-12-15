import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { PetCatalogWidget } from '@/components/widgets/pet-catalog/PetCatalogWidget';
import { AppConfig } from '@/config/AppConfig';
import { PET_CATALOG_CONFIG } from '@/config/petCatalog.config';
import { getPaginatedPets } from '@/services/petCatalog.service';

type HomePageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata(props: HomePageProps): Promise<Metadata> {
  const { locale } = await props.params;
  const t = await getTranslations({
    locale,
    namespace: 'Index',
  });

  return {
    title: t('meta-title'),
    description: t('meta-description'),
  };
}

export async function generateStaticParams() {
  return AppConfig.locales.map(locale => ({ locale }));
}

export default async function HomePage(props: HomePageProps) {
  const { locale } = await props.params;
  setRequestLocale(locale);

  // Ті самі дані використовуються далі в client action, тому сторінка й навігація поводяться однаково.
  const initialData = await getPaginatedPets({
    status: 'all',
    page: 1,
    pageSize: PET_CATALOG_CONFIG.DEFAULT_PAGE_SIZE,
  });

  return (
    <PetCatalogWidget initialPets={initialData} />
  );
}
