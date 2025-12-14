import type { PaginationState, PetStatusFilter } from '../types/petCatalog.types';
import type { PaginatedPetsResult } from '@/app/actions/pet.actions';
import type { Pet } from '@/types/backend';
import { useCallback, useState, useTransition } from 'react';
import { getPaginatedPetsAction } from '@/app/actions/pet.actions';
import { PET_CATALOG_CONFIG } from '@/config/petCatalog.config';

export function usePetCatalog(initialPets: PaginatedPetsResult) {
  const [pets, setPets] = useState<Pet[]>(initialPets.pets);
  const [isPending, startTransition] = useTransition();
  const [selectedStatus, setSelectedStatus] = useState<PetStatusFilter>('all');
  const [pagination, setPagination] = useState<PaginationState>({
    currentPage: initialPets.currentPage,
    pageSize: PET_CATALOG_CONFIG.DEFAULT_PAGE_SIZE,
    totalPages: initialPets.pageCount,
    totalCount: initialPets.totalCount,
    hasNextPage: initialPets.hasNextPage,
    hasPrevPage: initialPets.hasPrevPage,
  });

  const fetchPets = useCallback((status: PetStatusFilter, page: number) => {
    startTransition(async () => {
      const result = await getPaginatedPetsAction({
        status,
        page,
        pageSize: PET_CATALOG_CONFIG.DEFAULT_PAGE_SIZE,
      });

      setPets(result.pets);
      setPagination({
        currentPage: result.currentPage,
        pageSize: PET_CATALOG_CONFIG.DEFAULT_PAGE_SIZE,
        totalPages: result.pageCount,
        totalCount: result.totalCount,
        hasNextPage: result.hasNextPage,
        hasPrevPage: result.hasPrevPage,
      });
    });
  }, []);

  const handleStatusChange = useCallback((status: PetStatusFilter) => {
    setSelectedStatus(status);
    fetchPets(status, 1);
  }, [fetchPets]);

  const goToPage = useCallback((page: number) => {
    fetchPets(selectedStatus, page);
  }, [fetchPets, selectedStatus]);

  const goToNextPage = useCallback(() => {
    if (pagination.hasNextPage) {
      goToPage(pagination.currentPage + 1);
    }
  }, [pagination, goToPage]);

  const goToPrevPage = useCallback(() => {
    if (pagination.hasPrevPage) {
      goToPage(pagination.currentPage - 1);
    }
  }, [pagination, goToPage]);

  return {
    pets,
    isPending,
    isEmpty: pets.length === 0,
    selectedStatus,
    setSelectedStatus: handleStatusChange,
    pagination,
    goToPage,
    goToNextPage,
    goToPrevPage,
  };
}
