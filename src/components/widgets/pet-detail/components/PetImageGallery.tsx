import { useTranslations } from 'next-intl';
import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/shadcn/card';
import { getValidPhotoUrls } from '@/services/petDataProcessor.service';

type PetImageGalleryProps = {
  photoUrls: string[];
  petName: string;
};

export function PetImageGallery({ photoUrls, petName }: PetImageGalleryProps) {
  const t = useTranslations('PetImageGallery');

  if (!photoUrls || photoUrls.length === 0) {
    return (
      <Card>
        <CardContent className="flex items-center justify-center p-8">
          <div className="text-center text-muted-foreground">
            <p>{t('no-images')}</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  const validImage = getValidPhotoUrls(photoUrls)[0]!;

  return (
    <div className="flex flex-col gap-4">
      <Card>
        <CardContent className="p-4">
          <div className="relative aspect-square w-full overflow-hidden rounded-lg bg-muted">
            <Image
              src={validImage}
              alt={t('image-alt', { name: petName })}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
