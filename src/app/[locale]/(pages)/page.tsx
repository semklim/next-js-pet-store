import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { getPaginatedPetsAction } from '@/app/actions/pet.actions';
import { PetCatalogWidget } from '@/components/widgets/pet-catalog/PetCatalogWidget';
import { AppConfig } from '@/config/AppConfig';

export const revalidate = 300;
export const dynamic = 'force-static';
export const dynamicParams = true;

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
    title: t('meta_title'),
    description: t('meta_description'),
  };
}

export async function generateStaticParams() {
  return AppConfig.locales.map(locale => ({ locale }));
}

export default async function HomePage(props: HomePageProps) {
  const { locale } = await props.params;
  setRequestLocale(locale);

  const initialData = await getPaginatedPetsAction({
    status: 'all',
    page: 1,
    pageSize: 20,
  });

  return (
    <PetCatalogWidget initialPets={initialData} />
  );
}
