# 构建与部署

所有应用都构建为纯静态文件，可以部署到任意静态服务器、对象存储或 CDN。

## 构建产物

| 应用              | 产物目录                                  |
| ----------------- | ----------------------------------------- |
| `corporate-site`  | `apps/corporate-site/dist`                |
| `landing-page`    | `apps/landing-page/dist`                  |
| `portfolio`       | `apps/portfolio/dist`                     |
| `react-dashboard` | `apps/react-dashboard/dist`               |
| `online-toolkit`  | `apps/online-toolkit/dist`                |
| `data-demo`       | `apps/data-demo/dist`                     |
| `vue-dashboard`   | `apps/vue-dashboard/dist`                 |
| `documentation`   | `apps/documentation/docs/.vitepress/dist` |

执行根级构建：

```bash
npm run build
npm run validate
```

## 本地预演

构建完成后可以用预览命令模拟生产环境：

```bash
npm run preview -w @static-web/vue-dashboard
npm run preview -w @static-web/documentation
```

预览端口与开发端口一致，便于在 Windows 浏览器中直接验收。

## Nginx 多站点

内容型站点直接托管静态文件：

```nginx
server {
    listen 80;
    server_name www.example.com;
    root /srv/static-web/corporate-site/current;
    index index.html;

    location / {
        try_files $uri $uri/ =404;
    }
}
```

单页应用需要回退到入口文件：

```nginx
server {
    listen 80;
    server_name admin.example.com;
    root /srv/static-web/vue-dashboard/current;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }
}
```

带哈希的静态资源可以设置长期缓存：

```nginx
location /assets/ {
    expires 1y;
    add_header Cache-Control "public, immutable";
}
```

## 版本发布与回滚

建议使用版本目录加软链接的方式发布：

```text
/srv/static-web/vue-dashboard/
├── releases/
│   ├── 20261210-101500/
│   └── 20261209-180000/
└── current -> releases/20261210-101500
```

发布时上传新版本目录并切换 `current` 软链接；回滚时把软链接指回上一个版本，再执行 `nginx -s reload` 即可。该方案将在后续部署阶段落地为脚本。
