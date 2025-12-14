'use server';
/**
 * API методи для роботи з тваринами (Pet)
 * Використовує operationId для Next.js кешування та ревалідації
 */

import type { ApiResponse, Pet, PetStatus } from '@/types/backend';
import type { RequestConfig } from '@/types/backend/apiRequest.type';
import { API_ENDPOINTS } from '@/types/backend';
import { buildEndpointUrl } from '@/utils/buildEndpoinUrl';
import { apiRequest } from './base.api';

export async function updatePet(pet: Pet, config?: RequestConfig): Promise<Pet> {
  return apiRequest<Pet>(API_ENDPOINTS.pet.updatePet, {
    body: pet,
    config,
  });
};

export async function addPet(pet: Pet, config?: RequestConfig): Promise<Pet> {
  return apiRequest<Pet>(API_ENDPOINTS.pet.addPet, {
    body: pet,
    config,
  });
};

export async function findPetsByStatus(status: PetStatus, config?: RequestConfig): Promise<Pet[]> {
  const tags = [`${API_ENDPOINTS.pet.findPetsByStatus.operationId}-${status}`, ...(config?.tags || [])];
  return apiRequest<Pet[]>(API_ENDPOINTS.pet.findPetsByStatus, {
    queryParams: { status },
    config: {
      revalidate: 60,
      tags,
      ...config,
    },
  });
};

export async function findPetsByTags(tags: string[], config?: RequestConfig): Promise <Pet[]> {
  const tagsList = [API_ENDPOINTS.pet.findPetsByTags.operationId, ...(config?.tags || [])];
  return apiRequest<Pet[]>(API_ENDPOINTS.pet.findPetsByTags, {
    queryParams: { tags },
    config: {
      revalidate: 60,
      tags: tagsList,
      ...config,
    },
  });
};

export async function getPetById(petId: number, config?: RequestConfig): Promise <Pet> {
  return apiRequest<Pet>(API_ENDPOINTS.pet.getPetById, {
    params: { petId },
    config: {
      revalidate: 3600,
      tags: [`pet-${petId}`],
      ...config,
    },
  });
};

export async function updatePetWithForm(
  petId: number,
  name?: string,
  status?: string,
  config?: RequestConfig,
): Promise <Pet> {
  return apiRequest<Pet>(API_ENDPOINTS.pet.updatePetWithForm, {
    params: { petId },
    queryParams: { name, status },
    config,
  });
};

export async function deletePet(petId: number, apiKey?: string, config?: RequestConfig): Promise <void> {
  return apiRequest<void>(API_ENDPOINTS.pet.deletePet, {
    params: { petId },
    headers: apiKey ? { api_key: apiKey } : {},
    config,
  });
};

export async function uploadFile(
  petId: number,
  file: File,
  additionalMetadata?: string,
  config?: RequestConfig,
): Promise<ApiResponse> {
  const formData = new FormData();
  formData.append('file', file);

  const url = buildEndpointUrl(API_ENDPOINTS.pet.uploadFile, {
    params: { petId },
    queryParams: additionalMetadata ? { additionalMetadata } : undefined,
  });

  const response = await fetch(url, {
    method: 'POST',
    body: formData,
    next: {
      tags: [API_ENDPOINTS.pet.uploadFile.operationId, `pet-${petId}`, ...(config?.tags || [])],
      ...(config?.revalidate !== undefined ? { revalidate: config.revalidate } : {}),
    },
    ...(config?.cache ? { cache: config.cache } : {}),
  });

  if (!response.ok) {
    throw new Error(`Upload failed: ${response.statusText}`);
  }

  return response.json();
};
