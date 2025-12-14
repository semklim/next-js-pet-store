import type { PetStatus } from '@/types/backend';

export const PET_CATALOG_CONFIG = {
  CACHE_TTL_MS: 5 * 60 * 1000, // 5 minutes
  DEFAULT_PAGE_SIZE: 20,
  PLACEHOLDER_IMAGE: '/images/pet-placeholder.webp',
  IMAGE_URL_PATTERN: /^https?:\/\/\S+\.(jpg|jpeg|png|gif|webp)(\?.*)?$/i,
} as const;

export const PET_STATUSES: PetStatus[] = ['available', 'pending', 'sold'];
