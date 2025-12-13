'use server';
/**
 * API методи для роботи з магазином (Store)
 * Використовує operationId для Next.js кешування та ревалідації
 */

import type { Inventory, Order } from '@/types/backend';
import type { RequestConfig } from '@/types/backend/apiRequest.type';
import { API_ENDPOINTS } from '@/types/backend';
import { apiRequest } from './base.api';

export async function getInventory(config?: RequestConfig): Promise<Inventory> {
  return apiRequest<Inventory>(API_ENDPOINTS.store.getInventory, {
    config: {
      revalidate: 30,
      ...config,
    },
  });
};

export async function placeOrder(order: Order, config?: RequestConfig): Promise<Order> {
  return apiRequest<Order>(API_ENDPOINTS.store.placeOrder, {
    body: order,
    config,
  });
};

export async function getOrderById(orderId: number, config?: RequestConfig): Promise<Order> {
  return apiRequest<Order>(API_ENDPOINTS.store.getOrderById, {
    params: { orderId },
    config: {
      revalidate: 300,
      tags: [`order-${orderId}`],
      ...config,
    },
  });
};

export async function deleteOrder(orderId: number, config?: RequestConfig): Promise<void> {
  return apiRequest<void>(API_ENDPOINTS.store.deleteOrder, {
    params: { orderId },
    config,
  });
};
