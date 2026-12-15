export const SITE = {
  name: 'VPNGofast',
  domain: 'vpngofast.top',
  url: 'https://vpngofast.top',
  email: 'contact@vpngofast.top',
  coreKeyword: '首选机场VPN推荐',
  title: 'VPNGofast · 首选机场VPN推荐与节点评测指南',
  description:
    'VPNGofast（vpngofast.top）聚焦机场 VPN 节点与首选机场VPN推荐，系统整理服务介绍、方案比较、实测体验、协议知识与客户端教程。',
};

export const CATEGORIES = {
  recommendations: {
    key: 'recommendations',
    label: '机场推荐',
    badge: '选型推荐',
    description: '按预算、用途与线路特征整理的机场 VPN 节点推荐方案与选型建议。',
  },
  rankings: {
    key: 'rankings',
    label: '机场排行',
    badge: '综合榜单',
    description: '结合延迟、带宽稳定性、解锁能力与价格维度的机场节点综合排行。',
  },
  reviews: {
    key: 'reviews',
    label: '机场测评',
    badge: '深度实测',
    description: '针对单家机场服务的线路结构、晚高峰速度、解锁实测与优缺点分析。',
  },
  knowledge: {
    key: 'knowledge',
    label: '知识库',
    badge: '原理科普',
    description: '机场节点原理、传输协议、中转与专线区别及常见术语科普。',
  },
  tutorials: {
    key: 'tutorials',
    label: '使用教程',
    badge: '实操指南',
    description: 'Windows、macOS、iOS 与路由器客户端配置及排错指南。',
  },
  blog: {
    key: 'blog',
    label: '博客文章',
    badge: '专题文章',
    description: '行业观察、续费策略、避坑清单与常见使用经验分享。',
  },
};

export const NAV_ITEMS = [
  { label: '首页', route: '/' },
  { label: '机场推荐', route: '/recommendations' },
  { label: '机场排行', route: '/rankings' },
  { label: '机场测评', route: '/reviews' },
  { label: '知识库', route: '/knowledge' },
  { label: '使用教程', route: '/tutorials' },
  { label: '博客文章', route: '/blog' },
];
