# 目录结构

```text
static-web-platform/
├── apps/                  # 可独立构建的站点
│   ├── corporate-site/    # Astro 企业官网
│   ├── landing-page/      # Astro 活动落地页
│   ├── portfolio/         # Astro 个人作品集
│   ├── react-dashboard/   # React 运营管理台
│   ├── online-toolkit/    # React 在线工具箱
│   ├── data-demo/         # React + ECharts 数据 Demo
│   ├── vue-dashboard/     # Vue + Element Plus 内部运营台
│   └── documentation/     # VitePress 平台文档站
├── deploy/
│   └── nginx/             # 本地多站点 Nginx 配置
├── e2e/                   # Playwright 配置与端到端用例
├── packages/
│   ├── design-tokens/     # 颜色、字体、间距、语义主题变量
│   ├── shared-config/     # ESLint、Prettier、TypeScript 基础配置
│   ├── shared-types/      # 跨应用复用的类型定义
│   └── shared-utils/      # 格式化、校验等通用函数
├── scripts/
│   ├── build-all.mjs      # 批量构建所有应用
│   ├── typecheck-all.mjs  # 批量执行类型检查
│   ├── validate-static.mjs# 构建产物、链接与体积预算校验
│   └── release.mjs        # 发布、回滚与版本列表
├── vitest.config.ts       # Vitest 单元测试配置
└── package.json           # Workspaces 与根级脚本
```

## 应用内部约定

Astro 应用以 `src/pages` 作为路由入口，React 与 Vue 应用以 `src/main.tsx` 或 `src/main.ts` 作为挂载入口，VitePress 以 `docs` 作为文档根目录。

每个应用都满足：

- 独立的 `package.json` 与构建脚本
- 独立的开发端口
- 构建产物可通过纯静态服务器直接托管
- 共享 `@static-web/design-tokens` 的主题变量

## 共享包

`packages/shared-config` 导出的 ESLint 配置同时支持 TypeScript、TSX 与 Vue 单文件组件，根目录的 `eslint.config.mjs` 直接复用。

`packages/design-tokens` 只存放原始色板与语义变量，应用层通过 Tailwind 的 `@theme inline` 或原生 CSS 变量使用，不直接引用基础色值。
