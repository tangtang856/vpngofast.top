import { escapeHtml, renderArticleCard } from '../components/layout.js';
import { ARTICLES, getArticle, getArticlesByCategory, getFeaturedArticles } from '../data/articles.js';
import { CATEGORIES, SITE } from '../data/site.js';

function enrich(article) {
  return {
    ...article,
    categoryLabel: CATEGORIES[article.category]?.label || article.category,
  };
}

export function renderHome() {
  const featured = getFeaturedArticles().map(enrich);
  const categoryCards = Object.values(CATEGORIES)
    .map(
      (cat) => `
      <article class="card">
        <div class="card-body">
          <span class="badge" style="align-self:flex-start;">${cat.badge}</span>
          <h3 class="card-title"><a href="#/${cat.key}">${cat.label}</a></h3>
          <p class="card-excerpt">${cat.description}</p>
          <div class="card-footer">
            <span>${getArticlesByCategory(cat.key).length} 篇文章</span>
            <a href="#/${cat.key}">进入栏目 →</a>
          </div>
        </div>
      </article>
    `
    )
    .join('');

  return {
    title: SITE.title,
    description: SITE.description,
    html: `
      <section class="hero">
        <div class="container hero-grid">
          <div>
            <span class="hero-badge">机场 VPN 节点 · 选型 · 实测 · 教程</span>
            <h1>首选机场VPN推荐与节点使用全指南</h1>
            <p>VPNGofast（vpngofast.top）面向普通读者整理机场 VPN 节点服务介绍、方案对比、晚高峰实测、传输协议知识与客户端配置教程，帮助你在众多套餐中清晰选型。</p>
            <div class="hero-actions">
              <a class="btn btn-primary" href="#/recommendations">浏览机场推荐</a>
              <a class="btn btn-secondary" href="#/rankings">查看综合排行</a>
              <a class="btn btn-secondary" href="#/tutorials">客户端教程</a>
            </div>
          </div>
          <div class="hero-visual">
            <img src="./images/hero-network.svg" alt="VPNGofast 机场 VPN 节点架构与栏目导航示意图" width="640" height="400" />
          </div>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <div class="section-header">
            <h2>主要栏目导航</h2>
            <a href="#/search">全站检索 →</a>
          </div>
          <div class="grid-3">${categoryCards}</div>
        </div>
      </section>

      <section class="section" style="background:var(--surface);border-top:1px solid var(--border);">
        <div class="container">
          <div class="section-header">
            <h2>精选推荐与核心指南</h2>
            <a href="#/recommendations">全部推荐 →</a>
          </div>
          <div class="grid-3">${featured.map(renderArticleCard).join('')}</div>
        </div>
      </section>
    `,
  };
}

export function renderCategory(catKey) {
  const meta = CATEGORIES[catKey];
  if (!meta) return render404();
  const list = getArticlesByCategory(catKey).map(enrich);

  return {
    title: `${meta.label} - ${SITE.coreKeyword} | ${SITE.name}`,
    description: meta.description,
    html: `
      <div class="container">
        <nav class="breadcrumbs" aria-label="面包屑导航">
          <ol><li><a href="#/">首页</a></li><li><span>${meta.label}</span></li></ol>
        </nav>
        <section class="page-banner">
          <span class="badge">${meta.badge}</span>
          <h1>${meta.label}</h1>
          <p>${meta.description}</p>
        </section>
        <div class="grid-3" style="margin-bottom:2.5rem;">
          ${list.map(renderArticleCard).join('')}
        </div>
      </div>
    `,
  };
}

export function renderArticle(catKey, slug) {
  const article = getArticle(catKey, slug);
  if (!article) return render404();
  const meta = CATEGORIES[catKey];

  return {
    title: `${article.title} | ${SITE.name}`,
    description: article.description,
    html: `
      <div class="container">
        <nav class="breadcrumbs" aria-label="面包屑导航">
          <ol>
            <li><a href="#/">首页</a></li>
            <li><a href="#/${catKey}">${meta.label}</a></li>
            <li><span>${escapeHtml(article.title)}</span></li>
          </ol>
        </nav>
        <article class="article-panel">
          <header class="article-header">
            <a class="badge" href="#/${catKey}">${meta.label}</a>
            <h1>${escapeHtml(article.title)}</h1>
            <div class="article-meta">
              <span>作者：VPNGofast 编辑部</span>
              <span>发布：${article.publishDate}</span>
              <span>更新：${article.updatedDate}</span>
            </div>
          </header>
          <aside class="info-notice">
            <strong>信息时效与维护说明</strong>
            <ul>
              <li>最近核验时间：${article.lastVerified}</li>
              ${article.statusNote ? `<li>${escapeHtml(article.statusNote)}</li>` : ''}
            </ul>
          </aside>
          <div class="prose">${article.body}</div>
        </article>
      </div>
    `,
  };
}

export function renderSearch(initialQuery = '') {
  return {
    title: `站内搜索 | ${SITE.name}`,
    description: '搜索 VPNGofast 全站关于机场 VPN 推荐、测评、协议知识与客户端教程。',
    html: `
      <div class="container">
        <nav class="breadcrumbs"><ol><li><a href="#/">首页</a></li><li><span>站内搜索</span></li></ol></nav>
        <section class="article-panel">
          <h1 style="margin-top:0;">站内搜索</h1>
          <form class="search-form" id="search-form">
            <input class="search-input" id="search-input" type="search" value="${escapeHtml(initialQuery)}" placeholder="输入关键词，如：专线、Clash、流媒体..." />
            <button class="btn btn-primary" type="submit">搜索</button>
          </form>
          <p id="search-status" style="color:var(--text-muted);font-size:0.9rem;"></p>
          <div id="search-results" class="grid-2"></div>
        </section>
      </div>
    `,
    afterMount() {
      const input = document.getElementById('search-input');
      const form = document.getElementById('search-form');
      const status = document.getElementById('search-status');
      const results = document.getElementById('search-results');

      const runSearch = (q) => {
        const keyword = (q || '').trim().toLowerCase();
        const matched = (keyword
          ? ARTICLES.filter((a) =>
              [a.title, a.description, ...(a.tags || [])].join(' ').toLowerCase().includes(keyword)
            )
          : ARTICLES
        ).map(enrich);

        if (status) {
          status.textContent = keyword
            ? `关键词「${q}」共匹配到 ${matched.length} 篇内容。`
            : `共收录 ${ARTICLES.length} 篇内容，输入关键词可实时筛选。`;
        }
        if (results) {
          results.innerHTML = matched.length
            ? matched.map(renderArticleCard).join('')
            : '<p style="color:var(--text-secondary);">未找到匹配内容，请更换关键词。</p>';
        }
      };

      runSearch(initialQuery);
      input?.addEventListener('input', () => runSearch(input.value));
      form?.addEventListener('submit', (e) => {
        e.preventDefault();
        runSearch(input?.value || '');
      });
    },
  };
}

export function renderAbout() {
  return {
    title: `关于我们 | ${SITE.name}`,
    description: '了解 VPNGofast（vpngofast.top）的内容编辑与核验原则。',
    html: `
      <div class="container">
        <nav class="breadcrumbs"><ol><li><a href="#/">首页</a></li><li><span>关于我们</span></li></ol></nav>
        <article class="article-panel prose">
          <h1 style="margin-top:0;">关于 VPNGofast（vpngofast.top）</h1>
          <p>VPNGofast 围绕「首选机场VPN推荐」主题，整理机场 VPN 节点服务介绍、线路原理、方案对比与客户端教程。</p>
          <h2>信息核验说明</h2>
          <p>每篇涉及套餐参数或实测体验的文章均标注最近核验时间，实际购买前请以服务商官网实时公告为准。</p>
        </article>
      </div>
    `,
  };
}

export function renderContact() {
  return {
    title: `联系我们 | ${SITE.name}`,
    description: '通过官方邮箱向 VPNGofast 提交内容勘误或信息更新建议。',
    html: `
      <div class="container">
        <nav class="breadcrumbs"><ol><li><a href="#/">首页</a></li><li><span>联系我们</span></li></ol></nav>
        <article class="article-panel prose">
          <h1 style="margin-top:0;">联系我们</h1>
          <p>如发现套餐信息变动或内容勘误，欢迎联系：<a href="mailto:${SITE.email}"><strong>${SITE.email}</strong></a></p>
        </article>
      </div>
    `,
  };
}

export function renderPrivacy() {
  return {
    title: `隐私说明 | ${SITE.name}`,
    description: 'VPNGofast（vpngofast.top）的隐私保护与数据处理声明。',
    html: `
      <div class="container">
        <nav class="breadcrumbs"><ol><li><a href="#/">首页</a></li><li><span>隐私说明</span></li></ol></nav>
        <article class="article-panel prose">
          <h1 style="margin-top:0;">隐私说明</h1>
          <p>本站不要求注册账号，不收集用户的姓名、手机号、支付信息或代理订阅链接，站内搜索在本地浏览器执行。</p>
        </article>
      </div>
    `,
  };
}

export function render404() {
  return {
    title: `页面未找到 (404) | ${SITE.name}`,
    description: '访问的页面不存在，请返回首页继续浏览。',
    html: `
      <div class="container">
        <div class="article-panel" style="text-align:center;padding:3rem 1.5rem;">
          <span class="badge">404 Not Found</span>
          <h1>抱歉，页面未找到</h1>
          <p style="color:var(--text-secondary);">你访问的路径不存在或已调整，请返回首页或使用站内搜索。</p>
          <div style="display:flex;justify-content:center;gap:0.75rem;margin-top:1.25rem;">
            <a class="btn btn-primary" href="#/">返回首页</a>
            <a class="btn btn-secondary" href="#/search">站内搜索</a>
          </div>
        </div>
      </div>
    `,
  };
}
