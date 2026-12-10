import type { Order, OrderStatus } from '../data/orders';

export interface OrderQuery {
  keyword: string;
  status: 'all' | OrderStatus;
}

export function filterOrders(orders: readonly Order[], query: OrderQuery): Order[] {
  const keyword = query.keyword.trim().toLowerCase();

  return orders.filter((order) => {
    const keywordHit =
      keyword.length === 0 ||
      order.customer.toLowerCase().includes(keyword) ||
      order.id.toLowerCase().includes(keyword);
    const statusHit = query.status === 'all' || order.status === query.status;
    return keywordHit && statusHit;
  });
}

export function paginateOrders(orders: readonly Order[], page: number, pageSize: number): Order[] {
  if (pageSize <= 0) {
    return [];
  }

  const safePage = Math.max(1, Math.trunc(page));
  return orders.slice((safePage - 1) * pageSize, safePage * pageSize);
}

export function countByStatus(orders: readonly Order[], status: OrderStatus): number {
  return orders.filter((order) => order.status === status).length;
}
