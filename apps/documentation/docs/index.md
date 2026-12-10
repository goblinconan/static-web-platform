---
layout: home

hero:
  name: 多框架静态网站平台
  text: 一套规范，覆盖八类站点
  tagline: Astro、React、Vue 与 VitePress 共享设计令牌、质量门禁与部署流水线
  image:
    src: /logo.svg
    alt: Static Web Platform
  actions:
    - theme: brand
      text: 快速开始
      link: /guide/getting-started
    - theme: alt
      text: 应用模板
      link: /guide/templates

features:
  - title: 多框架并存
    details: Astro 负责内容型站点，React 与 Vue 承载交互型应用，VitePress 提供文档站，统一在 npm Workspaces 中管理。
  - title: 统一设计令牌
    details: 颜色、字体、间距、圆角与语义主题集中在 design-tokens 包中，四类框架共用同一套 CSS 变量。
  - title: 质量门禁
    details: ESLint、Prettier、TypeScript、静态产物校验与 Windows 浏览器验收共同构成交付前的检查清单。
  - title: 静态优先
    details: 所有站点构建为纯静态文件，可部署到任意 CDN 或 Nginx，无需服务端运行时。
  - title: 本地预演
    details: 每个应用有独立端口，可在 Windows 浏览器中完成桌面端与移动端的真实交互验收。
  - title: 面向交付
    details: 构建产物、Nginx 多站点配置、版本发布与回滚方案随平台一起维护。
---

## 平台一览

| 站点            | 技术栈             | 端口 | 类型   |
| --------------- | ------------------ | ---- | ------ |
| 企业官网        | Astro              | 4321 | 内容型 |
| 活动落地页      | Astro              | 4322 | 营销型 |
| 个人作品集      | Astro              | 4323 | 展示型 |
| 运营管理台      | React + Vite       | 4324 | 交互型 |
| 在线工具箱      | React + Vite       | 4325 | 工具型 |
| 数据可视化 Demo | React + ECharts    | 4326 | 可视化 |
| 内部运营台      | Vue + Element Plus | 4327 | 交互型 |
| 平台文档站      | VitePress          | 4328 | 文档型 |

从 [快速开始](/guide/getting-started) 了解环境准备与常用命令，或在 [应用模板](/guide/templates) 中查看每个站点的能力清单。
