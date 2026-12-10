export const site = {
  name: '星澜科技',
  tagline: '让企业数字化落地更稳、更快',
  description:
    '星澜科技专注企业数字化转型，提供智能制造平台、数据中台、云原生运维与智能客服解决方案，服务超过 300 家企业客户。',
  url: 'https://www.example.com',
  email: 'hello@example.com',
  phone: '400-000-0000',
  address: '上海市浦东新区世纪大道 100 号',
  nav: [
    { label: '首页', href: '/' },
    { label: '关于我们', href: '/about' },
    { label: '产品与方案', href: '/products' },
    { label: '新闻动态', href: '/news' },
    { label: '联系我们', href: '/contact' },
  ],
};

export const stats = [
  { value: '12 年', label: '行业交付经验' },
  { value: '300+', label: '服务企业客户' },
  { value: '99.99%', label: '平台可用性 SLA' },
  { value: '40+', label: '覆盖城市' },
];

export type ProductIcon = 'factory' | 'database' | 'cloud' | 'bot';

export interface Product {
  icon: ProductIcon;
  title: string;
  summary: string;
  points: string[];
}

export const products: Product[] = [
  {
    icon: 'factory',
    title: '智能制造平台',
    summary: '打通设备、产线与 ERP，实现生产全过程可视化与质量追溯。',
    points: ['设备联网与数据采集', '生产排程与工单协同', '质量追溯与异常预警'],
  },
  {
    icon: 'database',
    title: '数据中台',
    summary: '统一指标口径与数据资产，让经营分析从周级缩短到分钟级。',
    points: ['多源数据集成', '指标与标签体系', '自助式分析看板'],
  },
  {
    icon: 'cloud',
    title: '云原生运维',
    summary: '以容器与可观测性为核心，构建稳定、弹性、可演进的基础设施。',
    points: ['Kubernetes 平台建设', '全链路监控告警', '成本与容量治理'],
  },
  {
    icon: 'bot',
    title: '智能客服',
    summary: '基于大模型与知识库，提升服务响应效率与客户满意度。',
    points: ['多渠道统一接入', '知识库与意图识别', '人机协同工作台'],
  },
];

export const advantages = [
  {
    title: '业务优先',
    description: '从业务目标出发设计方案，先跑通价值闭环，再逐步扩展技术边界。',
  },
  {
    title: '交付可控',
    description: '标准化实施方法与里程碑管理，关键节点可验证、可回溯、可审计。',
  },
  {
    title: '长期陪伴',
    description: '提供从规划、建设到运营的持续服务，帮助团队真正把系统用起来。',
  },
];

export const testimonials = [
  {
    quote: '数据中台上线后，管理层每天都能看到实时经营指标，决策效率明显提升。',
    author: '某大型制造集团 · 信息化负责人',
  },
  {
    quote: '项目按里程碑推进，三个月完成核心产线数字化改造，超出我们的预期。',
    author: '某新能源企业 · 运营总监',
  },
  {
    quote: '运维平台让故障定位从小时级缩短到分钟级，团队终于从救火中解放出来。',
    author: '某互联网服务平台 · 技术负责人',
  },
];
