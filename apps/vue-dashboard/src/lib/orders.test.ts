import { describe, expect, it } from 'vitest';
import type { Order } from '../data/orders';
import { countByStatus, filterOrders, paginateOrders } from './orders';

const orders: Order[] = [
  {
    id: 'ORD-20261210-002',
    customer: '陈可',
    amount: 1280,
    status: 'paid',
    channel: '官网商城',
    createdAt: '2026-12-10',
  },
  {
    id: 'ORD-20261210-001',
    customer: '林晓',
    amount: 329,
    status: 'completed',
    channel: '小程序',
    createdAt: '2026-12-10',
  },
  {
    id: 'ORD-20261209-003',
    customer: '张一鸣',
    amount: 2460,
    status: 'shipped',
    channel: '官网商城',
    createdAt: '2026-12-09',
  },
  {
    id: 'ORD-20261209-004',
    customer: '陈晨',
    amount: 98,
    status: 'paid',
    channel: '小程序',
    createdAt: '2026-12-09',
  },
];

describe('filterOrders', () => {
  it('空条件返回全部订单并保持原顺序', () => {
    expect(filterOrders(orders, { keyword: '', status: 'all' })).toEqual(orders);
  });

  it('按客户名称筛选', () => {
    const result = filterOrders(orders, { keyword: '陈', status: 'all' });
    expect(result.map((order) => order.customer)).toEqual(['陈可', '陈晨']);
  });

  it('订单号匹配不区分大小写', () => {
    const result = filterOrders(orders, { keyword: 'ord-20261210-002', status: 'all' });
    expect(result).toHaveLength(1);
    expect(result[0]?.id).toBe('ORD-20261210-002');
  });

  it('关键字与状态同时生效', () => {
    const result = filterOrders(orders, { keyword: '陈', status: 'paid' });
    expect(result.map((order) => order.id)).toEqual(['ORD-20261210-002', 'ORD-20261209-004']);
  });

  it('无匹配时返回空数组', () => {
    expect(filterOrders(orders, { keyword: '不存在', status: 'all' })).toEqual([]);
  });
});

describe('paginateOrders', () => {
  it('按页码与每页条数切片', () => {
    expect(paginateOrders(orders, 1, 2)).toEqual(orders.slice(0, 2));
    expect(paginateOrders(orders, 2, 2)).toEqual(orders.slice(2, 4));
  });

  it('页码越界时返回空数组', () => {
    expect(paginateOrders(orders, 5, 2)).toEqual([]);
  });

  it('非法页码按第一页处理', () => {
    expect(paginateOrders(orders, 0, 2)).toEqual(orders.slice(0, 2));
  });

  it('每页条数非正数时返回空数组', () => {
    expect(paginateOrders(orders, 1, 0)).toEqual([]);
  });
});

describe('countByStatus', () => {
  it('统计指定状态的订单数量', () => {
    expect(countByStatus(orders, 'paid')).toBe(2);
    expect(countByStatus(orders, 'cancelled')).toBe(0);
  });
});
