'use server';

import type { Pet } from '@/types/backend';
import type {
  PaginatedPetsResult,
  PetFilters,
} from '@/types/petCatalog.types';
import { fetchAllPets, getPaginatedPets } from '@/services/petCatalog.service';

export type {
  PaginatedPetsResult,
  PetFilters,
  PetStatusFilter,
} from '@/types/petCatalog.types';

/**
 * Fetches all pets from all statuses and processes them
 * Relies on Next.js fetch cache (configured in petApi.findPetsByStatus)
 */
export async function fetchAllPetsAction(): Promise<Pet[]> {
  return fetchAllPets();
}

export async function getPaginatedPetsAction({ status, page, pageSize }: PetFilters): Promise<PaginatedPetsResult> {
  return getPaginatedPets({ status, page, pageSize });
}
