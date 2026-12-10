import { ArrowLeftRight, ArrowRight, Braces, Table2, Type } from 'lucide-react';
import { Link } from 'react-router-dom';

const tools = [
  {
    to: '/json',
    title: 'JSON 工具',
    description: '格式化、压缩与校验 JSON，定位语法错误并导出文件。',
    features: ['格式化 / 压缩', '语法校验提示', '复制与下载'],
    icon: Braces,
  },
  {
    to: '/text',
    title: '文本处理',
    description: '统计字符与行数，批量完成大小写、去重、排序等操作。',
    features: ['字符 / 行数统计', '大小写转换', '去重与排序'],
    icon: Type,
  },
  {
    to: '/codec',
    title: '编解码',
    description: 'Base64 与 URL 编码解码，支持中文等多字节字符。',
    features: ['Base64 编解码', 'URL 编解码', '一键复制'],
    icon: ArrowLeftRight,
  },
  {
    to: '/csv',
    title: 'CSV 转换',
    description: '导入 CSV 文件，预览数据并转换为 JSON 或重新导出。',
    features: ['拖拽导入文件', '数据预览', 'CSV / JSON 导出'],
    icon: Table2,
  },
];

export function HomePage() {
  return (
    <div>
      <section className="py-10 sm:py-14">
        <p className="text-xs font-semibold tracking-[0.2em] text-brand uppercase">纯前端工具集</p>
        <h1 className="mt-4 max-w-2xl text-3xl leading-tight font-semibold tracking-tight text-ink sm:text-4xl">
          常用小工具，打开即用
        </h1>
        <p className="mt-4 max-w-xl text-base leading-relaxed text-subtle">
          无需登录、无需上传。所有转换与计算都在浏览器本地完成，关闭页面后数据不会保留。
        </p>
      </section>

      <section className="grid gap-4 sm:grid-cols-2">
        {tools.map((tool) => (
          <Link
            key={tool.to}
            to={tool.to}
            className="card group flex flex-col p-6 transition-colors hover:border-brand"
          >
            <div className="flex items-start justify-between">
              <span className="flex h-11 w-11 items-center justify-center rounded-md bg-brand-soft text-brand">
                <tool.icon className="h-5 w-5" />
              </span>
              <ArrowRight className="h-4 w-4 text-faint transition-transform group-hover:translate-x-0.5 group-hover:text-brand" />
            </div>
            <h2 className="mt-4 text-lg font-semibold text-ink">{tool.title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-subtle">{tool.description}</p>
            <ul className="mt-4 flex flex-wrap gap-1.5">
              {tool.features.map((feature) => (
                <li key={feature} className="rounded-full bg-muted px-2.5 py-1 text-xs text-subtle">
                  {feature}
                </li>
              ))}
            </ul>
          </Link>
        ))}
      </section>

      <section className="mt-10 rounded-lg border border-line bg-surface p-6">
        <h2 className="text-sm font-semibold text-ink">关于这个模板</h2>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-subtle">
          本工具箱使用 React + Vite 构建，路由为客户端路由。部署时由 Nginx 提供静态文件与 SPA
          回退，不依赖任何常驻 Node.js 服务。
        </p>
      </section>
    </div>
  );
}
