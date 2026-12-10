export type Role = '管理员' | '编辑' | '访客';
export type UserStatus = '正常' | '待邀请' | '已停用';

export interface User {
  id: number;
  name: string;
  email: string;
  role: Role;
  status: UserStatus;
  department: string;
  lastActive: string;
  joinedAt: string;
}

export interface Order {
  id: string;
  customer: string;
  amount: number;
  status: '已完成' | '处理中' | '待付款';
  date: string;
}

export interface Resource {
  id: string;
  name: string;
  type: '计算' | '存储' | '网络';
  status: '运行中' | '维护中' | '已停止';
  usage: number;
  spec: string;
  region: string;
}

export const users: User[] = [
  {
    id: 1,
    name: '陈可',
    email: 'chenke@example.com',
    role: '管理员',
    status: '正常',
    department: '平台组',
    lastActive: '2 分钟前',
    joinedAt: '2023-04-12',
  },
  {
    id: 2,
    name: '林嘉',
    email: 'linjia@example.com',
    role: '编辑',
    status: '正常',
    department: '市场部',
    lastActive: '15 分钟前',
    joinedAt: '2023-08-03',
  },
  {
    id: 3,
    name: '周宇航',
    email: 'zhouyh@example.com',
    role: '访客',
    status: '待邀请',
    department: '数据组',
    lastActive: '—',
    joinedAt: '2026-11-20',
  },
  {
    id: 4,
    name: '吴静',
    email: 'wujing@example.com',
    role: '编辑',
    status: '正常',
    department: '产品部',
    lastActive: '1 小时前',
    joinedAt: '2024-01-09',
  },
  {
    id: 5,
    name: '郑凯',
    email: 'zhengkai@example.com',
    role: '访客',
    status: '已停用',
    department: '外部协作',
    lastActive: '30 天前',
    joinedAt: '2022-06-18',
  },
  {
    id: 6,
    name: '孙悦',
    email: 'sunyue@example.com',
    role: '管理员',
    status: '正常',
    department: '平台组',
    lastActive: '3 小时前',
    joinedAt: '2021-11-02',
  },
  {
    id: 7,
    name: '黄磊',
    email: 'huanglei@example.com',
    role: '编辑',
    status: '正常',
    department: '运营部',
    lastActive: '昨天',
    joinedAt: '2023-02-14',
  },
  {
    id: 8,
    name: '何雨',
    email: 'heyu@example.com',
    role: '编辑',
    status: '待邀请',
    department: '市场部',
    lastActive: '—',
    joinedAt: '2026-12-01',
  },
  {
    id: 9,
    name: '马超',
    email: 'machao@example.com',
    role: '访客',
    status: '正常',
    department: '客服部',
    lastActive: '4 小时前',
    joinedAt: '2024-05-21',
  },
  {
    id: 10,
    name: '罗琳',
    email: 'luolin@example.com',
    role: '编辑',
    status: '正常',
    department: '产品部',
    lastActive: '2 天前',
    joinedAt: '2022-09-07',
  },
  {
    id: 11,
    name: '高远',
    email: 'gaoyuan@example.com',
    role: '管理员',
    status: '正常',
    department: '技术组',
    lastActive: '10 分钟前',
    joinedAt: '2020-03-30',
  },
  {
    id: 12,
    name: '谢婷',
    email: 'xieting@example.com',
    role: '访客',
    status: '已停用',
    department: '外部协作',
    lastActive: '60 天前',
    joinedAt: '2021-07-11',
  },
  {
    id: 13,
    name: '唐磊',
    email: 'tanglei@example.com',
    role: '编辑',
    status: '正常',
    department: '运营部',
    lastActive: '6 小时前',
    joinedAt: '2023-10-16',
  },
  {
    id: 14,
    name: '冯雪',
    email: 'fengxue@example.com',
    role: '访客',
    status: '待邀请',
    department: '数据组',
    lastActive: '—',
    joinedAt: '2026-11-28',
  },
  {
    id: 15,
    name: '许晨',
    email: 'xuchen@example.com',
    role: '编辑',
    status: '正常',
    department: '市场部',
    lastActive: '昨天',
    joinedAt: '2022-12-05',
  },
  {
    id: 16,
    name: '邓佳',
    email: 'dengjia@example.com',
    role: '访客',
    status: '正常',
    department: '客服部',
    lastActive: '5 天前',
    joinedAt: '2024-08-19',
  },
  {
    id: 17,
    name: '曹阳',
    email: 'caoyang@example.com',
    role: '管理员',
    status: '正常',
    department: '技术组',
    lastActive: '25 分钟前',
    joinedAt: '2020-09-01',
  },
  {
    id: 18,
    name: '彭雯',
    email: 'pengwen@example.com',
    role: '编辑',
    status: '待邀请',
    department: '产品部',
    lastActive: '—',
    joinedAt: '2026-12-05',
  },
  {
    id: 19,
    name: '袁野',
    email: 'yuanye@example.com',
    role: '访客',
    status: '正常',
    department: '数据组',
    lastActive: '1 天前',
    joinedAt: '2025-02-23',
  },
  {
    id: 20,
    name: '苏晴',
    email: 'suqing@example.com',
    role: '编辑',
    status: '正常',
    department: '运营部',
    lastActive: '2 小时前',
    joinedAt: '2023-06-27',
  },
  {
    id: 21,
    name: '潘越',
    email: 'panyue@example.com',
    role: '访客',
    status: '已停用',
    department: '外部协作',
    lastActive: '90 天前',
    joinedAt: '2020-01-15',
  },
  {
    id: 22,
    name: '宋楠',
    email: 'songnan@example.com',
    role: '编辑',
    status: '正常',
    department: '客服部',
    lastActive: '8 小时前',
    joinedAt: '2024-03-08',
  },
  {
    id: 23,
    name: '韩雪',
    email: 'hanxue@example.com',
    role: '访客',
    status: '待邀请',
    department: '市场部',
    lastActive: '—',
    joinedAt: '2026-11-30',
  },
  {
    id: 24,
    name: '范哲',
    email: 'fanzhe@example.com',
    role: '编辑',
    status: '正常',
    department: '技术组',
    lastActive: '40 分钟前',
    joinedAt: '2021-04-06',
  },
];

export const orders: Order[] = [
  {
    id: 'SO-20261210-001',
    customer: '恒远制造',
    amount: 128000,
    status: '已完成',
    date: '12-10 09:24',
  },
  {
    id: 'SO-20261210-002',
    customer: '清禾零售',
    amount: 46200,
    status: '处理中',
    date: '12-10 10:02',
  },
  {
    id: 'SO-20261210-003',
    customer: '远山能源',
    amount: 350000,
    status: '待付款',
    date: '12-10 10:47',
  },
  {
    id: 'SO-20261209-014',
    customer: '云图科技',
    amount: 89000,
    status: '已完成',
    date: '12-09 16:18',
  },
  {
    id: 'SO-20261209-011',
    customer: '木森家居',
    amount: 24600,
    status: '已完成',
    date: '12-09 14:05',
  },
];

export const resources: Resource[] = [
  {
    id: 'ecs-prod-01',
    name: '生产应用集群',
    type: '计算',
    status: '运行中',
    usage: 68,
    spec: '8 vCPU / 32 GB',
    region: '华东 1',
  },
  {
    id: 'ecs-prod-02',
    name: '批处理节点',
    type: '计算',
    status: '运行中',
    usage: 41,
    spec: '16 vCPU / 64 GB',
    region: '华东 1',
  },
  {
    id: 'rds-main',
    name: '主业务数据库',
    type: '存储',
    status: '运行中',
    usage: 82,
    spec: 'MySQL 8.0 / 500 GB',
    region: '华东 1',
  },
  {
    id: 'oss-assets',
    name: '对象存储桶',
    type: '存储',
    status: '运行中',
    usage: 57,
    spec: '标准存储 / 2 TB',
    region: '华东 1',
  },
  {
    id: 'slb-web',
    name: '入口负载均衡',
    type: '网络',
    status: '运行中',
    usage: 34,
    spec: '5 Gbps',
    region: '华东 1',
  },
  {
    id: 'vpn-office',
    name: '办公 VPN 网关',
    type: '网络',
    status: '维护中',
    usage: 12,
    spec: '200 并发',
    region: '华北 2',
  },
  {
    id: 'ecs-staging',
    name: '预发布环境',
    type: '计算',
    status: '已停止',
    usage: 0,
    spec: '4 vCPU / 16 GB',
    region: '华东 1',
  },
  {
    id: 'nas-backup',
    name: '备份存储',
    type: '存储',
    status: '运行中',
    usage: 91,
    spec: 'NAS / 10 TB',
    region: '华北 2',
  },
];

export const activities = [
  { id: 1, user: '陈可', action: '发布了平台版本 v2.8.0', time: '12 分钟前' },
  { id: 2, user: '高远', action: '扩容了生产应用集群', time: '38 分钟前' },
  { id: 3, user: '孙悦', action: '更新了 3 条权限策略', time: '1 小时前' },
  { id: 4, user: '林嘉', action: '导出了本月运营报表', time: '2 小时前' },
  { id: 5, user: '曹阳', action: '处理了 2 条告警工单', time: '3 小时前' },
];

export const revenueTrend = [42, 48, 45, 58, 54, 66, 72, 68, 78, 74, 86, 92];
export const userTrend = [120, 132, 128, 145, 152, 149, 168, 175, 182, 190, 201, 214];
