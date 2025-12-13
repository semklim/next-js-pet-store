'use server';
/**
 * API методи для роботи з користувачами (User)
 * Використовує operationId для Next.js кешування та ревалідації
 */

import type { User } from '@/types/backend';
import type { RequestConfig } from '@/types/backend/apiRequest.type';
import { API_ENDPOINTS } from '@/types/backend';
import { apiRequest } from './base.api';

export async function createUser(user: User, config?: RequestConfig): Promise<User> {
  return apiRequest<User>(API_ENDPOINTS.user.createUser, {
    body: user,
    config,
  });
};

export async function createUsersWithListInput(users: User[], config?: RequestConfig): Promise<User> {
  return apiRequest<User>(API_ENDPOINTS.user.createUsersWithListInput, {
    body: users,
    config,
  });
};

export async function loginUser(username: string, password: string, config?: RequestConfig): Promise<string> {
  return apiRequest<string>(API_ENDPOINTS.user.loginUser, {
    queryParams: { username, password },
    config: {
      cache: 'no-store',
      ...config,
    },
  });
};

export async function logoutUser(config?: RequestConfig): Promise<void> {
  return apiRequest<void>(API_ENDPOINTS.user.logoutUser, {
    config: {
      cache: 'no-store',
      ...config,
    },
  });
};

export async function getUserByName(username: string, config?: RequestConfig): Promise<User> {
  return apiRequest<User>(API_ENDPOINTS.user.getUserByName, {
    params: { username },
    config: {
      revalidate: 3600,
      tags: [`user-${username}`],
      ...config,
    },
  });
};

export async function updateUser(username: string, user: User, config?: RequestConfig): Promise<void> {
  return apiRequest<void>(API_ENDPOINTS.user.updateUser, {
    params: { username },
    body: user,
    config,
  });
};

export async function deleteUser(username: string, config?: RequestConfig): Promise<void> {
  return apiRequest<void>(API_ENDPOINTS.user.deleteUser, {
    params: { username },
    config,
  });
};
