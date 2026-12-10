# 测试体系

平台采用三层验证：单元测试、端到端测试与 Windows 浏览器人工验收。三层职责不同，不能相互替代。

## 单元测试

```bash
npm test
npm run test:watch
```

单元测试使用 Vitest，根目录的 `vitest.config.ts` 收集 `packages/**/src/**/*.test.ts` 与 `apps/**/src/**/*.test.ts`。

当前覆盖：

| 测试文件                                    | 用例数 | 覆盖内容                                                         |
| ------------------------------------------- | ------ | ---------------------------------------------------------------- |
| `packages/shared-utils/src/index.test.ts`   | 11     | `clamp`、`formatNumber`、`debounce`、`isExternalUrl`、`joinPath` |
| `apps/vue-dashboard/src/lib/orders.test.ts` | 10     | 订单关键字筛选、状态筛选、分页切片、状态统计                     |

为了便于测试，订单筛选与分页逻辑从组件中抽离到 `apps/vue-dashboard/src/lib/orders.ts`，组件只负责组合状态与视图。

### 新增单元测试

1. 纯函数优先：把可独立验证的逻辑从组件中抽离到 `lib/` 或共享包
2. 测试文件与被测文件同目录，命名为 `*.test.ts`
3. 覆盖正常路径、边界值与空数据，而不是只覆盖成功分支

## 端到端测试

```bash
npm run build
npm run test:e2e
```

端到端测试使用 Playwright，配置文件为 `e2e/playwright.config.ts`，用例位于 `e2e/tests/`。

| 项目              | 端口 | 覆盖场景                                 |
| ----------------- | ---- | ---------------------------------------- |
| `vue-dashboard`   | 4327 | 登录跳转、订单筛选/创建/删除、主题持久化 |
| `documentation`   | 4328 | 首页与指南导航、本地搜索、深色模式       |
| `react-dashboard` | 4324 | 工作台加载、用户搜索                     |

测试前需要先构建对应应用。Playwright 的 `webServer` 会在端口空闲时自动启动预览服务，本地已运行的预览服务会被直接复用；CI 环境下不复用，保证每次从干净的服务开始。

首次运行前安装浏览器：

```bash
npx playwright install chromium
```

Windows 本机验收使用已安装的 Chrome，通过 `channel: 'chrome'` 启动，不需要额外下载浏览器。

## Windows 浏览器验收

自动化用例覆盖核心路径，但每个批次仍需在 Windows 浏览器完成真实交互验收：

- 桌面端与移动端视口
- 控制台报错与资源 404
- 明暗主题、弹窗、抽屉、表单校验等视觉与交互细节
- 关键页面截图留档

自动化测试失败时先修复问题，不要通过放宽断言绕过。只有单元测试、端到端测试、静态产物校验与 Windows 验收全部通过，才进入提交与部署环节。
