'use server';

/**
 * Server Actions для ревалідації кешу Next.js
 * Використовує operationId з API_ENDPOINTS та custom tags
 */

import { revalidatePath, revalidateTag } from 'next/cache';
import { API_ENDPOINTS } from '@/types/backend';

export async function revalidatePet(petId: number) {
  revalidateTag(API_ENDPOINTS.pet.getPetById.operationId, '');
  revalidateTag(`pet-${petId}`, '');
}

export async function revalidateAllPets() {
  revalidateTag(API_ENDPOINTS.pet.findPetsByStatus.operationId, '');
  revalidateTag(API_ENDPOINTS.pet.findPetsByTags.operationId, '');
  revalidateTag(API_ENDPOINTS.pet.getPetById.operationId, '');
}

export async function revalidateOrder(orderId: number) {
  revalidateTag(API_ENDPOINTS.store.getOrderById.operationId, '');
  revalidateTag(`order-${orderId}`, '');
}

export async function revalidateInventory() {
  revalidateTag(API_ENDPOINTS.store.getInventory.operationId, '');
}

export async function revalidateUser(username: string) {
  revalidateTag(API_ENDPOINTS.user.getUserByName.operationId, '');
  revalidateTag(`user-${username}`, '');
}

export async function revalidateByOperationId(operationId: string) {
  revalidateTag(operationId, '');
}

export async function revalidateByTag(tag: string) {
  revalidateTag(tag, '');
}

export async function revalidatePagePath(path: string) {
  revalidatePath(path);
}
