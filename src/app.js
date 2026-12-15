(function () {
  var SITE = {
    name: 'VPNGofast',
    domain: 'vpngofast.top',
    url: 'https://vpngofast.top',
    email: 'xintangtang888@gmail.com',
    telegram: '@xintangtang',
    telegramUrl: 'https://t.me/xintangtang',
    coreKeyword: '首选机场VPN推荐',
    title: 'VPNGofast · 首选机场VPN推荐与节点评测指南',
    description:
      'VPNGofast（vpngofast.top）聚焦机场 VPN 节点与首选机场VPN推荐，汇总 16 家主流机场品牌的价格、月度流量、线路类型、优惠码与直达入口。',
  };

  var BRANDS = [
    {
      id: 'breezenet',
      rank: 1,
      name: '微风网络 Breezenet',
      line: 'IEPL/IPLC 专线',
      price: '¥8/月起',
      traffic: '200 GB/月',
      unitPrice: '¥0.04/GB',
      score: '9.5',
      coupon: 'weifeng90',
      affUrl: 'https://edp01.breezenetaff.com/#/?code=h4GlIXwC',
      audience: '高性价比入门首选、流媒体与 AI 工具用户',
      summary: '以 ¥8/月起提供 200GB 充沛流量，采用 IEPL/IPLC 主干线路与 VLESS 协议，兼顾低门槛与高峰稳定性。',
    },
    {
      id: 'twilight',
      rank: 2,
      name: '暮光网络',
      line: '专线节点 / VLESS',
      price: '¥20/月起',
      traffic: '120 GB/月',
      unitPrice: '¥0.167/GB',
      score: '9.3',
      coupon: '',
      affUrl: 'https://varnexa.twilightaff.com/#/?code=8EtJCnBT',
      audience: '多设备家庭、4K 视频与日常办公用户',
      summary: '部署亚太及欧美专线节点并支持 VLESS 协议，¥20/月起提供 120GB 月度配额。',
    },
    {
      id: 'flycat',
      rank: 3,
      name: '飞猫云',
      line: 'IEPL/IPLC + 优质中转',
      price: '¥7/月起',
      traffic: '150 GB/月',
      unitPrice: '¥0.047/GB',
      score: '9.3',
      coupon: 'flycat888',
      affUrl: 'https://flycat1.flycatvipaff.cc/#/?code=MlwqPqcx',
      audience: '预算有限的学生群体与新手入门用户',
      summary: '年付折算约 ¥7/月起可享 150GB 流量，混合调度 IEPL/IPLC 专线与优质中转，提供新手一键导入支持。',
    },
    {
      id: 'dalaoyun',
      rank: 4,
      name: '大佬云',
      line: '优质骨干中转 / 专线',
      price: '¥18/月起',
      traffic: '180 GB/月',
      unitPrice: '¥0.10/GB',
      score: '9.4',
      coupon: '',
      affUrl: 'https://a01vipaff.dalaoyunaff.com/#/?code=4hCcAB8H',
      audience: '跨境电商、团队办公与高码率视频用户',
      summary: '配备高等级抗封锁骨干网与多线容灾，¥18/月起享 180GB 流量，支持 Hysteria2 等新协议。',
    },
    {
      id: 'worryfree',
      rank: 5,
      name: '无忧',
      line: 'IPLC 专线',
      price: '¥19/月起',
      traffic: '100 GB/月',
      unitPrice: '¥0.19/GB',
      score: '9.3',
      coupon: 'wuyou666',
      affUrl: 'https://wep01.worryfreeaff.com/#/?code=oGi9FQ0J',
      audience: '预算 20 元以内追求 IPLC 专线质量的轻中度用户',
      summary: '¥19/月起即可体验 IPLC 专线与 100GB 月度流量，适合日常办公、查阅资料与轻量影音。',
    },
    {
      id: 'civet',
      rank: 6,
      name: '灵猫',
      line: 'IPLC 专线',
      price: '¥25/月起',
      traffic: '150 GB/月',
      unitPrice: '¥0.167/GB',
      score: '9.3',
      coupon: '',
      affUrl: 'https://vip02.civetaff.com/#/?code=SXY8qyrG',
      audience: '对稳定性要求较高的办公人士与 4K 剧迷',
      summary: '采用 IPLC 专线传输，¥25/月起含 150GB 月度流量，整体连接稳定流畅。',
    },
    {
      id: 'flashleap',
      rank: 7,
      name: '闪跃 FlashLeap',
      line: 'IPLC 纯专线',
      price: '¥24/月起',
      traffic: '150 GB/月',
      unitPrice: '¥0.16/GB',
      score: '9.4',
      coupon: 'shanyue',
      affUrl: 'https://vip02.flashleapaff.com/#/?code=8ZIV6HQ3',
      audience: '外服联机玩家、对延迟与晚高峰极度敏感人群',
      summary: '采用 IPLC 纯专线架构，¥24/月起提供 150GB 月度流量，低延迟与抖动控制表现突出。',
    },
    {
      id: 'firefly',
      rank: 8,
      name: '萤火虫（Firefly）',
      line: '优质线路',
      price: '¥8/月起',
      traffic: '60 GB/月',
      unitPrice: '¥0.133/GB',
      score: '9.2',
      coupon: 'firefly',
      affUrl: 'https://vip02.fireflyaff.com/#/?code=uTKLkAyC',
      audience: '轻度上网、查阅资料与预算有限的学生群体',
      summary: '入门仅 ¥8/月起含 60GB 月度流量，轻量实惠，适合日常查资料或作为备用线路。',
    },
    {
      id: 'kuajie',
      rank: 9,
      name: '跨界',
      line: '全专线架构',
      price: '¥20/月起',
      traffic: '120 GB/月',
      unitPrice: '¥0.167/GB',
      score: '9.3',
      coupon: '',
      affUrl: 'https://vip02.kuajieaff.com/#/?code=gUdHVaoC',
      audience: '跨境电商、多任务跨设备办公与极简连接用户',
      summary: '采用全专线架构，¥20/月起提供 120GB 月度流量，兼顾多设备并发与稳定响应。',
    },
    {
      id: 'invisible',
      rank: 10,
      name: '隐形人',
      line: 'IEPL 纯专线',
      price: '¥24/月起',
      traffic: '144 GB/月',
      unitPrice: '¥0.167/GB',
      score: '9.6',
      coupon: 'yxr888',
      affUrl: 'https://varnexa.invisibleaff.com/#/?code=5BkMj6bD',
      audience: '跨境办公团队、ChatGPT 与晚高峰高稳定需求用户',
      summary: '主打企业级 IEPL 纯专线架构，标配 144GB 月度起步流量，支持主流流媒体与 AI 服务访问。',
    },
    {
      id: 'flyv',
      rank: 11,
      name: '飞V',
      line: '优化线路',
      price: '¥4.9/月起',
      traffic: '100 GB/月',
      unitPrice: '¥0.049/GB',
      score: '9.1',
      coupon: '',
      affUrl: 'https://varnexa.flyvaff.com/#/?code=Ks7qO8qe',
      audience: '极低预算入门人群与备用节点需求者',
      summary: '低至 ¥4.9/月起提供 100GB 月度流量，单 GB 仅 ¥0.049，适合作为低成本入门或备用线路。',
    },
    {
      id: 'laddercloud',
      rank: 12,
      name: '梯子云 LadderCloud',
      line: '优化中转 / 专线',
      price: '¥25/月起',
      traffic: '125 GB/月',
      unitPrice: '¥0.20/GB',
      score: '9.2',
      coupon: '',
      affUrl: 'https://varnexa.ladderaff.com/#/?code=eC6eLAbq',
      audience: '大流量下载、多设备分享与日常重度影音用户',
      summary: '优化中转与专线结合，¥25/月起提供 125GB 流量，适合多设备日常使用。',
    },
    {
      id: 'wavenet',
      rank: 13,
      name: '浪网 WaveNet',
      line: '自研客户端优化线路',
      price: '¥30/月起',
      traffic: '150 GB/月',
      unitPrice: '¥0.20/GB',
      score: '9.4',
      coupon: '',
      affUrl: 'https://varnexa.wavenetaff.com/#/?code=8fwQQBdy',
      audience: '高码率视频与追求省心自研客户端的重度用户',
      summary: '提供自研客户端与优化线路，¥30/月起含 150GB 流量，适合高频影音与长期主力使用。',
    },
    {
      id: 'lingdong',
      rank: 14,
      name: '灵动云',
      line: '优化节点',
      price: '¥20/月起',
      traffic: '100 GB/月',
      unitPrice: '¥0.20/GB',
      score: '9.2',
      coupon: '',
      affUrl: 'https://varnexa.lingdongaff.com/#/?code=kd4yTgUr',
      audience: '追求简单省心与流量均衡的日常办公用户',
      summary: '¥20/月起含 100GB 月度流量，节点调度均衡，适合日常办公与轻度流媒体娱乐。',
    },
    {
      id: 'globalcloud',
      rank: 15,
      name: '全球云',
      line: '中转优化',
      price: '¥20/月起',
      traffic: '120 GB/月',
      unitPrice: '¥0.167/GB',
      score: '9.2',
      coupon: 'tt88',
      affUrl: 'https://sswdh.gcvipaff.com/#/?code=8N1mSmYo',
      audience: '日常网络浏览与中等流量流媒体用户',
      summary: '中转优化线路，¥20/月起提供 120GB 月度流量，支持优惠码 tt88。',
    },
    {
      id: 'ttyjsq',
      rank: 16,
      name: '跳跳鱼加速器',
      line: '不限流量专线 / 专属福利',
      price: '永久 6 折',
      traffic: '不限流量上限',
      unitPrice: '不限流量',
      score: '9.7',
      coupon: '本站注册永久6折',
      affUrl: 'https://www.ttyjsq.com/?code=XCPE7CZT',
      audience: '不限流量刚需用户、高频影音与日常稳定使用（限单设备登录）',
      summary:
        '最大优势为不限制流量上限；每日签到领 30 分钟免费时长；通过本站链接注册无论新购或续费永久享 6 折优惠；邀请双方各得 1 天 VIP，好友购买 VIP 再赠所购天数 1/3 时长（可累计）。注意：账号仅限单设备登录，严禁多设备同时登入。',
    },
  ];

  var CATEGORIES = {
    recommendations: {
      key: 'recommendations',
      label: '机场推荐',
      badge: '选型推荐',
      description: '基于 16 家主流机场品牌的价格、月度流量与线路特征，按预算与用途整理的选型指南。',
    },
    rankings: {
      key: 'rankings',
      label: '机场排行',
      badge: '综合榜单',
      description: '完整对比 16 款机场 VPN 节点的起步价格、月度流量、单 GB 均价、线路架构与优惠码。',
    },
    reviews: {
      key: 'reviews',
      label: '机场测评',
      badge: '深度实测',
      description: '围绕 IEPL/IPLC 专线与高性价比中转节点的实测表现、流媒体解锁与套餐拆解。',
    },
    knowledge: {
      key: 'knowledge',
      label: '知识库',
      badge: '原理科普',
      description: '通俗解释直连、公网中转、IEPL/IPLC 专线以及 Shadowsocks、Trojan、VLESS、Hysteria2 协议。',
    },
    tutorials: {
      key: 'tutorials',
      label: '使用教程',
      badge: '实操指南',
      description: 'Windows、macOS、iOS 主流客户端的订阅导入、规则分流设置与常见问题排查。',
    },
    blog: {
      key: 'blog',
      label: '博客文章',
      badge: '专题文章',
      description: '机场选购避坑清单、月付/年付续费策略与日常安全使用建议。',
    },
  };

  var NAV_ITEMS = [
    { label: '首页', route: '/' },
    { label: '机场推荐', route: '/recommendations' },
    { label: '机场排行', route: '/rankings' },
    { label: '机场测评', route: '/reviews' },
    { label: '知识库', route: '/knowledge' },
    { label: '使用教程', route: '/tutorials' },
    { label: '博客文章', route: '/blog' },
  ];

  var ARTICLES = window.VPNGOFAST_ARTICLES || [];

  function esc(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function enrich(article) {
    return Object.assign({}, article, {
      categoryLabel: (CATEGORIES[article.category] && CATEGORIES[article.category].label) || article.category,
    });
  }

  function getByCat(cat) {
    return ARTICLES.filter(function (a) { return a.category === cat; }).map(enrich);
  }

  function renderBrandCard(b) {
    return (
      '<article class="brand-card">' +
      '<div class="brand-card-head">' +
      '<div><span class="badge">#' + b.rank + ' · ' + esc(b.line) + '</span>' +
      '<h3 style="margin-top:0.4rem;"><a href="#/reviews/brand-review-' + b.rank + '" style="color:inherit;">' + esc(b.name) + '</a></h3></div>' +
      '<span class="badge badge-accent">★ ' + esc(b.score) + '</span>' +
      '</div>' +
      '<div class="brand-metrics">' +
      '<div><strong>' + esc(b.price) + '</strong><span>起步价格</span></div>' +
      '<div><strong>' + esc(b.traffic) + '</strong><span>月度流量</span></div>' +
      '<div><strong>' + esc(b.unitPrice) + '</strong><span>单 GB 均价</span></div>' +
      '</div>' +
      '<p class="brand-desc">' + esc(b.summary) + '</p>' +
      '<div style="font-size:0.82rem;color:var(--text-muted);">适合：' + esc(b.audience) + '</div>' +
      '<div class="brand-actions">' +
      (b.coupon ? '<span class="coupon-tag">优惠: ' + esc(b.coupon) + '</span>' : '<span style="font-size:0.8rem;color:var(--text-muted);">常规套餐直购</span>') +
      '<div style="display:flex;gap:0.45rem;">' +
      '<a class="btn btn-secondary" style="padding:0.42rem 0.7rem;font-size:0.84rem;" href="#/reviews/brand-review-' + b.rank + '">深度测评</a>' +
      '<a class="btn btn-primary" style="padding:0.42rem 0.75rem;font-size:0.84rem;" href="' + esc(b.affUrl) + '" target="_blank" rel="nofollow sponsored noopener noreferrer">官网 →</a>' +
      '</div></div></article>'
    );
  }

  function renderBrandTable(list) {
    var rows = list.map(function (b) {
      return (
        '<tr>' +
        '<td><strong>' + b.rank + '</strong></td>' +
        '<td><strong><a href="#/reviews/brand-review-' + b.rank + '" style="color:inherit;">' + esc(b.name) + '</a></strong></td>' +
        '<td>' + esc(b.line) + '</td>' +
        '<td><strong>' + esc(b.price) + '</strong></td>' +
        '<td>' + esc(b.traffic) + '</td>' +
        '<td>' + esc(b.unitPrice) + '</td>' +
        '<td>' + (b.coupon ? '<code>' + esc(b.coupon) + '</code>' : '—') + '</td>' +
        '<td><a href="#/reviews/brand-review-' + b.rank + '">测评</a> · <a href="' + esc(b.affUrl) + '" target="_blank" rel="nofollow sponsored noopener noreferrer">官网 →</a></td>' +
        '</tr>'
      );
    }).join('');

    return (
      '<div class="table-wrap"><table class="compare-table">' +
      '<thead><tr><th>#</th><th>品牌名称</th><th>线路类型</th><th>起步价格</th><th>月度流量</th><th>单 GB 均价</th><th>优惠码</th><th>官网入口</th></tr></thead>' +
      '<tbody>' + rows + '</tbody></table></div>'
    );
  }

  function renderCard(article) {
    return (
      '<article class="card">' +
      '<a class="card-media" href="#/' + article.category + '/' + article.slug + '" tabindex="-1" aria-hidden="true">' +
      '<img src="' + esc(article.image) + '" alt="' + esc(article.imageAlt) + '" width="800" height="450" loading="lazy" />' +
      '</a>' +
      '<div class="card-body">' +
      '<div><span class="badge">' + esc(article.categoryLabel) + '</span>' +
      (article.featured ? ' <span class="badge badge-accent">精选</span>' : '') +
      '</div>' +
      '<h3 class="card-title"><a href="#/' + article.category + '/' + article.slug + '">' + esc(article.title) + '</a></h3>' +
      '<p class="card-excerpt">' + esc(article.description) + '</p>' +
      '<div class="card-footer"><time datetime="' + article.updatedDate + '">更新于 ' + article.updatedDate + '</time>' +
      '<a href="#/' + article.category + '/' + article.slug + '">阅读全文 →</a></div>' +
      '</div></article>'
    );
  }

  function renderHeader(currentRoute) {
    function isCurrent(route) {
      return route === '/' ? currentRoute === '/' : currentRoute.indexOf(route) === 0;
    }

    var navHtml = NAV_ITEMS.map(function (item) {
      return '<a href="#' + item.route + '" class="' + (isCurrent(item.route) ? 'is-active' : '') + '">' + item.label + '</a>';
    }).join('');

    var mobileHtml = NAV_ITEMS.concat([
      { label: '机场对比器', route: '/compare' },
      { label: '站内搜索', route: '/search' },
      { label: '关于我们', route: '/about' },
      { label: '联系我们', route: '/contact' },
      { label: '隐私说明', route: '/privacy' },
    ]).map(function (item) {
      return '<a href="#' + item.route + '" class="' + (isCurrent(item.route) ? 'is-active' : '') + '">' + item.label + '</a>';
    }).join('');

    return (
      '<header class="site-header"><div class="container header-inner">' +
      '<a class="brand" href="#/"><span class="brand-mark" aria-hidden="true">VG</span><span>' + SITE.name + '</span></a>' +
      '<nav class="nav-links" aria-label="主导航">' + navHtml + '</nav>' +
      '<div class="header-actions">' +
      '<a class="btn btn-secondary" href="#/compare" style="padding:0.45rem 0.85rem;font-size:0.88rem;">⚖️ 机场对比器</a>' +
      '<button type="button" class="btn btn-primary" id="contact-modal-btn" style="padding:0.45rem 0.85rem;font-size:0.88rem;">💬 联络我们</button>' +
      '<a class="btn btn-secondary" href="#/search" style="padding:0.45rem 0.85rem;font-size:0.88rem;">🔍 搜索</a>' +
      '<button type="button" class="mobile-toggle" id="mobile-menu-btn" aria-expanded="false">菜单</button></div></div>' +
      '<div class="mobile-drawer" id="mobile-drawer" hidden><nav class="mobile-drawer-grid" aria-label="移动端导航">' + mobileHtml + '</nav></div>' +
      '</header>'
    );
  }

  function renderFooter() {
    var catLinks = NAV_ITEMS.filter(function (i) { return i.route !== '/'; })
      .map(function (i) { return '<li><a href="#' + i.route + '">' + i.label + '</a></li>'; })
      .join('');

    return (
      '<footer class="site-footer"><div class="container"><div class="footer-grid">' +
      '<div><h2>' + SITE.name + ' · ' + SITE.domain + '</h2>' +
      '<p>围绕「机场 VPN 节点」与「' + SITE.coreKeyword + '」汇总 16 款主流机场的价格、流量、线路对比与客户端教程。</p>' +
      '<p>Gmail：<a href="mailto:' + SITE.email + '">' + SITE.email + '</a><br />Telegram：<a href="' + SITE.telegramUrl + '" target="_blank" rel="noopener noreferrer">' + SITE.telegram + '</a></p></div>' +
      '<div><h3>内容栏目</h3><ul class="footer-links">' + catLinks + '</ul></div>' +
      '<div><h3>站点信息</h3><ul class="footer-links">' +
      '<li><a href="#/search">站内搜索</a></li><li><a href="#/about">关于我们</a></li>' +
      '<li><a href="#/contact">联系我们</a></li><li><a href="#/privacy">隐私说明</a></li>' +
      '</ul></div></div>' +
      '<div class="footer-bottom"><span>© 2026 ' + SITE.name + ' (' + SITE.domain + ').</span><span>套餐价格与流量以各服务商官网实时公告为准。</span></div>' +
      '</div></footer>'
    );
  }

  function renderHome() {
    var featured = ARTICLES.filter(function (a) { return a.featured; }).map(enrich);
    var quickStrip = Object.keys(CATEGORIES).map(function (key) {
      var cat = CATEGORIES[key];
      var count = getByCat(key).length;
      return (
        '<a class="quick-pill" href="#/' + key + '">' +
        '<strong>' + cat.label + '</strong>' +
        '<span>' + cat.badge + ' · ' + count + ' 篇</span>' +
        '</a>'
      );
    }).join('');

    return {
      title: SITE.title,
      description: SITE.description,
      html:
        '<section class="hero"><div class="container hero-grid">' +
        '<div><span class="hero-badge">16 家精选品牌 · 150 篇文章 + 60 篇教程</span>' +
        '<h1>首选机场VPN推荐与节点选型全指南</h1>' +
        '<p>VPNGofast（vpngofast.top）系统对比微风网络、暮光网络、飞猫云、大佬云、跳跳鱼加速器等 16 款机场 VPN 节点的起步价格、月度流量、线路架构与专属福利，助你快速选出高性价比方案。</p>' +
        '<div class="hero-actions">' +
        '<a class="btn btn-primary" href="#/recommendations">浏览 16 款推荐</a>' +
        '<a class="btn btn-secondary" href="#/rankings">查看完整排行表</a>' +
        '<a class="btn btn-secondary" href="#/tutorials">60 篇客户端教程</a>' +
        '</div></div>' +
        '<div class="hero-dynamic-panel" aria-label="黑金专线节点调度控制台">' +
        '<div class="hero-panel-top">' +
        '<span class="live-indicator"><span class="live-dot"></span><span>VPNGofast · 专线调度引擎</span></span>' +
        '<div class="route-tabs" role="tablist">' +
        '<button type="button" class="route-tab is-active" data-route-mode="iepl">IEPL 专线</button>' +
        '<button type="button" class="route-tab" data-route-mode="bgp">BGP 中转</button>' +
        '<button type="button" class="route-tab" data-route-mode="rule">智能分流</button>' +
        '</div></div>' +
        '<div class="lux-metrics-grid">' +
        '<div class="lux-metric"><span>在线可用率</span><strong id="lux-sla">99.9%</strong></div>' +
        '<div class="lux-metric"><span>峰值吞吐</span><strong id="lux-bw">268 Mbps</strong></div>' +
        '<div class="lux-metric"><span>核验品牌</span><strong>16 家</strong></div>' +
        '</div>' +
        '<svg class="hero-svg-flow" viewBox="0 0 560 190" width="560" height="190" role="img" aria-label="黑金专线节点调度拓扑">' +
        '<defs><linearGradient id="goldLine" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#f59e0b"/><stop offset="100%" stop-color="#fde68a"/></linearGradient></defs>' +
        '<path class="flow-line-fast" d="M126 95 C 175 95, 185 40, 224 40" stroke="url(#goldLine)" stroke-width="2.5" fill="none"/>' +
        '<path class="flow-line" d="M126 95 L 224 95" stroke="#38bdf8" stroke-width="2.2" fill="none"/>' +
        '<path class="flow-line" d="M126 95 C 175 95, 185 150, 224 150" stroke="#10b981" stroke-width="2.2" fill="none"/>' +
        '<path class="flow-line-fast" d="M356 40 C 395 40, 405 95, 434 95" stroke="url(#goldLine)" stroke-width="2.5" fill="none"/>' +
        '<path class="flow-line" d="M356 95 L 434 95" stroke="#38bdf8" stroke-width="2.2" fill="none"/>' +
        '<path class="flow-line" d="M356 150 C 395 150, 405 95, 434 95" stroke="#10b981" stroke-width="2.2" fill="none"/>' +
        '<rect class="node-glow" x="18" y="67" width="108" height="56" rx="10" fill="#111827" stroke="#fbbf24" stroke-width="1.5"/>' +
        '<text x="72" y="92" text-anchor="middle" font-size="13" font-weight="700" fill="#fde68a">本地终端</text>' +
        '<text x="72" y="110" text-anchor="middle" font-size="10" fill="#94a3b8">Win / Mac / iOS</text>' +
        '<rect class="node-glow" x="224" y="18" width="132" height="44" rx="9" fill="#1e1b4b" stroke="#fbbf24"/>' +
        '<text x="290" y="45" text-anchor="middle" font-size="12" font-weight="700" fill="#fde68a">IEPL / IPLC 纯专线</text>' +
        '<rect x="224" y="73" width="132" height="44" rx="9" fill="#0f172a" stroke="#38bdf8"/>' +
        '<text x="290" y="100" text-anchor="middle" font-size="12" font-weight="700" fill="#e0f2fe">多线 BGP 中转</text>' +
        '<rect x="224" y="128" width="132" height="44" rx="9" fill="#064e3b" stroke="#34d399"/>' +
        '<text x="290" y="155" text-anchor="middle" font-size="12" font-weight="700" fill="#d1fae5">客户端规则分流</text>' +
        '<rect class="node-glow" x="434" y="44" width="108" height="102" rx="10" fill="#111827" stroke="#fbbf24" stroke-width="1.5"/>' +
        '<text x="488" y="74" text-anchor="middle" font-size="12" font-weight="700" fill="#fde68a">全球节点</text>' +
        '<text x="488" y="96" text-anchor="middle" font-size="11" fill="#f8fafc">香港 · 日本</text>' +
        '<text x="488" y="116" text-anchor="middle" font-size="11" fill="#cbd5e1">新加坡 · 美国</text>' +
        '<text x="488" y="135" text-anchor="middle" font-size="10" fill="#fbbf24">4K · AI · 办公</text>' +
        '</svg>' +
        '<div class="latency-bars" id="hero-latency-bars">' +
        '<div class="latency-item"><span>香港节点</span><strong data-lat="hk">32 ms</strong><div class="latency-track"><div class="latency-fill" data-fill="hk" style="width:94%;"></div></div></div>' +
        '<div class="latency-item"><span>日本节点</span><strong data-lat="jp">46 ms</strong><div class="latency-track"><div class="latency-fill" data-fill="jp" style="width:88%;"></div></div></div>' +
        '<div class="latency-item"><span>新加坡</span><strong data-lat="sg">58 ms</strong><div class="latency-track"><div class="latency-fill" data-fill="sg" style="width:82%;"></div></div></div>' +
        '<div class="latency-item"><span>美国节点</span><strong data-lat="us">138 ms</strong><div class="latency-track"><div class="latency-fill" data-fill="us" style="width:68%;"></div></div></div>' +
        '</div>' +
        '<div class="lux-spotlight">' +
        '<span id="hero-route-note">IEPL 专线代表：微风网络（¥8/月起）· 隐形人 · 闪跃</span>' +
        '<a href="#/rankings">查看完整排行 →</a>' +
        '</div>' +
        '</div>' +
        '</div></section>' +

        '<section class="section" style="padding-bottom:0;"><div class="container">' +
        '<div class="quick-strip">' + quickStrip + '</div>' +
        '</div></section>' +

        '<section class="section"><div class="container">' +
        '<div class="section-header"><h2>16 款机场 VPN 价格与流量速览</h2><a href="#/rankings">查看详细榜单 →</a></div>' +
        renderBrandTable(BRANDS) +
        '</div></section>' +

        '<section class="section"><div class="container">' +
        '<div class="section-header"><h2>首选机场VPN推荐卡片（共 ' + BRANDS.length + ' 家）</h2><a href="#/recommendations">按场景选型 →</a></div>' +
        '<div class="brand-grid">' + BRANDS.map(renderBrandCard).join('') + '</div>' +
        '</div></section>' +

        '<section class="section"><div class="container">' +
        '<div class="section-header"><h2>精选指南与使用教程（共 150 篇文章 + 60 篇教程）</h2><a href="#/tutorials">全部 60 篇教程 →</a></div>' +
        '<div class="grid-3">' + featured.slice(0, 6).map(renderCard).join('') + '</div>' +
        '</div></section>',
      afterMount: function () {
        var presets = {
          iepl: {
            sla: '99.9%', bw: '268 Mbps',
            hk: ['32 ms', '94%'], jp: ['46 ms', '88%'], sg: ['58 ms', '82%'], us: ['138 ms', '68%'],
            note: 'IEPL 专线代表：微风网络（¥8/月起）· 隐形人 · 闪跃',
          },
          bgp: {
            sla: '99.4%', bw: '220 Mbps',
            hk: ['45 ms', '84%'], jp: ['62 ms', '76%'], sg: ['74 ms', '70%'], us: ['155 ms', '58%'],
            note: 'BGP 中转代表：大佬云（¥18/月起）· 飞猫云 · 全球云',
          },
          rule: {
            sla: '99.8%', bw: '250 Mbps',
            hk: ['直连 8ms / 34ms', '96%'], jp: ['48 ms', '86%'], sg: ['60 ms', '80%'], us: ['142 ms', '64%'],
            note: '智能规则分流：国内直连不耗流量，海外自动走最优节点',
          },
        };
        document.querySelectorAll('[data-route-mode]').forEach(function (btn) {
          btn.addEventListener('click', function () {
            document.querySelectorAll('[data-route-mode]').forEach(function (b) { b.classList.remove('is-active'); });
            btn.classList.add('is-active');
            var p = presets[btn.getAttribute('data-route-mode')] || presets.iepl;
            var slaEl = document.getElementById('lux-sla');
            var bwEl = document.getElementById('lux-bw');
            if (slaEl) slaEl.textContent = p.sla;
            if (bwEl) bwEl.textContent = p.bw;
            ['hk', 'jp', 'sg', 'us'].forEach(function (k) {
              var latEl = document.querySelector('[data-lat="' + k + '"]');
              var fillEl = document.querySelector('[data-fill="' + k + '"]');
              if (latEl) latEl.textContent = p[k][0];
              if (fillEl) fillEl.style.width = p[k][1];
            });
            var noteEl = document.getElementById('hero-route-note');
            if (noteEl) noteEl.textContent = p.note;
          });
        });
      },
    };
  }

  function renderPagination(catKey, currentPage, totalPages) {
    if (totalPages <= 1) return '';
    var links = '';
    links += currentPage > 1
      ? '<a href="#/' + catKey + '?page=' + (currentPage - 1) + '">上一页</a>'
      : '<span aria-disabled="true">上一页</span>';

    for (var p = 1; p <= totalPages; p++) {
      if (p === currentPage) {
        links += '<span class="is-current" aria-current="page">' + p + '</span>';
      } else {
        links += '<a href="#/' + catKey + '?page=' + p + '">' + p + '</a>';
      }
    }

    links += currentPage < totalPages
      ? '<a href="#/' + catKey + '?page=' + (currentPage + 1) + '">下一页</a>'
      : '<span aria-disabled="true">下一页</span>';

    return '<nav class="pagination" aria-label="分页导航">' + links + '</nav>';
  }

  function renderCategory(catKey, pageNum) {
    var meta = CATEGORIES[catKey];
    if (!meta) return render404();
    var list = getByCat(catKey);
    var pageSize = 12;
    var totalPages = Math.max(1, Math.ceil(list.length / pageSize));
    var currentPage = Math.min(Math.max(1, pageNum || 1), totalPages);
    var start = (currentPage - 1) * pageSize;
    var pageList = list.slice(start, start + pageSize);

    var extra = '';
    if (catKey === 'recommendations' && currentPage === 1) {
      extra = '<h2 style="margin:0 0 1rem;">16 款机场推荐清单</h2><div class="brand-grid" style="margin-bottom:2.25rem;">' + BRANDS.map(renderBrandCard).join('') + '</div>';
    } else if (catKey === 'rankings' && currentPage === 1) {
      extra = '<h2 style="margin:0 0 1rem;">16 款机场综合对比排行表</h2><div style="margin-bottom:2.25rem;">' + renderBrandTable(BRANDS) + '</div>';
    }

    return {
      title: meta.label + (currentPage > 1 ? '（第 ' + currentPage + ' 页）' : '') + ' - ' + SITE.coreKeyword + ' | ' + SITE.name,
      description: meta.description,
      html:
        '<div class="container">' +
        '<nav class="breadcrumbs" aria-label="面包屑导航"><ol><li><a href="#/">首页</a></li><li><span>' + meta.label + '</span></li></ol></nav>' +
        '<section class="page-banner"><span class="badge">' + meta.badge + ' · 共 ' + list.length + ' 篇</span><h1>' + meta.label + '</h1><p>' + meta.description + '</p></section>' +
        extra +
        '<div class="grid-3" style="margin-bottom:1.5rem;">' + pageList.map(renderCard).join('') + '</div>' +
        renderPagination(catKey, currentPage, totalPages) +
        '</div>',
    };
  }

  function getOrderedArticles() {
    var order = ['recommendations', 'rankings', 'reviews', 'knowledge', 'tutorials', 'blog'];
    var list = [];
    order.forEach(function (k) {
      list = list.concat(getByCat(k));
    });
    return list;
  }

  function getRelatedArticles(current, limit) {
    var tagSet = {};
    (current.tags || []).forEach(function (t) { tagSet[t] = true; });
    return ARTICLES.filter(function (a) {
      return !(a.category === current.category && a.slug === current.slug);
    })
      .map(function (a) {
        var score = a.category === current.category ? 2 : 0;
        (a.tags || []).forEach(function (t) {
          if (tagSet[t]) score += 3;
        });
        return { item: enrich(a), score: score };
      })
      .sort(function (x, y) { return y.score - x.score; })
      .slice(0, limit || 4)
      .map(function (x) { return x.item; });
  }

  function renderArticle(catKey, slug) {
    var ordered = getOrderedArticles();
    var idx = -1;
    for (var i = 0; i < ordered.length; i++) {
      if (ordered[i].category === catKey && ordered[i].slug === slug) {
        idx = i;
        break;
      }
    }
    if (idx === -1) return render404();

    var found = ordered[idx];
    var prevArticle = ordered[(idx - 1 + ordered.length) % ordered.length];
    var nextArticle = ordered[(idx + 1) % ordered.length];
    var related = getRelatedArticles(found, 4);
    var meta = CATEGORIES[catKey];

    return {
      title: found.title + ' | ' + SITE.name,
      description: found.description,
      keywords: found.keywords || (found.tags ? found.tags.join(',') : ''),
      html:
        '<div class="container">' +
        '<nav class="breadcrumbs" aria-label="面包屑导航"><ol><li><a href="#/">首页</a></li><li><a href="#/' + catKey + '">' + meta.label + '</a></li><li><span>' + esc(found.title) + '</span></li></ol></nav>' +
        '<article class="article-panel">' +
        '<header class="article-header"><a class="badge" href="#/' + catKey + '">' + meta.label + '</a>' +
        '<h1>' + esc(found.title) + '</h1>' +
        '<div class="article-meta"><span>作者：VPNGofast 编辑部</span><span>发布：' + found.publishDate + '</span><span>更新：' + found.updatedDate + '</span><span>当前进度：第 ' + (idx + 1) + ' / ' + ordered.length + ' 篇</span></div></header>' +
        '<aside class="info-notice"><strong>信息时效与维护说明</strong><ul><li>最近核验时间：' + found.lastVerified + '</li>' +
        (found.statusNote ? '<li>' + esc(found.statusNote) + '</li>' : '') + '</ul></aside>' +
        '<div class="prose">' + found.body + '</div>' +
        '<div class="article-inline-links">' +
        '<strong>站内快捷通道（内链导航）</strong>' +
        '<div class="article-inline-links-row">' +
        '<a href="#/recommendations">16 款首选机场VPN推荐 →</a>' +
        '<a href="#/rankings">价格与流量排行表 →</a>' +
        '<a href="#/reviews">品牌深度测评 →</a>' +
        '<a href="#/knowledge">协议与专线知识库 →</a>' +
        '<a href="#/tutorials">60 篇客户端教程 →</a>' +
        '<a href="#/search">站内搜索 →</a>' +
        '</div></div>' +
        '<nav class="article-pager" aria-label="上一篇与下一篇文章">' +
        '<a class="pager-card" href="#/' + prevArticle.category + '/' + prevArticle.slug + '">' +
        '<span class="pager-label">← 上一篇（' + esc(prevArticle.categoryLabel) + '）</span>' +
        '<span class="pager-title">' + esc(prevArticle.title) + '</span></a>' +
        '<a class="pager-card is-next" href="#/' + nextArticle.category + '/' + nextArticle.slug + '">' +
        '<span class="pager-label">下一篇（' + esc(nextArticle.categoryLabel) + '） →</span>' +
        '<span class="pager-title">' + esc(nextArticle.title) + '</span></a>' +
        '</nav>' +
        '<section class="related-section" aria-label="相关文章推荐">' +
        '<h2 style="margin:0 0 1rem;font-size:1.2rem;">相关推荐阅读</h2>' +
        '<div class="grid-2">' + related.map(renderCard).join('') + '</div>' +
        '</section>' +
        '</article></div>',
    };
  }

  function renderSearch(initialQuery) {
    return {
      title: '站内搜索 | ' + SITE.name,
      description: '搜索 15 款机场品牌价格流量、测评、协议知识与客户端教程。',
      html:
        '<div class="container">' +
        '<nav class="breadcrumbs"><ol><li><a href="#/">首页</a></li><li><span>站内搜索</span></li></ol></nav>' +
        '<section class="article-panel"><h1 style="margin-top:0;">站内搜索</h1>' +
        '<form class="search-form" id="search-form">' +
        '<input class="search-input" id="search-input" type="search" value="' + esc(initialQuery || '') + '" placeholder="输入品牌或关键词，如：微风、隐形人、IEPL、¥8..." />' +
        '<button class="btn btn-primary" type="submit">搜索</button></form>' +
        '<p id="search-status" style="color:var(--text-muted);font-size:0.9rem;"></p>' +
        '<div id="search-brand-results" class="brand-grid" style="margin-bottom:1.5rem;"></div>' +
        '<div id="search-results" class="grid-2"></div></section></div>',
      afterMount: function () {
        var input = document.getElementById('search-input');
        var form = document.getElementById('search-form');
        var status = document.getElementById('search-status');
        var brandBox = document.getElementById('search-brand-results');
        var results = document.getElementById('search-results');

        function runSearch(q) {
          var kw = (q || '').trim().toLowerCase();
          var matchedBrands = kw
            ? BRANDS.filter(function (b) {
                return [b.name, b.line, b.price, b.traffic, b.summary, b.audience, b.coupon].join(' ').toLowerCase().indexOf(kw) !== -1;
              })
            : BRANDS;

          var matchedArticles = (kw
            ? ARTICLES.filter(function (a) {
                return [a.title, a.description].concat(a.tags || []).join(' ').toLowerCase().indexOf(kw) !== -1;
              })
            : ARTICLES
          ).map(enrich);

          if (status) {
            status.textContent = kw
              ? '关键词「' + q + '」匹配到 ' + matchedBrands.length + ' 家品牌与 ' + matchedArticles.length + ' 篇文章。'
              : '共收录 ' + BRANDS.length + ' 家机场品牌与 ' + ARTICLES.length + ' 篇指南，输入关键词可实时筛选。';
          }
          if (brandBox) brandBox.innerHTML = matchedBrands.map(renderBrandCard).join('');
          if (results) results.innerHTML = matchedArticles.length
            ? matchedArticles.slice(0, 24).map(renderCard).join('')
            : '<p style="color:var(--text-secondary);">未找到匹配内容，请更换关键词。</p>';
        }

        runSearch(initialQuery || '');
        if (input) input.addEventListener('input', function () { runSearch(input.value); });
        if (form) form.addEventListener('submit', function (e) { e.preventDefault(); runSearch(input ? input.value : ''); });
      },
    };
  }

  function renderCompare() {
    var optionsHtml = function (selectedId) {
      return BRANDS.map(function (b) {
        return '<option value="' + b.id + '"' + (b.id === selectedId ? ' selected' : '') + '>#' + b.rank + ' ' + esc(b.name) + ' (' + esc(b.price) + ')</option>';
      }).join('');
    };

    return {
      title: '机场对比器 - 16 款机场价格流量线路在线横向对比 | ' + SITE.name,
      description: '自由挑选 2 至 4 家机场 VPN 品牌进行并排横向对比，直观对比起步价格、月度流量、单 GB 均价、线路架构、优惠码与适用人群。',
      keywords: '机场对比器,机场VPN对比,机场价格对比,专线机场对比,首选机场VPN推荐',
      html:
        '<div class="container">' +
        '<nav class="breadcrumbs" aria-label="面包屑导航"><ol><li><a href="#/">首页</a></li><li><span>机场对比器</span></li></ol></nav>' +
        '<section class="page-banner"><span class="badge">交互工具 · 16 家品牌自由对比</span><h1>机场对比器</h1><p>任选最多 4 家机场品牌进行并排参数对比，快速看清价格、月度流量、线路架构与专属福利差异。</p></section>' +
        '<section class="article-panel" style="margin-top:0;">' +
        '<div class="compare-toolbar">' +
        '<div class="compare-presets">' +
        '<strong style="font-size:0.88rem;">快捷方案：</strong>' +
        '<button type="button" class="btn btn-secondary" style="padding:0.35rem 0.7rem;font-size:0.82rem;" data-cmp-preset="breezenet,flycat,firefly,flyv">10元内高性价比</button>' +
        '<button type="button" class="btn btn-secondary" style="padding:0.35rem 0.7rem;font-size:0.82rem;" data-cmp-preset="breezenet,worryfree,flashleap,invisible">IEPL / IPLC 专线</button>' +
        '<button type="button" class="btn btn-secondary" style="padding:0.35rem 0.7rem;font-size:0.82rem;" data-cmp-preset="ttyjsq,dalaoyun,twilight,wavenet">不限流量 & 主力档</button>' +
        '</div>' +
        '<div class="compare-selects">' +
        '<div class="compare-select-group"><label for="cmp-1">对比品牌 1</label><select id="cmp-1">' + optionsHtml('breezenet') + '</select></div>' +
        '<div class="compare-select-group"><label for="cmp-2">对比品牌 2</label><select id="cmp-2">' + optionsHtml('dalaoyun') + '</select></div>' +
        '<div class="compare-select-group"><label for="cmp-3">对比品牌 3</label><select id="cmp-3">' + optionsHtml('invisible') + '</select></div>' +
        '<div class="compare-select-group"><label for="cmp-4">对比品牌 4</label><select id="cmp-4">' + optionsHtml('ttyjsq') + '</select></div>' +
        '</div></div>' +
        '<div class="table-wrap" id="compare-result-wrap"></div>' +
        '</section></div>',
      afterMount: function () {
        var ids = ['cmp-1', 'cmp-2', 'cmp-3', 'cmp-4'];
        var wrap = document.getElementById('compare-result-wrap');

        function findBrand(id) {
          return BRANDS.filter(function (b) { return b.id === id; })[0] || BRANDS[0];
        }

        function renderMatrix() {
          if (!wrap) return;
          var selected = ids.map(function (elId) {
            var el = document.getElementById(elId);
            return findBrand(el ? el.value : '');
          });

          var thCells = selected.map(function (b) {
            return '<td><strong>#' + b.rank + ' ' + esc(b.name) + '</strong></td>';
          }).join('');

          var rows = [
            ['线路架构', function (b) { return '<span class="badge">' + esc(b.line) + '</span>'; }],
            ['起步价格', function (b) { return '<strong>' + esc(b.price) + '</strong>'; }],
            ['月度流量', function (b) { return esc(b.traffic); }],
            ['单 GB 均价', function (b) { return esc(b.unitPrice); }],
            ['综合评分', function (b) { return '<span class="badge badge-accent">★ ' + esc(b.score) + '</span>'; }],
            ['优惠码 / 福利', function (b) { return b.coupon ? '<span class="coupon-tag">' + esc(b.coupon) + '</span>' : '—'; }],
            ['适合人群', function (b) { return esc(b.audience); }],
            ['核心特点', function (b) { return '<span style="font-size:0.86rem;color:var(--text-secondary);">' + esc(b.summary) + '</span>'; }],
            ['详情与直达', function (b) {
              return '<div style="display:flex;flex-wrap:wrap;gap:0.4rem;">' +
                '<a class="btn btn-secondary" style="padding:0.35rem 0.65rem;font-size:0.82rem;" href="#/reviews/brand-review-' + b.rank + '">深度测评</a>' +
                '<a class="btn btn-primary" style="padding:0.35rem 0.7rem;font-size:0.82rem;" href="' + esc(b.affUrl) + '" target="_blank" rel="nofollow sponsored noopener noreferrer">官网 →</a></div>';
            }],
          ];

          var bodyHtml = rows.map(function (r) {
            return '<tr><th>' + r[0] + '</th>' + selected.map(function (b) { return '<td>' + r[1](b) + '</td>'; }).join('') + '</tr>';
          }).join('');

          wrap.innerHTML =
            '<table class="compare-matrix-table">' +
            '<thead><tr><th>对比维度</th>' + thCells + '</tr></thead>' +
            '<tbody>' + bodyHtml + '</tbody></table>';
        }

        ids.forEach(function (elId) {
          var el = document.getElementById(elId);
          if (el) el.addEventListener('change', renderMatrix);
        });

        document.querySelectorAll('[data-cmp-preset]').forEach(function (btn) {
          btn.addEventListener('click', function () {
            var parts = (btn.getAttribute('data-cmp-preset') || '').split(',');
            ids.forEach(function (elId, i) {
              var el = document.getElementById(elId);
              if (el && parts[i]) el.value = parts[i];
            });
            renderMatrix();
          });
        });

        renderMatrix();
      },
    };
  }

  function renderAbout() {
    return {
      title: '关于我们 | ' + SITE.name,
      description: '了解 VPNGofast（vpngofast.top）的内容编辑与核验原则。',
      html:
        '<div class="container"><nav class="breadcrumbs"><ol><li><a href="#/">首页</a></li><li><span>关于我们</span></li></ol></nav>' +
        '<article class="article-panel prose"><h1 style="margin-top:0;">关于 VPNGofast（vpngofast.top）</h1>' +
        '<p>VPNGofast 围绕「首选机场VPN推荐」主题，整理 16 家主流机场品牌的价格、月度流量、线路架构与客户端使用教程。</p>' +
        '<h2>信息核验说明</h2><p>站内涉及的起步价格、流量配额与优惠码均标注最近核验时间，实际购买前请以服务商官网实时公告为准。</p></article></div>',
    };
  }

  function renderContactModal() {
    return (
      '<div class="contact-modal-backdrop" id="contact-modal-backdrop" hidden role="dialog" aria-modal="true" aria-labelledby="contact-modal-title">' +
      '<div class="contact-modal">' +
      '<button type="button" class="contact-modal-close" id="contact-modal-close" aria-label="关闭联络弹窗">×</button>' +
      '<span class="badge">官方联络通道</span>' +
      '<h2 id="contact-modal-title" style="margin:0.45rem 0 0.35rem;font-size:1.3rem;">联络我们</h2>' +
      '<p style="margin:0;color:var(--text-secondary);font-size:0.9rem;">欢迎提交机场评测投稿、套餐价格/优惠码更新、商务合作咨询或站点建议，通常在 24 小时内回复。</p>' +
      '<div class="contact-channel-list">' +
      '<div class="contact-channel-card">' +
      '<div class="contact-channel-head"><strong>Gmail 邮件联系</strong><span class="badge">商务 / 投稿 / 勘误</span></div>' +
      '<div class="contact-channel-value">' + SITE.email + '</div>' +
      '<div class="contact-channel-actions">' +
      '<a class="btn btn-primary" href="mailto:' + SITE.email + '">发送 Gmail 邮件 →</a>' +
      '<button type="button" class="btn btn-secondary" data-copy="' + SITE.email + '">复制邮箱</button>' +
      '</div></div>' +
      '<div class="contact-channel-card">' +
      '<div class="contact-channel-head"><strong>Telegram 即时沟通</strong><span class="badge badge-accent">快速响应</span></div>' +
      '<div class="contact-channel-value">' + SITE.telegram + '</div>' +
      '<div class="contact-channel-actions">' +
      '<a class="btn btn-primary" href="' + SITE.telegramUrl + '" target="_blank" rel="noopener noreferrer">前往 Telegram (' + SITE.telegram + ') →</a>' +
      '<button type="button" class="btn btn-secondary" data-copy="' + SITE.telegram + '">复制账号</button>' +
      '</div></div>' +
      '</div></div></div>'
    );
  }

  function renderContact() {
    return {
      title: '联络我们 | ' + SITE.name,
      description: '通过 Gmail（xintangtang888@gmail.com）或 Telegram（@xintangtang）联络 VPNGofast 编辑部，支持商务合作、评测投稿与信息更新反馈。',
      keywords: '联络我们,VPNGofast联系方式,xintangtang888@gmail.com,@xintangtang,机场评测合作',
      html:
        '<div class="container"><nav class="breadcrumbs"><ol><li><a href="#/">首页</a></li><li><span>联络我们</span></li></ol></nav>' +
        '<article class="article-panel prose"><h1 style="margin-top:0;">联络我们</h1>' +
        '<p>无论是机场套餐价格与优惠码勘误、节点实测投稿，还是商务合作沟通，均可通过以下官方渠道直接联系我们：</p>' +
        '<div class="contact-channel-list">' +
        '<div class="contact-channel-card">' +
        '<div class="contact-channel-head"><strong>Gmail 官方邮箱</strong><span class="badge">推荐用于长文投稿与商务合作</span></div>' +
        '<div class="contact-channel-value">' + SITE.email + '</div>' +
        '<div class="contact-channel-actions"><a class="btn btn-primary" href="mailto:' + SITE.email + '">发送 Gmail 邮件 →</a></div>' +
        '</div>' +
        '<div class="contact-channel-card">' +
        '<div class="contact-channel-head"><strong>Telegram 官方账号</strong><span class="badge badge-accent">适合快速沟通</span></div>' +
        '<div class="contact-channel-value">' + SITE.telegram + '</div>' +
        '<div class="contact-channel-actions"><a class="btn btn-primary" href="' + SITE.telegramUrl + '" target="_blank" rel="noopener noreferrer">打开 Telegram 联系 ' + SITE.telegram + ' →</a></div>' +
        '</div></div></article></div>',
    };
  }

  function renderPrivacy() {
    return {
      title: '隐私说明 | ' + SITE.name,
      description: 'VPNGofast（vpngofast.top）的隐私保护与数据处理声明。',
      html:
        '<div class="container"><nav class="breadcrumbs"><ol><li><a href="#/">首页</a></li><li><span>隐私说明</span></li></ol></nav>' +
        '<article class="article-panel prose"><h1 style="margin-top:0;">隐私说明</h1>' +
        '<p>本站不要求注册账号，不收集用户的姓名、手机号、支付信息或代理订阅链接，站内搜索在本地浏览器执行。</p></article></div>',
    };
  }

  function render404() {
    return {
      title: '页面未找到 (404) | ' + SITE.name,
      description: '访问的页面不存在，请返回首页继续浏览。',
      html:
        '<div class="container"><div class="article-panel" style="text-align:center;padding:3rem 1.5rem;">' +
        '<span class="badge">404 Not Found</span><h1>抱歉，页面未找到</h1>' +
        '<p style="color:var(--text-secondary);">你访问的路径不存在或已调整，请返回首页或使用站内搜索。</p>' +
        '<div style="display:flex;justify-content:center;gap:0.75rem;margin-top:1.25rem;">' +
        '<a class="btn btn-primary" href="#/">返回首页</a><a class="btn btn-secondary" href="#/search">站内搜索</a></div></div></div>',
    };
  }

  function parseRoute() {
    var raw = window.location.hash.replace(/^#/, '') || '/';
    var parts = raw.split('?');
    var path = parts[0].charAt(0) === '/' ? parts[0] : '/' + parts[0];
    var params = new URLSearchParams(parts[1] || '');
    return { path: path, params: params };
  }

  function resolveView(path, params) {
    if (path === '/' || path === '') return renderHome();
    if (path === '/compare') return renderCompare();
    if (path === '/about') return renderAbout();
    if (path === '/contact') return renderContact();
    if (path === '/privacy') return renderPrivacy();
    if (path === '/search') return renderSearch(params.get('q') || '');

    var segs = path.split('/').filter(Boolean);
    if (segs.length === 1 && CATEGORIES[segs[0]]) return renderCategory(segs[0], parseInt(params.get('page') || '1', 10));
    if (segs.length === 2 && CATEGORIES[segs[0]]) return renderArticle(segs[0], segs[1]);
    return render404();
  }

  function renderApp() {
    var route = parseRoute();
    var view = resolveView(route.path, route.params);

    document.title = view.title;
    var descEl = document.querySelector('meta[name="description"]');
    if (descEl && view.description) descEl.setAttribute('content', view.description);
    var kwEl = document.querySelector('meta[name="keywords"]');
    if (kwEl) kwEl.setAttribute('content', view.keywords || '首选机场VPN推荐,机场VPN节点,机场推荐,机场排行,机场测评');

    var app = document.getElementById('app');
    if (!app) return;

    app.innerHTML =
      renderHeader(route.path) +
      '<main id="main-content">' + view.html + '</main>' +
      renderFooter() +
      renderContactModal();

    var contactBtn = document.getElementById('contact-modal-btn');
    var contactBackdrop = document.getElementById('contact-modal-backdrop');
    var contactClose = document.getElementById('contact-modal-close');
    if (contactBtn && contactBackdrop) {
      contactBtn.addEventListener('click', function () {
        contactBackdrop.hidden = false;
      });
      if (contactClose) {
        contactClose.addEventListener('click', function () {
          contactBackdrop.hidden = true;
        });
      }
      contactBackdrop.addEventListener('click', function (e) {
        if (e.target === contactBackdrop) contactBackdrop.hidden = true;
      });
      contactBackdrop.querySelectorAll('[data-copy]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var val = btn.getAttribute('data-copy') || '';
          if (navigator.clipboard && val) {
            navigator.clipboard.writeText(val).then(function () {
              var old = btn.textContent;
              btn.textContent = '已复制 ✓';
              setTimeout(function () { btn.textContent = old; }, 1500);
            });
          }
        });
      });
    }

    var menuBtn = document.getElementById('mobile-menu-btn');
    var drawer = document.getElementById('mobile-drawer');
    if (menuBtn && drawer) {
      menuBtn.addEventListener('click', function () {
        var expanded = menuBtn.getAttribute('aria-expanded') === 'true';
        menuBtn.setAttribute('aria-expanded', String(!expanded));
        drawer.hidden = expanded;
      });
    }

    if (typeof view.afterMount === 'function') view.afterMount();
    window.scrollTo(0, 0);
  }

  window.addEventListener('hashchange', renderApp);
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', renderApp);
  } else {
    renderApp();
  }
})();
