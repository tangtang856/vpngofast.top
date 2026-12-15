import './styles/main.css';
import { renderFooter, renderHeader } from './components/layout.js';
import { CATEGORIES } from './data/site.js';
import {
  render404,
  renderAbout,
  renderArticle,
  renderCategory,
  renderContact,
  renderHome,
  renderPrivacy,
  renderSearch,
} from './views/pages.js';

function parseRoute() {
  const raw = window.location.hash.replace(/^#/, '') || '/';
  const [pathPart, queryPart] = raw.split('?');
  const path = pathPart.startsWith('/') ? pathPart : `/${pathPart}`;
  const params = new URLSearchParams(queryPart || '');
  return { path, params };
}

function resolveView(path, params) {
  if (path === '/' || path === '') return renderHome();
  if (path === '/about') return renderAbout();
  if (path === '/contact') return renderContact();
  if (path === '/privacy') return renderPrivacy();
  if (path === '/search') return renderSearch(params.get('q') || '');

  const segments = path.split('/').filter(Boolean);
  if (segments.length === 1 && CATEGORIES[segments[0]]) {
    return renderCategory(segments[0]);
  }
  if (segments.length === 2 && CATEGORIES[segments[0]]) {
    return renderArticle(segments[0], segments[1]);
  }
  return render404();
}

function renderApp() {
  const { path, params } = parseRoute();
  const view = resolveView(path, params);

  document.title = view.title;
  const descEl = document.querySelector('meta[name="description"]');
  if (descEl && view.description) {
    descEl.setAttribute('content', view.description);
  }

  const app = document.getElementById('app');
  if (!app) return;

  app.innerHTML = `
    ${renderHeader(path)}
    <main id="main-content">${view.html}</main>
    ${renderFooter()}
  `;

  const menuBtn = document.getElementById('mobile-menu-btn');
  const drawer = document.getElementById('mobile-drawer');
  if (menuBtn && drawer) {
    menuBtn.addEventListener('click', () => {
      const expanded = menuBtn.getAttribute('aria-expanded') === 'true';
      menuBtn.setAttribute('aria-expanded', String(!expanded));
      drawer.hidden = expanded;
    });
  }

  if (typeof view.afterMount === 'function') {
    view.afterMount();
  }

  window.scrollTo({ top: 0, behavior: 'auto' });
}

window.addEventListener('hashchange', renderApp);
window.addEventListener('DOMContentLoaded', renderApp);
renderApp();
