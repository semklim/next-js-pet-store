/**
 * Типи для роботи з магазином (Store)
 */

export type OrderStatus = 'placed' | 'approved' | 'delivered';

export type Order = {
  id?: number;
  petId?: number;
  quantity?: number;
  shipDate?: string;
  status?: OrderStatus;
  complete?: boolean;
};

export type Inventory = Record<string, number>;
