# 构建与部署

所有应用都构建为纯静态文件，通过 Nginx 以多站点方式托管。平台已内置版本发布、原子切换与回滚脚本。

## 构建产物

| 应用              | 产物目录                                  | 部署方式 |
| ----------------- | ----------------------------------------- | -------- |
| `corporate-site`  | `apps/corporate-site/dist`                | 静态页面 |
| `landing-page`    | `apps/landing-page/dist`                  | 静态页面 |
| `portfolio`       | `apps/portfolio/dist`                     | 静态页面 |
| `react-dashboard` | `apps/react-dashboard/dist`               | SPA 回退 |
| `online-toolkit`  | `apps/online-toolkit/dist`                | SPA 回退 |
| `data-demo`       | `apps/data-demo/dist`                     | SPA 回退 |
| `vue-dashboard`   | `apps/vue-dashboard/dist`                 | SPA 回退 |
| `documentation`   | `apps/documentation/docs/.vitepress/dist` | 静态页面 |

执行构建与校验：

```bash
npm run build
npm run validate
```

## 版本发布

发布根目录默认为 `/srv/static-web`，可通过 `STATIC_WEB_ROOT` 覆盖。每个应用使用版本目录加 `current` 软链接：

```text
/srv/static-web/vue-dashboard/
├── releases/
│   ├── 20261210-124743/
│   │   ├── index.html
│   │   └── release.json
│   └── 20261210-124939/
└── current -> releases/20261210-124939
```

### 常用命令

```bash
# 构建、校验并发布全部应用
node scripts/release.mjs publish all

# 只发布单个应用，跳过构建
node scripts/release.mjs publish vue-dashboard --no-build

# 查看版本列表与当前版本
node scripts/release.mjs list

# 回滚到上一个版本
node scripts/release.mjs rollback vue-dashboard

# 回滚到指定版本
node scripts/release.mjs rollback vue-dashboard 20261210-124743
```

也可通过 npm 脚本调用：

```bash
npm run release -- publish all
```

### 发布流程

1. 依次构建选中的应用并执行 `validate`
2. 将产物复制到 `releases/<时间戳>`，写入 `release.json`（提交号、时间、文件数、体积）
3. 创建临时软链接后原子替换 `current`
4. 按 `STATIC_WEB_KEEP`（默认 5）清理旧版本，不删除当前版本

`current` 切换是原子的，发布过程不会出现半个版本；Nginx 始终读取 `current`。

## Nginx 多站点

仓库中的 `deploy/nginx/static-web.local.conf` 使用 8081–8088 端口做本地预演：

| 端口 | 应用         | 回退策略                |
| ---- | ------------ | ----------------------- |
| 8081 | 企业官网     | 静态页面 + 404          |
| 8082 | 活动落地页   | 静态页面 + 404          |
| 8083 | 个人作品集   | 静态页面 + 404          |
| 8084 | React 管理台 | SPA 回退到 `index.html` |
| 8085 | 在线工具箱   | SPA 回退到 `index.html` |
| 8086 | 数据 Demo    | SPA 回退到 `index.html` |
| 8087 | Vue 运营台   | SPA 回退到 `index.html` |
| 8088 | 文档站       | 静态页面 + 404          |

安装配置：

```bash
sudo mkdir -p /etc/nginx/conf.d
sudo ln -sfn "$PWD/deploy/nginx/static-web.local.conf" /etc/nginx/conf.d/static-web.conf
sudo nginx -t && sudo systemctl reload nginx
```

Arch Linux 默认的 `nginx.conf` 不包含 `conf.d`，需要在 `http {}` 中加入：

```nginx
include /etc/nginx/conf.d/*.conf;
```

每个站点都配置了：

- 带哈希资源的长期缓存：`Cache-Control: public, max-age=31536000, immutable`
- gzip 压缩：HTML、CSS、JS、JSON、XML、SVG
- 安全响应头：`X-Content-Type-Options`、`Referrer-Policy`
- 独立访问日志与错误日志
- SPA 路由回退或 404 页面

## 生产环境

本地预演配置可直接改造为生产配置：

1. 将 `listen 8081` 改为 `listen 80` 或 `listen 443 ssl`
2. 为每个 `server` 设置真实 `server_name`
3. 配置证书与 HTTPS 跳转
4. 用 systemd 管理 Nginx，发布后执行 `sudo nginx -t && sudo systemctl reload nginx`

发布目录权限需保证 Nginx 工作进程可读：

```bash
sudo chown -R archuser:archuser /srv/static-web
```

## 发布检查清单

1. `npm run lint && npm run format:check && npm run typecheck`
2. `npm test && npm run build && npm run validate && npm run test:e2e`
3. Windows 浏览器完成桌面端与移动端验收
4. `node scripts/release.mjs publish all`
5. `sudo nginx -t && sudo systemctl reload nginx`
6. 抽查各端口首页、SPA 直达路由、静态资源缓存与 404

第 1–3 步已在 B5 固化为常规门禁，第 4–6 步在 B6 完成预演并记录在 [验收报告](/report/acceptance)。
