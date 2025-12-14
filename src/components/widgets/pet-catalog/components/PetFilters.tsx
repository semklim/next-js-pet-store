'use client';

import type { PetStatusFilter } from '../types/petCatalog.types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/shadcn/card';
import { Label } from '@/components/ui/shadcn/label';

type PetFiltersProps = {
  selectedStatus: PetStatusFilter;
  onStatusChange: (status: PetStatusFilter) => void;
  resultsCount: number;
};

const STATUS_OPTIONS: { value: PetStatusFilter; label: string }[] = [
  { value: 'all', label: 'All Pets' },
  { value: 'available', label: 'Available' },
  { value: 'pending', label: 'Pending' },
  { value: 'sold', label: 'Sold' },
];

export function PetFilters({
  selectedStatus,
  onStatusChange,
  resultsCount,
}: PetFiltersProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Filters</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <Label className="mb-3 block text-sm font-medium">
            Status
          </Label>
          <div className="space-y-2">
            {STATUS_OPTIONS.map(option => (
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
            {resultsCount}
            {' '}
            {resultsCount === 1 ? 'pet' : 'pets'}
            {' '}
            found
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
