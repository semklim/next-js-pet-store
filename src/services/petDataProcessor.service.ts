import type { Pet } from '@/types/backend';
import { PET_CATALOG_CONFIG } from '@/config/petCatalog.config';

/**
 * Примітивна валідація URL зображення
 * @param url - URL зображення
 * @returns true якщо URL валідний, false в іншому випадку
 */
export function validateImageUrl(url: string): boolean {
  return PET_CATALOG_CONFIG.IMAGE_URL_PATTERN.test(url);
}

/**
 * Отримує валідні URL зображення
 * @param photoUrls - масив URL зображень
 * @returns масив валідних URL зображень або placeholder
 */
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

/**
 * Видаляє дублікати тварин за ID
 * @param pets - масив тварин
 * @returns масив тварин без дублікатів
 */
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

/**
 * Обробляє тварину
 * @param pet - тварина
 * @returns тварина з валідними URL зображеннями
 */
export function processPet(pet: Pet): Pet {
  return {
    ...pet,
    id: pet.id ?? Date.now() + Math.random(),
    photoUrls: getValidPhotoUrls(pet.photoUrls),
  };
}

/**
 * Об'єднує та обробляє масив тварин
 * @param petsArrays - масив масивів тварин
 * @returns масив тварин без дублікатів та з валідними URL зображеннями
 */
export function mergeAndProcessPets(petsArrays: Pet[][]): Pet[] {
  const allPets = petsArrays.flat();
  const processedPets = allPets.map(processPet);
  return deduplicatePets(processedPets);
}
