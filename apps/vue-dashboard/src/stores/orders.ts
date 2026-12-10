import { defineStore } from 'pinia';
import { createMockOrders, type Order, type OrderStatus } from '../data/orders';
import { countByStatus } from '../lib/orders';

let sequence = 0;

function createOrderId() {
  sequence += 1;
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  return `ORD-${now.getFullYear()}${month}-${String(sequence).padStart(3, '0')}`;
}

export const useOrdersStore = defineStore('orders', {
  state: () => ({
    items: createMockOrders(),
  }),
  getters: {
    pendingCount: (state) => countByStatus(state.items, 'paid'),
  },
  actions: {
    create(payload: {
      customer: string;
      amount: number;
      status: OrderStatus;
      channel: Order['channel'];
    }) {
      const order: Order = {
        id: createOrderId(),
        customer: payload.customer,
        amount: payload.amount,
        status: payload.status,
        channel: payload.channel,
        createdAt: new Date().toISOString().slice(0, 10),
      };
      this.items.unshift(order);
      return order;
    },
    updateStatus(id: string, status: OrderStatus) {
      const target = this.items.find((item) => item.id === id);
      if (target) {
        target.status = status;
      }
    },
    remove(id: string) {
      this.items = this.items.filter((item) => item.id !== id);
    },
  },
});
