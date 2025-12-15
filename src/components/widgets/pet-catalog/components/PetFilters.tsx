'use client';

import type { PetStatusFilter } from '@/types/petCatalog.types';
import { useTranslations } from 'next-intl';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/shadcn/card';
import { Label } from '@/components/ui/shadcn/label';

type PetFiltersProps = {
  selectedStatus: PetStatusFilter;
  onStatusChange: (status: PetStatusFilter) => void;
  resultsCount: number;
};

export function PetFilters({
  selectedStatus,
  onStatusChange,
  resultsCount,
}: PetFiltersProps) {
  const t = useTranslations('PetFilters');

  const statusOptions: { value: PetStatusFilter; label: string }[] = [
    { value: 'all', label: t('status-all') },
    { value: 'available', label: t('status-available') },
    { value: 'pending', label: t('status-pending') },
    { value: 'sold', label: t('status-sold') },
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle>{t('title')}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <Label className="mb-3 block text-sm font-medium">
            {t('status-label')}
          </Label>
          <div className="space-y-2">
            {statusOptions.map(option => (
              <label
                key={option.value}
                className="flex cursor-pointer items-center gap-2 transition-colors hover:text-foreground"
              >
                <input
                  type="radio"
                  name="status"
                  value={option.value}
                  checked={selectedStatus === option.value}
                  onChange={() => onStatusChange(option.value)}
                  className="h-4 w-4 border-gray-300 text-primary focus:ring-2 focus:ring-primary focus:ring-offset-2"
                />
                <span className="text-sm">{option.label}</span>
              </label>
            ))}
          </div>
        </div>

        <div className="border-t pt-4">
          <p className="my-0! text-sm text-muted-foreground">
            {t('results', { count: resultsCount })}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
