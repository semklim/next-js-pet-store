'use server';

import type { Pet, PetStatus } from '@/types/backend';
import { petApi } from '@/api';
import { mergeAndProcessPets } from '@/services/petDataProcessor.service';

export type PetStatusFilter = PetStatus | 'all';

export type PaginatedPetsResult = {
  pets: Pet[];
  totalCount: number;
  pageCount: number;
  currentPage: number;
  hasNextPage: boolean;
  hasPrevPage: boolean;
};

export type PetFilters = {
  status: PetStatusFilter;
  page: number;
  pageSize: number;
};

/**
 * Fetches all pets from all statuses and processes them
 * Relies on Next.js fetch cache (configured in petApi.findPetsByStatus)
 */
async function fetchAllPetsAction(): Promise<Pet[]> {
  const [available, pending, sold] = await Promise.all([
    petApi.findPetsByStatus('available'),
    petApi.findPetsByStatus('pending'),
    petApi.findPetsByStatus('sold'),
  ]);

  return mergeAndProcessPets([available, pending, sold]);
}

export async function getPaginatedPetsAction({ status, page, pageSize }: PetFilters): Promise<PaginatedPetsResult> {
  const allPets = await fetchAllPetsAction();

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
