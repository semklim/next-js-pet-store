/**
 * Backend типи та ендпоінти для Petstore API
 *
 * Використання:
 *
 * Імпорт типів моделей:
 * import { Pet, User, Order } from '@/types/backend';
 *
 * Імпорт ендпоінтів:
 * import { API_ENDPOINTS, buildEndpointUrl } from '@/types/backend';
 *
 * Приклад використання ендпоінтів:
 * const url = buildEndpointUrl(API_ENDPOINTS.pet.getPetById, { petId: 123 });
 * // Результат: '/api/v3/pet/123'
 */

export * from './endpoints';
export * from './models';
