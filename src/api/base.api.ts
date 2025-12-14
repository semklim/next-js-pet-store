'use server';
/**
 * Базовий API клієнт для Next.js з підтримкою кешування та ревалідації
 */

import type { Endpoint } from '@/types/backend';
import type { RequestConfig } from '@/types/backend/apiRequest.type';
import { cookies } from 'next/headers';
import { ApiError } from '@/types/backend/apiRequest.type';
import { buildEndpointUrl } from '@/utils/buildEndpoinUrl';

async function getAuthHeaders(): Promise<HeadersInit> {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get('api_token')?.value;

    return {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    };
  } catch {
    return {
      'Content-Type': 'application/json',
    };
  }
}

export async function apiRequest<T>(
  endpoint: Endpoint,
  options: {
    params?: Record<string, string | number>;
    body?: unknown;
    queryParams?: Record<string, string | string[] | number | boolean | undefined>;
    headers?: HeadersInit;
    config?: RequestConfig;
  } = {},
): Promise<T> {
  const { params, body, queryParams, headers = {}, config = {} } = options;

  const url = buildEndpointUrl(endpoint, { params, queryParams });

  const authHeaders = await getAuthHeaders();

  const fetchOptions: RequestInit = {
    method: endpoint.method,
    headers: {
      ...authHeaders,
      ...headers,
    },
    next: {
      tags: [endpoint.operationId, ...(config.tags || [])],
      ...(config.revalidate !== undefined ? { revalidate: config.revalidate } : {}),
    },
    ...(config.cache ? { cache: config.cache } : {}),
  };

  if (body) {
    fetchOptions.body = JSON.stringify(body);
  }

  const response = await fetch(url, fetchOptions);

  if (!response.ok) {
    const errorText = await response.text().catch(() => 'Unknown error');
    throw new ApiError(
      response.status,
      response.statusText,
      errorText || `Request failed with status ${response.status}`,
    );
  }

  if (endpoint.method === 'DELETE') {
    return undefined as T;
  }

  const contentType = response.headers.get('content-type');
  if (contentType?.includes('application/json')) {
    return response.json();
  }

  return response.text() as T;
}
