import type { Pet } from '@/types/backend';
import { Badge } from '@/components/ui/shadcn/badge';
import { Separator } from '@/components/ui/shadcn/separator';

type PetInfoProps = {
  pet: Pet;
};

export function PetInfo({ pet }: PetInfoProps) {
  return (
    <div className="flex flex-col gap-4">
      {pet.id && (
        <div className="flex flex-col gap-1">
          <span className="text-muted-foreground text-sm font-medium">Pet ID</span>
          <span className="text-foreground">{pet.id}</span>
        </div>
      )}

      {pet.category && (
        <>
          <Separator />
          <div className="flex flex-col gap-1">
            <span className="text-muted-foreground text-sm font-medium">Category</span>
            <span className="text-foreground">
              {pet.category.name || 'Unknown'}
              {pet.category.id && (
                <span className="text-muted-foreground text-sm ml-2">
                  (ID: {pet.category.id})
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
            <span className="text-muted-foreground text-sm font-medium">Tags</span>
            <div className="flex flex-wrap gap-2">
              {pet.tags.map((tag, index) => (
                <Badge key={tag.id ?? index} variant="secondary">
                  {tag.name || 'Unnamed'}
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
            <span className="text-muted-foreground text-sm font-medium">Status</span>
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
                {pet.status.charAt(0).toUpperCase() + pet.status.slice(1)}
              </Badge>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
