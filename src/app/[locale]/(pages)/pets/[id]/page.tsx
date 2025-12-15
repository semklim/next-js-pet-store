import type { Metadata } from 'next';
import type { Pet } from '@/types/backend';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { cache } from 'react';
import { petApi } from '@/api';
import { PetDetailWidget } from '@/components/widgets/pet-detail/PetDetailWidget';
import { AppConfig } from '@/config/AppConfig';
import { PET_STATUSES } from '@/config/petCatalog.config';
import { ApiError } from '@/types/backend/apiRequest.type';

export const revalidate = 3600; // Revalidate every 1 hour
// export const dynamicParams = true; // Allow on-demand generation for unknown IDs

type PetDetailPageProps = {
  params: Promise<{
    locale: string;
    id: string;
  }>;
};

// Обгортка cache() гарантує єдиний запит до API для сторінки та generateMetadata.
const fetchPetById = cache(async (petId: number) => petApi.getPetById(petId));

export async function generateStaticParams(): Promise<{ locale: string; id: string }[]> {
  try {
    const petsByStatus = await Promise.all(
      PET_STATUSES.map(status => petApi.findPetsByStatus(status)),
    );

    const uniqueIds = new Set<string>();

    petsByStatus
      .flat()
      // Беремо тільки 20 перших тварин
      // Це перша сторінка пагінації
      .slice(0, 20)
      .forEach((pet) => {
        if (pet?.id !== undefined && pet?.id !== null) {
          uniqueIds.add(String(pet.id));
        }
      });

    const ids = Array.from(uniqueIds);

    return ids.flatMap(id =>
      AppConfig.locales.map(locale => ({ locale, id })),
    );
  } catch {
    return [];
  }
}

export async function generateMetadata(
  props: PetDetailPageProps,
): Promise<Metadata> {
  const { locale, id } = await props.params;
  const t = await getTranslations({ locale, namespace: 'PetDetail' });

  const petId = Number.parseInt(id, 10);
  if (Number.isNaN(petId)) {
    return {
      title: t('not-found-title'),
    };
  }

  try {
    const pet = await fetchPetById(petId);
    const categorySuffix = pet.category?.name ? ` (${pet.category.name})` : '';

    return {
      title: t('meta-title', { name: pet.name }),
      description: t('meta-description', { name: pet.name, categorySuffix }),
    };
  } catch {
    return {
      title: t('not-found-title'),
    };
  }
}

export default async function PetDetailPage(props: PetDetailPageProps) {
  const { locale, id } = await props.params;
  setRequestLocale(locale);

  // Без валідного числового ID Next.js має віддати 404, інакше ISR кешуватиме “биту” сторінку.
  const petId = Number.parseInt(id, 10);
  if (Number.isNaN(petId)) {
    notFound();
  }

  let pet: Pet;
  try {
    pet = await fetchPetById(petId);

    if (!pet) {
      notFound();
    }
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) {
      notFound();
    }

    throw error;
  }
  return <PetDetailWidget pet={pet} />;
}
