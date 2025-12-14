import type { Pet } from '@/types/backend';
import { PET_CATALOG_CONFIG } from '@/config/petCatalog.config';

export function validateImageUrl(url: string): boolean {
  return PET_CATALOG_CONFIG.IMAGE_URL_PATTERN.test(url);
}

export function getValidPhotoUrls(photoUrls: string[]): string[] {
  if (!photoUrls) {
    return [PET_CATALOG_CONFIG.PLACEHOLDER_IMAGE];
  }

  const validUrls = photoUrls.filter(validateImageUrl);

  if (validUrls.length === 0) {
    return [PET_CATALOG_CONFIG.PLACEHOLDER_IMAGE];
  }

  return validUrls;
}

export function deduplicatePets(pets: Pet[]): Pet[] {
  const petMap = new Map<number, Pet>();

  for (const pet of pets) {
    const id = pet.id ?? Date.now() + Math.random();

    if (!petMap.has(id)) {
      petMap.set(id, pet);
    }
  }

  return Array.from(petMap.values());
}

export function processPet(pet: Pet): Pet {
  return {
    ...pet,
    id: pet.id ?? Date.now() + Math.random(),
    photoUrls: getValidPhotoUrls(pet.photoUrls),
  };
}

export function mergeAndProcessPets(petsArrays: Pet[][]): Pet[] {
  const allPets = petsArrays.flat();
  const processedPets = allPets.map(processPet);
  return deduplicatePets(processedPets);
}
