import type { PetStatus } from '@/types/backend';

export type PetStatusFilter = PetStatus | 'all';

export type PaginationState = {
  currentPage: number;
  pageSize: number;
  totalPages: number;
  totalCount: number;
  hasNextPage: boolean;
  hasPrevPage: boolean;
};
