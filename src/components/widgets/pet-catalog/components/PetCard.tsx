'use client';

import type { Pet } from '@/types/backend';
import { useTranslations } from 'next-intl';
import NextImage from 'next/image';
import { Badge } from '@/components/ui/shadcn/badge';
import { Link } from '@/libs/I18nNavigation';

type PetCardProps = {
  pet: Pet;
};

function getStatusColor(status?: string): 'default' | 'secondary' | 'destructive' {
  switch (status) {
    case 'available':
      return 'default';
    case 'pending':
      return 'secondary';
    case 'sold':
      return 'destructive';
    default:
      return 'secondary';
  }
}

export function PetCard({ pet }: PetCardProps) {
  const t = useTranslations('PetCard');
  const tStatus = useTranslations('PetStatus');

  const petId = pet.id ?? 0;
  const petName = pet.name || t('unknown-pet');
  const categoryName = pet.category?.name || t('uncategorized');
  const mainPhotoUrl = pet.photoUrls?.[0];
  const status = pet.status || 'unknown';
  const tags = pet.tags || [];
  const statusKey
    = status === 'available' || status === 'pending' || status === 'sold'
      ? status
      : 'unknown';

  return (
    <Link
      href={`/pets/${petId}`}
      className="group block overflow-hidden rounded-lg border border-border bg-card transition-all hover:border-primary hover:shadow-md"
    >
      <div className="aspect-square overflow-hidden bg-muted">
        {mainPhotoUrl
          ? (
              <NextImage
                width={500}
                height={500}
                src={mainPhotoUrl}
                alt={petName}
                className="h-full w-full object-cover transition-transform group-hover:scale-105"
              />
            )
          : (
              <div className="flex h-full w-full items-center justify-center bg-muted">
                <svg
                  className="h-16 w-16 text-muted-foreground"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                  />
                </svg>
              </div>
            )}
      </div>

      <div className="p-4">
        <div className="mb-2 flex items-start justify-between gap-2">
          <h3 className="truncate font-semibold text-foreground transition-colors group-hover:text-primary">
            {petName}
          </h3>
          <Badge variant={getStatusColor(status)}>
            {tStatus(statusKey)}
          </Badge>
        </div>

        <p className="mb-2 text-sm text-muted-foreground">
          {categoryName}
        </p>

        {tags.length > 0 && (
          <div className="flex flex-wrap gap-1">
            {tags.slice(0, 3).map((tag, index) => (
              <span
                key={tag.id ?? index}
                className="inline-flex items-center rounded-md bg-primary/10 px-2 py-1 text-xs font-medium text-primary"
              >
                {tag.name || t('tag-fallback')}
              </span>
            ))}
            {tags.length > 3 && (
              <span className="inline-flex items-center rounded-md bg-muted px-2 py-1 text-xs font-medium text-muted-foreground">
                +
                {tags.length - 3}
              </span>
            )}
          </div>
        )}
      </div>
    </Link>
  );
}
