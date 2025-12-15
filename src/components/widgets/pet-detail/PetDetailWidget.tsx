import type { Pet } from '@/types/backend';
import { useTranslations } from 'next-intl';
import { Badge } from '@/components/ui/shadcn/badge';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/shadcn/breadcrumb';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/shadcn/card';
import { Link } from '@/libs/I18nNavigation';
import { PetImageGallery } from './components/PetImageGallery';
import { PetInfo } from './components/PetInfo';

type PetDetailWidgetProps = {
  pet: Pet;
};

export function PetDetailWidget({ pet }: PetDetailWidgetProps) {
  const t = useTranslations('PetDetail');
  const tStatus = useTranslations('PetStatus');
  const statusKey
    = pet.status === 'available' || pet.status === 'pending' || pet.status === 'sold'
      ? pet.status
      : 'unknown';

  return (
    <div className="container mx-auto px-4 py-8">
      <Breadcrumb className="mb-6">
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink asChild>
              <Link href="/">{t('breadcrumb-home')}</Link>
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbLink asChild>
              <Link href="/">{t('breadcrumb-catalog')}</Link>
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>{pet.name}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <div className="grid gap-6 lg:grid-cols-2">
        <PetImageGallery photoUrls={pet.photoUrls} petName={pet.name} />

        <div className="flex flex-col gap-6">
          <Card>
            <CardHeader>
              <div className="flex items-start justify-between gap-4">
                <CardTitle className="text-3xl">{pet.name}</CardTitle>
                {pet.status && (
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
                )}
              </div>
            </CardHeader>

            <CardContent>
              <PetInfo pet={pet} />
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
