import { NAV_ITEMS, SITE } from '../data/site.js';

export function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function renderHeader(currentRoute) {
  const isCurrent = (route) =>
    route === '/' ? currentRoute === '/' : currentRoute.startsWith(route);

  const navHtml = NAV_ITEMS.map(
    (item) =>
      `<a href="#${item.route}" class="${isCurrent(item.route) ? 'is-active' : ''}">${item.label}</a>`
  ).join('');

  const mobileLinks = [
    ...NAV_ITEMS,
    { label: '站内搜索', route: '/search' },
    { label: '关于我们', route: '/about' },
    { label: '联系我们', route: '/contact' },
    { label: '隐私说明', route: '/privacy' },
  ]
    .map(
      (item) =>
        `<a href="#${item.route}" class="${isCurrent(item.route) ? 'is-active' : ''}">${item.label}</a>`
    )
    .join('');

  return `
    <header class="site-header">
      <div class="container header-inner">
        <a class="brand" href="#/">
          <span class="brand-mark" aria-hidden="true">VG</span>
          <span>${SITE.name}</span>
        </a>
        <nav class="nav-links" aria-label="主导航">${navHtml}</nav>
        <div class="header-actions">
          <a class="btn btn-secondary" href="#/search">🔍 搜索</a>
          <button type="button" class="mobile-toggle" id="mobile-menu-btn" aria-expanded="false">菜单</button>
        </div>
      </div>
      <div class="mobile-drawer" id="mobile-drawer" hidden>
        <nav class="mobile-drawer-grid" aria-label="移动端导航">${mobileLinks}</nav>
      </div>
    </header>
  `;
}

export function renderFooter() {
  return `
    <footer class="site-footer">
      <div class="container">
        <div class="footer-grid">
          <div>
            <h2>${SITE.name} · ${SITE.domain}</h2>
            <p>围绕「机场 VPN 节点」与「${SITE.coreKeyword}」持续整理服务介绍、方案比较、实测体验与客户端教程。</p>
            <p>联系邮箱：<a href="mailto:${SITE.email}">${SITE.email}</a></p>
          </div>
          <div>
            <h3>内容栏目</h3>
            <ul class="footer-links">
              ${NAV_ITEMS.filter((i) => i.route !== '/')
                .map((i) => `<li><a href="#${i.route}">${i.label}</a></li>`)
                .join('')}
            </ul>
          </div>
          <div>
            <h3>站点信息</h3>
            <ul class="footer-links">
              <li><a href="#/search">站内搜索</a></li>
              <li><a href="#/about">关于我们</a></li>
              <li><a href="#/contact">联系我们</a></li>
              <li><a href="#/privacy">隐私说明</a></li>
              <li><a href="./sitemap.xml">sitemap.xml</a></li>
              <li><a href="./robots.txt">robots.txt</a></li>
            </ul>
          </div>
        </div>
        <div class="footer-bottom">
          <span>© 2026 ${SITE.name} (${SITE.domain}). 基于 Vite 构建。</span>
          <span>套餐价格与节点状态请以服务商实时公告为准。</span>
        </div>
      </div>
    </footer>
  `;
}

export function renderArticleCard(article) {
  return `
    <article class="card">
      <a class="card-media" href="#/${article.category}/${article.slug}" tabindex="-1" aria-hidden="true">
        <img src="${escapeHtml(article.image)}" alt="${escapeHtml(article.imageAlt)}" width="800" height="450" loading="lazy" />
      </a>
      <div class="card-body">
        <div>
          <span class="badge">${escapeHtml(article.categoryLabel || article.category)}</span>
          ${article.featured ? '<span class="badge badge-accent">精选</span>' : ''}
        </div>
        <h3 class="card-title"><a href="#/${article.category}/${article.slug}">${escapeHtml(article.title)}</a></h3>
        <p class="card-excerpt">${escapeHtml(article.description)}</p>
        <div class="card-footer">
          <time datetime="${article.updatedDate}">更新于 ${article.updatedDate}</time>
          <a href="#/${article.category}/${article.slug}">阅读全文 →</a>
        </div>
      </div>
    </article>
  `;
}
