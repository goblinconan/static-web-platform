# 质量门禁

每次交付前都需要通过以下检查，任何一项失败都不应进入部署环节。

## 1. 代码规范

```bash
npm run lint
npm run format:check
```

ESLint 共享配置覆盖 TypeScript、TSX 与 Vue 单文件组件。Vue 文件使用 `vue-eslint-parser` 配合 TypeScript 解析器，模板变量误报已关闭，格式问题交给 Prettier 处理。

## 2. 类型检查

```bash
npm run typecheck
```

- Astro 应用执行 `astro check`
- React 应用执行 `tsc --noEmit`
- Vue 应用执行 `vue-tsc --noEmit`
- 共享包直接使用根目录的 TypeScript 编译器

## 3. 构建

```bash
npm run build
```

根脚本 `scripts/build-all.mjs` 会自动发现 `apps/` 下声明了 `build` 脚本的工作区，并按顺序构建。

## 4. 静态产物校验

```bash
npm run validate
```

`scripts/validate-static.mjs` 会检查：

- 产物目录中是否存在 `index.html`
- 是否混入 `.env`、`node_modules` 等不应发布的文件
- 是否包含私钥、云厂商密钥等敏感信息
- 是否引用 `localhost` 绝对地址
- 是否生成 Source Map
- HTML 中的本地资源与内部链接是否都能找到对应文件
- JS、CSS 单文件与产物体积是否超出预算

VitePress 产物通过各应用 `package.json` 的 `staticWeb.output` 字段声明，默认值为 `dist`。体积预算通过 `staticWeb.budgets` 覆盖默认值，例如数据 Demo 允许更大的 ECharts 主包。

## 5. 自动化测试

```bash
npm test
npm run test:e2e
```

单元测试使用 Vitest，端到端测试使用 Playwright。测试范围、目录约定与新增用例的方法见 [测试体系](/guide/testing)。

## 6. 浏览器验收

仅通过 Linux 下的命令检查不足以证明页面可用。每个站点都需要在 Windows 浏览器中完成真实验收：

- 桌面端与移动端视口
- 路由跳转与页面刷新
- 表单校验、筛选、分页、弹窗等交互
- 明暗主题切换
- 控制台无报错、无 404 资源

平台使用 Playwright 驱动本机 Chrome 执行验收脚本，截图与断言结果作为交付记录的一部分。
