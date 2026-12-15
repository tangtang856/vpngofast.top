# VPNGofast (`vpngofast.top`) Vite 项目

围绕「机场 VPN 节点」与「首选机场VPN推荐」构建的轻量级 **Vite**（Vanilla ES Modules + 原生 CSS）站点。

## 目录结构

```text
├── index.html               # Vite 入口文件
├── package.json             # 仅依赖 vite
├── vite.config.js           # Vite 配置（base: './' 相对路径构建）
├── public/
│   ├── favicon.svg          # 站点图标
│   ├── robots.txt           # 抓取规则
│   ├── sitemap.xml          # 站点地图
│   └── images/              # SVG 封面与示意图
└── src/
    ├── main.js              # 路由与页面挂载入口
    ├── styles/main.css      # 原生 CSS 样式
    ├── data/site.js         # 站点配置与栏目定义
    ├── data/articles.js     # 文章数据（推荐/排行/测评/知识/教程/博客）
    ├── components/layout.js # 页眉、页脚与文章卡片组件
    └── views/pages.js       # 首页、栏目页、文章页、搜索与辅助页面视图
```

## 本地开发、构建与部署

```bash
# 安装依赖
npm install

# 本地开发预览（默认 http://localhost:5173）
npm run dev

# 构建生产包到 dist/
npm run build

# 预览 dist/ 构建产物
npm run preview
```

构建生成的 `dist/` 目录为纯静态产物（`base: './'` 相对路径），可直接上传至 Cloudflare Pages、Vercel、Netlify 或 Nginx 部署到 `vpngofast.top`。
