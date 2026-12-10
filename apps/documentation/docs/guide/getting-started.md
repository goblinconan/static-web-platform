# 快速开始

## 环境要求

- Node.js >= 26（当前基线 26.14 LTS）
- npm >= 11（当前基线 12.2.3）
- 推荐在 WSL2 的 Arch Linux 中开发，Windows 浏览器负责验收

```bash
node -v
npm -v
```

## 安装依赖

仓库使用 npm Workspaces 管理：

```bash
cd /home/archuser/projects/static-web-platform
npm install
```

## 启动单个应用

每个应用都有独立的开发端口：

```bash
# 企业官网
npm run dev -w @static-web/corporate-site

# 运营管理台（React）
npm run dev -w @static-web/react-dashboard

# 内部运营台（Vue）
npm run dev -w @static-web/vue-dashboard

# 平台文档站
npm run dev -w @static-web/documentation
```

启动后在 Windows 浏览器访问对应端口即可，例如 `http://localhost:4327`。

## 根级命令

| 命令                   | 作用                                     |
| ---------------------- | ---------------------------------------- |
| `npm run lint`         | 全仓 ESLint 检查，包含 `.vue` 单文件组件 |
| `npm run format:check` | Prettier 格式校验                        |
| `npm run typecheck`    | 各工作区类型检查                         |
| `npm test`             | 运行 Vitest 单元测试                     |
| `npm run test:e2e`     | 运行 Playwright 端到端测试               |
| `npm run build`        | 按应用依次构建                           |
| `npm run validate`     | 校验构建产物、链接与体积预算             |

## 推荐工作流

1. 在应用目录内开发并自测
2. 运行 `npm run lint && npm run typecheck && npm test`
3. 运行 `npm run build && npm run validate && npm run test:e2e`
4. 在 Windows 浏览器完成桌面端与移动端验收
5. 提交代码，等待部署流水线发布

更多细节见 [目录结构](/guide/structure) 与 [质量门禁](/guide/quality)。
