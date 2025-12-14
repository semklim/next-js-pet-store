'use server';

/**
 * Server Actions для ревалідації кешу Next.js
 * Використовує Next.js 16 API з profile="max" для stale-while-revalidate семантики
 */

import type { PetStatus } from '@/types/backend';
import { revalidatePath, revalidateTag } from 'next/cache';
import { API_ENDPOINTS } from '@/types/backend';

/**
 * Ревалідує конкретну тварину за ID
 * Використовує stale-while-revalidate: користувачі бачать старі дані,
 * поки свіжі завантажуються у фоні
 */
export async function revalidatePet(petId: number): Promise<void> {
  revalidateTag(API_ENDPOINTS.pet.getPetById.operationId, 'max');
  revalidateTag(`pet-${petId}`, 'max');
}

/**
 * Ревалідує дані тварин за конкретним статусом
 */
export async function revalidatePetsByStatus(status: PetStatus): Promise<void> {
  const tag = `${API_ENDPOINTS.pet.findPetsByStatus.operationId}-${status}`;
  revalidateTag(tag, 'max');
}

/**
 * Ревалідує всі дані тварин (всі статуси)
 */
export async function revalidateAllPets(): Promise<void> {
  revalidateTag(API_ENDPOINTS.pet.findPetsByStatus.operationId, 'max');
  revalidateTag(API_ENDPOINTS.pet.findPetsByTags.operationId, 'max');
  revalidateTag(API_ENDPOINTS.pet.getPetById.operationId, 'max');

  // Ревалідуємо кожен статус окремо
  revalidateTag(`${API_ENDPOINTS.pet.findPetsByStatus.operationId}-available`, 'max');
  revalidateTag(`${API_ENDPOINTS.pet.findPetsByStatus.operationId}-pending`, 'max');
  revalidateTag(`${API_ENDPOINTS.pet.findPetsByStatus.operationId}-sold`, 'max');
}

/**
 * Ревалідує головну сторінку Pet Catalog
 */
export async function revalidateHomePage(): Promise<void> {
  revalidatePath('/[locale]', 'page');
}

/**
 * Комплексна ревалідація: оновлює дані та сторінку
 * Використовується після додавання/видалення/оновлення тварини
 */
export async function revalidatePetData(petId?: number): Promise<void> {
  await revalidateAllPets();

  if (petId) {
    await revalidatePet(petId);
  }

  await revalidateHomePage();
}

/**
 * Ревалідує замовлення за ID
 */
export async function revalidateOrder(orderId: number): Promise<void> {
  revalidateTag(API_ENDPOINTS.store.getOrderById.operationId, 'max');
  revalidateTag(`order-${orderId}`, 'max');
}

/**
 * Ревалідує inventory store
 */
export async function revalidateInventory(): Promise<void> {
  revalidateTag(API_ENDPOINTS.store.getInventory.operationId, 'max');
}

/**
 * Ревалідує користувача за username
 */
export async function revalidateUser(username: string): Promise<void> {
  revalidateTag(API_ENDPOINTS.user.getUserByName.operationId, 'max');
  revalidateTag(`user-${username}`, 'max');
}

/**
 * Ревалідує за operationId
 */
export async function revalidateByOperationId(operationId: string): Promise<void> {
  revalidateTag(operationId, 'max');
}

/**
 * Ревалідує за custom tag
 */
export async function revalidateByTag(tag: string): Promise<void> {
  revalidateTag(tag, 'max');
}

/**
 * Ревалідує конкретний path
 */
export async function revalidatePagePath(path: string, type?: 'page' | 'layout'): Promise<void> {
  revalidatePath(path, type);
}

/**
 * Негайна ревалідація для webhook'ів або критичних оновлень
 * Видаляє кеш миттєво, без stale-while-revalidate
 * Використовуйте обережно - може спричинити блокуючі cache miss
 */
export async function revalidateImmediately(tags: string[]): Promise<void> {
  for (const tag of tags) {
    revalidateTag(tag, { expire: 0 });
  }
}
