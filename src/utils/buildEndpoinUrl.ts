import type { Endpoint } from '@/types/backend';
import { API_BASE_URL } from '@/types/backend';

/**
 * Builds the full URL for an endpoint with path params and query params
 * @param endpoint - The endpoint to build the URL for
 * @param options - Options for building the URL
 * @param options.params - Path parameters to replace in the URL (e.g., {petId} -> 123)
 * @param options.queryParams - Query parameters to append to the URL (e.g., ?status=available)
 * @returns The built URL
 * @example
 * const url = buildEndpointUrl(API_ENDPOINTS.pet.getPetById, {
 *   params: { petId: 123 }
 * });
 * // Returns '{API_BASE_URL}/pet/123'
 *
 * @example
 * const url = buildEndpointUrl(API_ENDPOINTS.pet.findPetsByStatus, {
 *   queryParams: { status: 'available' }
 * });
 * // Returns '{API_BASE_URL}/pet/findByStatus?status=available'
 *
 * @example
 * const url = buildEndpointUrl(API_ENDPOINTS.pet.updatePetWithForm, {
 *   params: { petId: 123 },
 *   queryParams: { name: 'Buddy', status: 'sold' }
 * });
 * // Returns '{API_BASE_URL}/pet/123?name=Buddy&status=sold'
 */
export function buildEndpointUrl(
  endpoint: Endpoint,
  options?: {
    params?: Record<string, string | number>;
    queryParams?: Record<string, string | string[] | number | boolean | undefined>;
  },
): string {
  let path = endpoint.path;

  if (options?.params) {
    Object.entries(options.params).forEach(([key, value]) => {
      path = path.replace(`{${key}}`, String(value));
    });
  }

  let url = API_BASE_URL + path;

  if (options?.queryParams) {
    const searchParams = new URLSearchParams();

    Object.entries(options.queryParams).forEach(([key, value]) => {
      if (value !== undefined) {
        if (Array.isArray(value)) {
          value.forEach(v => searchParams.append(key, v));
        } else {
          searchParams.append(key, String(value));
        }
      }
    });

    const queryString = searchParams.toString();
    if (queryString) {
      url += `?${queryString}`;
    }
  }

  return url;
}
