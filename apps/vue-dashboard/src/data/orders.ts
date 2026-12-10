export type OrderStatus = 'pending' | 'paid' | 'shipped' | 'completed' | 'cancelled';

export type OrderChannel = '官网商城' | '小程序' | '线下门店';

export interface Order {
  id: string;
  customer: string;
  amount: number;
  status: OrderStatus;
  channel: OrderChannel;
  createdAt: string;
}

export const ORDER_STATUS_META: Record<
  OrderStatus,
  { label: string; type: 'primary' | 'success' | 'info' | 'warning' | 'danger' }
> = {
  pending: { label: '待付款', type: 'warning' },
  paid: { label: '待发货', type: 'primary' },
  shipped: { label: '已发货', type: 'info' },
  completed: { label: '已完成', type: 'success' },
  cancelled: { label: '已取消', type: 'danger' },
};

export function createMockOrders(): Order[] {
  return [
    {
      id: 'ORD-20261210-014',
      customer: '陈可',
      amount: 1280,
      status: 'paid',
      channel: '官网商城',
      createdAt: '2026-12-10',
    },
    {
      id: 'ORD-20261210-013',
      customer: '林晓',
      amount: 329,
      status: 'completed',
      channel: '小程序',
      createdAt: '2026-12-10',
    },
    {
      id: 'ORD-20261209-012',
      customer: '张一鸣',
      amount: 2460,
      status: 'shipped',
      channel: '官网商城',
      createdAt: '2026-12-09',
    },
    {
      id: 'ORD-20261209-011',
      customer: '王思远',
      amount: 98,
      status: 'pending',
      channel: '小程序',
      createdAt: '2026-12-09',
    },
    {
      id: 'ORD-20261209-010',
      customer: '李梦',
      amount: 680,
      status: 'completed',
      channel: '线下门店',
      createdAt: '2026-12-09',
    },
    {
      id: 'ORD-20261208-009',
      customer: '赵舒',
      amount: 1120,
      status: 'paid',
      channel: '官网商城',
      createdAt: '2026-12-08',
    },
    {
      id: 'ORD-20261208-008',
      customer: '周一帆',
      amount: 560,
      status: 'cancelled',
      channel: '小程序',
      createdAt: '2026-12-08',
    },
    {
      id: 'ORD-20261207-007',
      customer: '吴桐',
      amount: 2880,
      status: 'shipped',
      channel: '官网商城',
      createdAt: '2026-12-07',
    },
    {
      id: 'ORD-20261207-006',
      customer: '郑好',
      amount: 199,
      status: 'completed',
      channel: '小程序',
      createdAt: '2026-12-07',
    },
    {
      id: 'ORD-20261206-005',
      customer: '孙可',
      amount: 3200,
      status: 'paid',
      channel: '线下门店',
      createdAt: '2026-12-06',
    },
    {
      id: 'ORD-20261206-004',
      customer: '何言',
      amount: 450,
      status: 'completed',
      channel: '官网商城',
      createdAt: '2026-12-06',
    },
    {
      id: 'ORD-20261205-003',
      customer: '顾北',
      amount: 760,
      status: 'pending',
      channel: '小程序',
      createdAt: '2026-12-05',
    },
    {
      id: 'ORD-20261205-002',
      customer: '沈星',
      amount: 1940,
      status: 'paid',
      channel: '官网商城',
      createdAt: '2026-12-05',
    },
    {
      id: 'ORD-20261204-001',
      customer: '唐果',
      amount: 260,
      status: 'completed',
      channel: '小程序',
      createdAt: '2026-12-04',
    },
  ];
}
