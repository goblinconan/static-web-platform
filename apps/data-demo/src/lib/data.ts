export type TimeRange = '24h' | '7d' | '30d';

export const rangeLabels: Record<TimeRange, string> = {
  '24h': '最近 24 小时',
  '7d': '最近 7 天',
  '30d': '最近 30 天',
};

export interface TrendData {
  labels: string[];
  traffic: number[];
  conversion: number[];
  orders: number[];
}

function noise(index: number, seed: number): number {
  const value = Math.sin(index * 12.9898 + seed * 78.233) * 43758.5453;
  return value - Math.floor(value);
}

function buildLabels(range: TimeRange): string[] {
  if (range === '24h') {
    return Array.from({ length: 24 }, (_, index) => `${String(index).padStart(2, '0')}:00`);
  }
  if (range === '7d') {
    return ['12-04', '12-05', '12-06', '12-07', '12-08', '12-09', '12-10'];
  }
  return Array.from({ length: 30 }, (_, index) => {
    const day = ((index + 10) % 30) + 1;
    return `${index < 20 ? '11' : '12'}-${String(day).padStart(2, '0')}`;
  });
}

export function buildTrend(range: TimeRange): TrendData {
  const labels = buildLabels(range);
  const traffic: number[] = [];
  const conversion: number[] = [];
  const orders: number[] = [];

  labels.forEach((_, index) => {
    const wave = Math.sin((index / labels.length) * Math.PI * 2) * 120;
    const base = range === '24h' ? 860 : range === '7d' ? 980 : 1120;
    const value = Math.round(base + wave + noise(index, 1) * 220);
    const rate = Number((2.8 + noise(index, 3) * 1.8).toFixed(2));

    traffic.push(value);
    conversion.push(rate);
    orders.push(Math.round((value * rate) / 100));
  });

  return { labels, traffic, conversion, orders };
}

export const channels = [
  { name: '自然搜索', value: 38 },
  { name: '直接访问', value: 26 },
  { name: '社交媒体', value: 18 },
  { name: '广告投放', value: 12 },
  { name: '其他来源', value: 6 },
];

export const devices = [
  { name: '桌面端', value: 56 },
  { name: '移动端', value: 40 },
  { name: '平板', value: 4 },
];

export interface TopologyNode {
  id: string;
  label: string;
  description: string;
  x: number;
  y: number;
  status: 'healthy' | 'warning' | 'offline';
  latency: string;
}

export const topologyNodes: TopologyNode[] = [
  {
    id: 'gateway',
    label: 'API 网关',
    description: '统一入口与限流',
    x: 50,
    y: 14,
    status: 'healthy',
    latency: '8 ms',
  },
  {
    id: 'web',
    label: 'Web 集群',
    description: '6 个 Pod 运行中',
    x: 22,
    y: 42,
    status: 'healthy',
    latency: '21 ms',
  },
  {
    id: 'api',
    label: '业务服务',
    description: '订单与用户服务',
    x: 50,
    y: 46,
    status: 'healthy',
    latency: '34 ms',
  },
  {
    id: 'worker',
    label: '异步任务',
    description: '队列积压 128 条',
    x: 78,
    y: 42,
    status: 'warning',
    latency: '56 ms',
  },
  {
    id: 'mysql',
    label: '主数据库',
    description: 'MySQL 8.0 主库',
    x: 34,
    y: 78,
    status: 'healthy',
    latency: '12 ms',
  },
  {
    id: 'redis',
    label: '缓存集群',
    description: '3 节点哨兵模式',
    x: 66,
    y: 78,
    status: 'healthy',
    latency: '3 ms',
  },
];

export const topologyLinks: [string, string][] = [
  ['gateway', 'web'],
  ['gateway', 'api'],
  ['gateway', 'worker'],
  ['web', 'mysql'],
  ['api', 'mysql'],
  ['api', 'redis'],
  ['worker', 'redis'],
];

export interface LogItem {
  id: number;
  time: string;
  level: 'info' | 'warn' | 'error';
  message: string;
}

export const logs: LogItem[] = [
  { id: 1, time: '10:24:38', level: 'info', message: '网关完成 1,284 次请求转发' },
  { id: 2, time: '10:24:12', level: 'warn', message: '异步任务队列积压超过阈值 100' },
  { id: 3, time: '10:23:57', level: 'info', message: '自动扩容 Web 集群至 6 个实例' },
  { id: 4, time: '10:23:21', level: 'error', message: 'redis-02 心跳超时，已自动切换' },
  { id: 5, time: '10:22:46', level: 'info', message: '数据库慢查询清理任务完成' },
  { id: 6, time: '10:22:05', level: 'info', message: 'CDN 缓存命中率 96.4%' },
];
