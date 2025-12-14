'use server';

import type { Pet, PetStatus } from '@/types/backend';
import { petApi } from '@/api';
import { getCachedData, invalidateCache, setCachedData } from '@/services/petCache.service';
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

async function fetchAllPetsAction(): Promise<Pet[]> {
  const cached = getCachedData();
  if (cached) {
    return cached;
  }

  const [available, pending, sold] = await Promise.all([
    petApi.findPetsByStatus('available'),
    petApi.findPetsByStatus('pending'),
    petApi.findPetsByStatus('sold'),
  ]);

  const processed = mergeAndProcessPets([available, pending, sold]);

  setCachedData(processed);

  return processed;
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

export async function invalidatePetsCacheAction(): Promise<void> {
  invalidateCache();
}
