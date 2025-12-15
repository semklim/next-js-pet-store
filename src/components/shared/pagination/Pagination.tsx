import type { PaginationState } from '@/types/petCatalog.types';
import { useTranslations } from 'next-intl';
import { Button } from '@/components/ui/shadcn/button';

type PaginationProps = {
  pagination: PaginationState;
  onPageChange: (page: number) => void;
  onNextPage: () => void;
  onPrevPage: () => void;
  isPending?: boolean;
};

export function Pagination({
  pagination,
  onPageChange,
  onNextPage,
  onPrevPage,
  isPending = false,
}: PaginationProps) {
  const t = useTranslations('Pagination');

  const getPageNumbers = () => {
    const { currentPage, totalPages } = pagination;
    const pages: (number | 'ellipsis')[] = [];

    if (totalPages <= 7) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      pages.push(1);
      if (currentPage > 3) {
        pages.push('ellipsis');
      }

      for (let i = Math.max(2, currentPage - 1); i <= Math.min(totalPages - 1, currentPage + 1); i++) {
        pages.push(i);
      }

      if (currentPage < totalPages - 2) {
        pages.push('ellipsis');
      }
      pages.push(totalPages);
    }

    return pages;
  };

  return (
    <div className="flex items-center justify-center gap-4 md:justify-between">
      <div className="hidden text-sm text-muted-foreground md:block">
        {t('page-summary', {
          currentPage: pagination.currentPage,
          totalPages: pagination.totalPages,
          totalCount: pagination.totalCount,
        })}
      </div>

      <div className="flex items-center gap-2 ">
        <Button
          variant="outline"
          size="sm"
          onClick={onPrevPage}
          disabled={!pagination.hasPrevPage || isPending}
        >
          {t('previous')}
        </Button>

        {getPageNumbers().map((page, idx) =>
          page === 'ellipsis'
            ? (
                <span key={`ellipsis-${idx}`} className="px-2">
                  ...
                </span>
              )
            : (
                <Button
                  key={page}
                  variant={page === pagination.currentPage ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => onPageChange(page)}
                  disabled={isPending}
                >
                  {page}
                </Button>
              ))}

        <Button
          variant="outline"
          size="sm"
          onClick={onNextPage}
          disabled={!pagination.hasNextPage || isPending}
        >
          {t('next')}
        </Button>
      </div>
    </div>
  );
}
