import type { Pet } from '@/types/backend';
import { useTranslations } from 'next-intl';
import { Badge } from '@/components/ui/shadcn/badge';
import { Separator } from '@/components/ui/shadcn/separator';

type PetInfoProps = {
  pet: Pet;
};

export function PetInfo({ pet }: PetInfoProps) {
  const t = useTranslations('PetInfo');
  const tStatus = useTranslations('PetStatus');
  const statusKey
    = pet.status === 'available' || pet.status === 'pending' || pet.status === 'sold'
      ? pet.status
      : 'unknown';

  return (
    <div className="flex flex-col gap-4">
      {pet.id && (
        <div className="flex flex-col gap-1">
          <span className="text-muted-foreground text-sm font-medium">{t('pet-id')}</span>
          <span className="text-foreground">{pet.id}</span>
        </div>
      )}

      {pet.category && (
        <>
          <Separator />
          <div className="flex flex-col gap-1">
            <span className="text-muted-foreground text-sm font-medium">{t('category')}</span>
            <span className="text-foreground">
              {pet.category.name || t('unknown')}
              {pet.category.id && (
                <span className="text-muted-foreground text-sm ml-2">
                  {t('category-id', { id: pet.category.id })}
                </span>
              )}
            </span>
          </div>
        </>
      )}

      {pet.tags && pet.tags.length > 0 && (
        <>
          <Separator />
          <div className="flex flex-col gap-2">
            <span className="text-muted-foreground text-sm font-medium">{t('tags')}</span>
            <div className="flex flex-wrap gap-2">
              {pet.tags.map((tag, index) => (
                <Badge key={tag.id ?? index} variant="secondary">
                  {tag.name || t('unnamed')}
                </Badge>
              ))}
            </div>
          </div>
        </>
      )}

      {pet.status && (
        <>
          <Separator />
          <div className="flex flex-col gap-1">
            <span className="text-muted-foreground text-sm font-medium">{t('status')}</span>
            <div>
              <Badge
                variant={
                  pet.status === 'available'
                    ? 'default'
                    : pet.status === 'pending'
                      ? 'secondary'
                      : 'outline'
                }
              >
                {tStatus(statusKey)}
              </Badge>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
