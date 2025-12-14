import type { Metadata } from 'next';
import type { Pet } from '@/types/backend';
import { setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { cache } from 'react';
import { petApi } from '@/api';
import { PetDetailWidget } from '@/components/widgets/pet-detail/PetDetailWidget';
import { PET_STATUSES } from '@/config/petCatalog.config';
import { ApiError } from '@/types/backend/apiRequest.type';

export const revalidate = 3600; // Revalidate every 1 hour
export const dynamicParams = true; // Allow on-demand generation for unknown IDs

type PetDetailPageProps = {
  params: Promise<{
    locale: string;
    id: string;
  }>;
};

// Обгортка cache() гарантує єдиний запит до API для сторінки та generateMetadata.
const fetchPetById = cache(async (petId: number) => petApi.getPetById(petId));

export async function generateStaticParams(): Promise<{ id: string }[]> {
  try {
    // Будуємо список ID наперед із кешованих статусів, щоб страва використовувала ISR без server actions.
    const petsByStatus = await Promise.all(
      PET_STATUSES.map(status => petApi.findPetsByStatus(status)),
    );

    const uniqueIds = new Set<string>();

    petsByStatus
      .flat()
      // Беремо тільки 100 перших тварин, щоб не перевантажувати пам'ять
      // Це періші 5 сторінок пагінації
      .slice(0, 100)
      .forEach((pet) => {
        if (pet.id !== undefined) {
          uniqueIds.add(String(pet.id));
        }
      });

    return Array.from(uniqueIds).map(id => ({ id }));
  } catch {
    return [];
  }
}

export async function generateMetadata(
  props: PetDetailPageProps,
): Promise<Metadata> {
  const { id } = await props.params;

  const petId = Number.parseInt(id, 10);
  if (Number.isNaN(petId)) {
    return {
      title: 'Pet Not Found',
    };
  }

  try {
    const pet = await fetchPetById(petId);

    return {
      title: `${pet.name} - Pet Store`,
      description: `View details for ${pet.name}${pet.category?.name ? ` - ${pet.category.name}` : ''}`,
    };
  } catch {
    return {
      title: 'Pet Not Found',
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
