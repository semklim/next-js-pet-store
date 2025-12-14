'use client';

import type { PaginatedPetsResult } from '@/app/actions/pet.actions';
import { EmptyState } from '@/components/shared/empty-state/EmptyState';
import { GridLayout } from '@/components/shared/GridLayout';
import { Pagination } from '@/components/shared/pagination/Pagination';
import { PetCard } from './components/PetCard';
import { PetFilters } from './components/PetFilters';
import { usePetCatalog } from './hooks/usePetCatalog';

type PetCatalogWidgetProps = {
  initialPets: PaginatedPetsResult;
};

export function PetCatalogWidget({ initialPets }: PetCatalogWidgetProps) {
  const {
    pets,
    isPending,
    isEmpty,
    selectedStatus,
    setSelectedStatus,
    pagination,
    goToPage,
    goToNextPage,
    goToPrevPage,
  } = usePetCatalog(initialPets);

  return (
    <div className="container mx-auto space-y-8">
      <div>
        <h1 className="text-4xl font-bold tracking-tight">Pet Catalog</h1>
        <p className="mt-2 text-lg text-muted-foreground">
          Browse our collection of amazing pets
          {isPending && ' (updating...)'}
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-[280px_1fr]">
        <aside>
          <div className="lg:sticky lg:top-20">
            <PetFilters
              selectedStatus={selectedStatus}
              onStatusChange={setSelectedStatus}
              resultsCount={pagination.totalCount}
            />
          </div>
        </aside>

        <main className="space-y-6">
          {isPending
            ? (
                <div className="flex items-center justify-center py-12">
                  <div className="text-center">
                    <div
                      className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-current border-r-transparent align-[-0.125em] motion-reduce:animate-[spin_1.5s_linear_infinite]"
                      role="status"
                    >
                      <span className="sr-only">
                        Loading...
                      </span>
                    </div>
                    <p className="mt-4 text-sm text-muted-foreground">Loading pets...</p>
                  </div>
                </div>
              )
            : isEmpty
              ? (
                  <EmptyState
                    title="No pets found"
                    description="Try selecting a different status filter"
                    icon={(
                      <svg
                        className="h-12 w-12"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M12 12h.01M12 12h.01M12 12h.01M12 12h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                    )}
                  />
                )
              : (
                  <>
                    <GridLayout>
                      {pets.map((pet, index) => (
                        <PetCard key={pet.id ?? index} pet={pet} />
                      ))}
                    </GridLayout>

                    {pagination.totalPages > 1 && (
                      <Pagination
                        pagination={pagination}
                        onPageChange={goToPage}
                        onNextPage={goToNextPage}
                        onPrevPage={goToPrevPage}
                        isPending={isPending}
                      />
                    )}
                  </>
                )}
        </main>
      </div>
    </div>
  );
}
