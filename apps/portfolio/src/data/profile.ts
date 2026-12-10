export const profile = {
  name: '林清越',
  roles: ['产品设计师', '前端工程师'],
  intro:
    '我关注复杂业务系统的体验设计，也写代码把它真正实现出来。过去 6 年，我为金融、制造与数据产品设计并交付了 20 多个项目。',
  location: '上海 · 可远程',
  email: 'hello@linqingyue.design',
  github: 'https://github.com/example',
  availability: '目前开放 2027 Q1 的合作机会',
};

export const skills = [
  {
    title: '产品设计',
    items: ['用户研究', '交互设计', '信息架构', '设计系统', '可用性测试'],
  },
  {
    title: '前端开发',
    items: ['TypeScript', 'React', 'Astro', 'Tailwind CSS', 'Vite'],
  },
  {
    title: '数据与可视化',
    items: ['ECharts', 'D3 基础', '指标体系', '数据看板设计'],
  },
];

export type ProjectCategory = '产品设计' | '前端开发' | '数据可视化';

export interface Project {
  slug: string;
  title: string;
  category: ProjectCategory;
  summary: string;
  year: string;
  role: string;
  stack: string[];
  gradient: string;
  challenge: string;
  approach: string[];
  results: { value: string; label: string }[];
}

export const projects: Project[] = [
  {
    slug: 'manufacturing-console',
    title: '智能制造运营控制台',
    category: '产品设计',
    summary: '为多工厂场景重构生产监控界面，让值班人员 3 秒内定位异常产线。',
    year: '2026',
    role: '主设计师 · 前端协作',
    stack: ['React', 'TypeScript', 'ECharts'],
    gradient: 'from-[#1d4ed8] via-[#2563eb] to-[#38bdf8]',
    challenge:
      '原有系统在一屏内展示 40 多个指标，值班人员需要反复切换页面才能确认异常来源，平均定位时间超过 5 分钟。',
    approach: [
      '通过现场观察与访谈，梳理出“发现异常 - 确认影响 - 指派处理”的核心链路。',
      '重构信息层级：首屏只保留产线状态、异常数量与关键趋势，细节下钻到侧滑面板。',
      '与前端共同定义图表交互规范，保证告警颜色在多屏环境下保持一致。',
    ],
    results: [
      { value: '5 分钟 → 40 秒', label: '异常定位时间' },
      { value: '+32%', label: '值班人员操作效率' },
      { value: '4.6 / 5', label: '内部满意度评分' },
    ],
  },
  {
    slug: 'data-catalog',
    title: '企业数据资产目录',
    category: '产品设计',
    summary: '让业务人员像搜索商品一样找到可信数据，减少跨部门取数沟通成本。',
    year: '2025',
    role: '交互设计 · 设计系统',
    stack: ['Figma', 'React', 'Tailwind CSS'],
    gradient: 'from-[#0f766e] via-[#0d9488] to-[#5eead4]',
    challenge:
      '数据资产分散在多个系统，业务方不知道有哪些表可用，分析师每周要花大量时间回答重复的取数问题。',
    approach: [
      '建立以“业务主题”为核心的导航结构，弱化技术表名，突出指标含义与责任人。',
      '设计搜索与筛选组合，支持按更新频率、数据质量分级快速筛选。',
      '补充数据详情页的血缘关系可视化，帮助用户判断数据可信度。',
    ],
    results: [
      { value: '-45%', label: '重复取数咨询' },
      { value: '1,200+', label: '收录数据资产' },
      { value: '3 周', label: '从设计到上线' },
    ],
  },
  {
    slug: 'observability-dashboard',
    title: '云原生可观测性看板',
    category: '数据可视化',
    summary: '把指标、日志与链路整合到同一视图，帮助运维团队快速完成故障复盘。',
    year: '2026',
    role: '可视化设计 · 前端实现',
    stack: ['ECharts', 'TypeScript', 'Vite'],
    gradient: 'from-[#312e81] via-[#4f46e5] to-[#a5b4fc]',
    challenge: '监控工具各自为政，故障发生时需要在多个系统之间跳转，复盘时很难还原完整时间线。',
    approach: [
      '以时间轴为主线索，将指标突刺、告警事件与发布记录对齐展示。',
      '为不同角色提供预设视图：值班工程师关注实时告警，负责人关注趋势与影响范围。',
      '优化大数据量下的渲染性能，保证 30 天数据仍可流畅缩放。',
    ],
    results: [
      { value: '70%', label: '复盘准备时间减少' },
      { value: '12 个', label: '接入系统' },
      { value: '60fps', label: '交互帧率' },
    ],
  },
  {
    slug: 'design-system',
    title: '跨端设计系统 2.0',
    category: '前端开发',
    summary: '统一三个业务线的组件与设计令牌，让新页面交付周期缩短一半。',
    year: '2025',
    role: '设计系统负责人',
    stack: ['React', 'TypeScript', 'Storybook'],
    gradient: 'from-[#9a3412] via-[#ea580c] to-[#fdba74]',
    challenge: '不同业务线各自维护组件，样式与交互不一致，重复开发严重，品牌升级时改动成本极高。',
    approach: [
      '与品牌团队共建颜色、字体与间距令牌，先统一底层变量。',
      '按使用频率梳理组件优先级，优先沉淀表单、表格与反馈类组件。',
      '建立 Storybook 文档与视觉回归测试，保证升级可控。',
    ],
    results: [
      { value: '48 个', label: '标准化组件' },
      { value: '-50%', label: '页面交付周期' },
      { value: '3 条', label: '业务线统一接入' },
    ],
  },
  {
    slug: 'field-tool',
    title: '现场巡检移动工具',
    category: '前端开发',
    summary: '为一线巡检人员设计的离线优先工具，弱网环境下也能稳定完成打卡与上报。',
    year: '2024',
    role: '前端负责人',
    stack: ['React', 'IndexedDB', 'PWA'],
    gradient: 'from-[#166534] via-[#16a34a] to-[#86efac]',
    challenge: '工厂车间网络不稳定，原有网页工具经常提交失败，巡检记录需要二次补录。',
    approach: [
      '采用离线优先架构，本地暂存记录，网络恢复后自动同步。',
      '重新设计巡检流程，将高频操作压缩到 3 步以内。',
      '增加大按钮与高对比模式，适配戴手套操作与强光环境。',
    ],
    results: [
      { value: '99.2%', label: '记录提交成功率' },
      { value: '-60%', label: '单次巡检耗时' },
      { value: '800+', label: '日均使用人数' },
    ],
  },
  {
    slug: 'growth-analytics',
    title: '增长分析工作台',
    category: '数据可视化',
    summary: '把渠道、转化与留存数据整合成可对话的分析工作台，支持业务自助探索。',
    year: '2024',
    role: '产品设计 · 数据可视化',
    stack: ['ECharts', 'React', 'Zod'],
    gradient: 'from-[#7c2d12] via-[#c2410c] to-[#fdba74]',
    challenge: '增长团队依赖分析师临时取数，问题从提出到拿到数据平均需要 2 天，错过最佳决策窗口。',
    approach: [
      '抽象出渠道、漏斗与留存三类高频分析模板，降低使用门槛。',
      '设计指标解释与口径提示，避免误读数据。',
      '支持将分析结果一键保存为看板，便于团队共享。',
    ],
    results: [
      { value: '2 天 → 10 分钟', label: '取数周期' },
      { value: '+3.4x', label: '自助分析使用率' },
      { value: '18 个', label: '标准分析模板' },
    ],
  },
];

export const experience = [
  {
    period: '2023 - 至今',
    company: '独立顾问 / 自由职业',
    role: '产品设计与前端交付',
    description: '为制造与数据产品团队提供设计咨询与前端实现，主导 6 个从 0 到 1 的项目。',
  },
  {
    period: '2020 - 2023',
    company: '某企业服务公司',
    role: '高级产品设计师',
    description: '负责数据中台与运维产品的体验设计，推动设计系统在三条业务线落地。',
  },
  {
    period: '2018 - 2020',
    company: '某互联网平台',
    role: '交互设计师',
    description: '参与商家后台与增长工具设计，建立可用性测试流程。',
  },
];
