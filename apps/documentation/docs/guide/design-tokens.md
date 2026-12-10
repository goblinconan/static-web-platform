# 设计令牌

设计令牌集中在 `packages/design-tokens`，分为两层：原始色板与语义变量。业务代码只使用语义变量，切换主题时不需要改动组件。

## 分层结构

```text
packages/design-tokens/src/
├── colors.css      # 原始色板：--sw-blue-600、--sw-slate-900 等
├── typography.css  # 字体族、字号、行高、字重
├── spacing.css     # 间距刻度
├── radius.css      # 圆角刻度
├── themes.css      # 语义变量与深色主题
└── index.css       # 统一入口
```

## 语义变量

| 变量                                            | 用途             |
| ----------------------------------------------- | ---------------- |
| `--sw-bg-page`                                  | 页面背景         |
| `--sw-bg-surface`                               | 卡片与面板背景   |
| `--sw-bg-muted`                                 | 次级背景、悬停态 |
| `--sw-text-primary`                             | 主要文本         |
| `--sw-text-secondary`                           | 次要文本         |
| `--sw-text-muted`                               | 辅助说明文本     |
| `--sw-border`                                   | 边框与分隔线     |
| `--sw-primary`                                  | 品牌主色         |
| `--sw-success` / `--sw-warning` / `--sw-danger` | 状态色           |

## 在应用中使用

React 与 Vue 应用通过 Tailwind 4 的 `@theme inline` 映射语义变量：

```css
@import 'tailwindcss';
@import '@static-web/design-tokens/index.css';

@theme inline {
  --color-page: var(--sw-bg-page);
  --color-surface: var(--sw-bg-surface);
  --color-ink: var(--sw-text-primary);
  --color-brand: var(--sw-primary);
}
```

之后即可使用 `bg-page`、`bg-surface`、`text-ink`、`text-brand` 等工具类。

## 主题切换

主题由根节点的 `data-theme` 属性驱动：

```ts
document.documentElement.dataset.theme = 'dark';
```

主题偏好写入 `localStorage` 的 `static-web-theme` 键。React、Astro 与 Vue 模板保持同一套约定，避免跨框架行为不一致。

Element Plus 与 VitePress 的主题变量在各自入口处做了桥接：

- Vue 应用将 `--el-color-primary` 等变量映射到 `--sw-*`
- VitePress 将 `--vp-c-brand-*` 映射到品牌色

## 扩展规则

1. 新增基础色只写进 `colors.css`，不直接写进组件
2. 新增业务语义色写进 `themes.css`，并同时补齐深色主题
3. 组件中禁止出现硬编码色值，除非是纯装饰性渐变
