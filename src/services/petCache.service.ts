import type { Pet } from '@/types/backend';
import { PET_CATALOG_CONFIG } from '@/config/petCatalog.config';

type CachedPetsData = {
  pets: Pet[];
  lastFetched: number;
};

let cache: CachedPetsData | null = null;

export function getCachedData(): Pet[] | null {
  if (!cache) {
    return null;
  }

  const now = Date.now();
  const isValid = now - cache.lastFetched < PET_CATALOG_CONFIG.CACHE_TTL_MS;

  if (!isValid) {
    cache = null;
    return null;
  }

  return cache.pets;
}

export function setCachedData(pets: Pet[]): void {
  cache = {
    pets,
    lastFetched: Date.now(),
  };
}

export function invalidateCache(): void {
  cache = null;
}
