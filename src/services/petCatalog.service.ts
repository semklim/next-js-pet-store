'use server';

import type { Pet } from '@/types/backend';
import type {
  PaginatedPetsResult,
  PetFilters,
} from '@/types/petCatalog.types';
import { petApi } from '@/api';
import { PET_STATUSES } from '@/config/petCatalog.config';
import { mergeAndProcessPets } from '@/services/petDataProcessor.service';

// Сервіс акумулює всі звернення каталогу, щоб уникнути розбігу логіки між сторінками та server actions.

export async function fetchAllPets(): Promise<Pet[]> {
  // Три запити виконуються паралельно й кешуються за operationId, тому їх сміливо можна викликати під час ISR/SSG.
  const petsByStatus = await Promise.all(
    PET_STATUSES.map(status => petApi.findPetsByStatus(status)),
  );

  return mergeAndProcessPets(petsByStatus);
}

export async function getPaginatedPets({
  status,
  page,
  pageSize,
}: PetFilters): Promise<PaginatedPetsResult> {
  // Працюємо з уже нормалізованою вибіркою — так пагінація і фільтри збігаються в усіх місцях використання.
  const allPets = await fetchAllPets();

  const filtered = status === 'all'
    ? allPets
    : allPets.filter(pet => pet.status === status);

  const totalCount = filtered.length;
  const pageCount = Math.ceil(totalCount / pageSize);
  const currentPage = Math.max(1, Math.min(page, pageCount || 1));

  const startIndex = (currentPage - 1) * pageSize;
  const pets = filtered.slice(startIndex, startIndex + pageSize);

  return {
    pets,
    totalCount,
    pageCount,
    currentPage,
    hasNextPage: currentPage < pageCount,
    hasPrevPage: currentPage > 1,
  };
}
