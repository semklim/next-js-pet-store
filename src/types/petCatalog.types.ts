import type { Pet, PetStatus } from '@/types/backend';

export type PetStatusFilter = PetStatus | 'all';

export type PaginationState = {
  currentPage: number;
  pageSize: number;
  totalPages: number;
  totalCount: number;
  hasNextPage: boolean;
  hasPrevPage: boolean;
};

export type PetFilters = {
  status: PetStatusFilter;
  page: number;
  pageSize: number;
};

export type PaginatedPetsResult = {
  pets: Pet[];
  totalCount: number;
  pageCount: number;
  currentPage: number;
  hasNextPage: boolean;
  hasPrevPage: boolean;
};
