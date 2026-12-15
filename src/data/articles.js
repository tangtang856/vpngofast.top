export const ARTICLES = [
  {
    slug: 'preferred-airport-vpn-guide',
    category: 'recommendations',
    title: '2026 首选机场VPN推荐：按日常办公、流媒体与性价比分类选型指南',
    description:
      '围绕不同网络需求与预算区间，系统梳理首选机场VPN推荐思路，对比中转机场、IEPL 专线与按量套餐的适用场景与选购要点。',
    publishDate: '2026-12-01',
    updatedDate: '2026-12-15',
    featured: true,
    image: './images/card-recommendations.svg',
    imageAlt: '不同使用场景下的机场 VPN 推荐分类对比示意图',
    lastVerified: '2026-12-15',
    statusNote: '套餐结构与线路类型基于近期核验整理，具体价格与可用性请以服务商实时公告为准。',
    tags: ['首选机场VPN推荐', '机场选型', 'IEPL专线', '性价比机场'],
    body: `
      <h2>核心选型结论</h2>
      <p>在制定「首选机场VPN推荐」清单时，并没有一套方案适合所有人。建议先明确主力用途、常用设备数量与预算上限，再匹配对应的线路架构：</p>
      <ul>
        <li><strong>日常办公与 AI 工具</strong>：优先选择延迟稳定、IP 纯净度较高、支持规则分流的均衡型中转或轻专线节点。</li>
        <li><strong>高清流媒体与晚高峰重度使用</strong>：优先考虑带宽充足且具备 IEPL/IPLC 专线冗余的方案。</li>
        <li><strong>低频备用与轻度查阅</strong>：按量计费或不限时小流量包往往比包月更省钱。</li>
      </ul>
      <h2>不同场景的机场方案对比</h2>
      <table>
        <thead><tr><th>使用场景</th><th>建议线路类型</th><th>常见月均流量</th><th>关键考察指标</th></tr></thead>
        <tbody>
          <tr><td>轻量查阅与备用</td><td>公网中转 / 按量包</td><td>20GB – 50GB</td><td>套餐有效期、入口连通率</td></tr>
          <tr><td>日常办公与开发</td><td>多线 BGP 中转 / 轻专线</td><td>100GB – 200GB</td><td>白天丢包率、DNS 解析稳定性</td></tr>
          <tr><td>流媒体与晚高峰</td><td>IEPL / IPLC 专线</td><td>200GB – 500GB+</td><td>晚高峰吞吐、解锁稳定性、倍率说明</td></tr>
        </tbody>
      </table>
      <h2>筛选首选机场时重点核对的 5 个细节</h2>
      <h3>1. 计费周期与试错成本</h3>
      <p>优先选择支持<strong>月付</strong>或小额体验套餐的服务，降低长期锁定风险。</p>
      <h3>2. 节点倍率与流量计算方式</h3>
      <p>留意高成本节点是否设置了 <code>1.5x</code> 或 <code>2x</code> 流量倍率。</p>
      <h3>3. 客户端协议与订阅兼容性</h3>
      <p>主流客户端普遍支持 Shadowsocks、Trojan、VLESS 或 Hysteria2，可参考 <a href="#/tutorials">使用教程</a>。</p>
    `,
  },
  {
    slug: 'streaming-and-ai-airport-picks',
    category: 'recommendations',
    title: '流媒体解锁与 AI 工具场景机场推荐：关注 IP 质量与地区稳定性',
    description:
      '针对 Netflix、YouTube 4K 及常见 AI 协作工具的访问需求，分析节点地区选择、原生 IP 差异与分流配置要点。',
    publishDate: '2026-12-04',
    updatedDate: '2026-12-12',
    featured: false,
    image: './images/card-recommendations.svg',
    imageAlt: '流媒体解锁与 AI 工具节点地区分布示意图',
    lastVerified: '2026-12-12',
    tags: ['流媒体解锁', 'AI工具', '首选机场VPN推荐'],
    body: `
      <h2>为什么不同用途对节点的要求不同</h2>
      <p>流媒体播放更看重带宽吞吐与 CDN 命中，而 AI 协作工具更看重地区合规可用性与长连接稳定性。</p>
      <h2>地区节点选择建议</h2>
      <ol>
        <li><strong>香港与台湾节点</strong>：延迟低，适合日常网页与部分流媒体，但部分 AI 服务不支持香港 IP。</li>
        <li><strong>日本与新加坡节点</strong>：综合表现均衡，兼顾低延迟与主流 AI 工具支持。</li>
        <li><strong>美国节点</strong>：延迟相对较高，但服务支持面广。</li>
      </ol>
    `,
  },
  {
    slug: '2026-airport-vpn-ranking',
    category: 'rankings',
    title: '2026 机场 VPN 节点综合排行：评测维度、稳定性指标与榜单说明',
    description:
      '从晚高峰可用率、延迟波动、流媒体兼容性、客户端支持与售后透明度五个维度，建立透明可核查的机场 VPN 排行参考体系。',
    publishDate: '2026-12-02',
    updatedDate: '2026-12-15',
    featured: true,
    image: './images/card-rankings.svg',
    imageAlt: '机场 VPN 综合排行多维度评分模型示意图',
    lastVerified: '2026-12-15',
    tags: ['机场排行', '首选机场VPN推荐', '晚高峰测速'],
    body: `
      <h2>榜单评估方法说明</h2>
      <ol>
        <li><strong>晚高峰可用率（权重 30%）</strong>：工作日 20:00–23:00 期间主力地区节点的连接成功率与丢包情况。</li>
        <li><strong>传输延迟与抖动（权重 20%）</strong>：网页加载与实时交互的响应稳定性。</li>
        <li><strong>节点覆盖与解锁能力（权重 20%）</strong>：常用地区与流媒体/AI 服务支持度。</li>
        <li><strong>套餐透明度与性价比（权重 15%）</strong>：倍率与设备限制规则是否清晰。</li>
        <li><strong>运维与文档支持（权重 15%）</strong>：客户端导入教程与公告响应速度。</li>
      </ol>
    `,
  },
  {
    slug: 'example-iepl-airport-review',
    category: 'reviews',
    title: '专线型机场节点实测样本：IEPL 入口表现、晚高峰吞吐与套餐拆解',
    description:
      '以典型多入口 IEPL 专线机场为样本，记录国内多运营商环境下的延迟、晚高峰视频加载、流媒体解锁与套餐倍率情况。',
    publishDate: '2026-12-05',
    updatedDate: '2026-12-14',
    featured: true,
    image: './images/card-reviews.svg',
    imageAlt: 'IEPL 专线机场节点白天与晚高峰表现对比图表',
    lastVerified: '2026-12-14',
    tags: ['机场测评', 'IEPL专线', '晚高峰实测'],
    body: `
      <h2>测评概览</h2>
      <p>本次实测聚焦主打<strong>多入口 IEPL 专线</strong>的机场节点方案，重点验证工作日白天与晚高峰时段的速度稳定性与流媒体兼容性。</p>
      <h2>白天与晚高峰连接体验</h2>
      <ul>
        <li><strong>日间时段（10:00–17:00）</strong>：香港与日本节点首包响应迅速，4K 视频起播约 1–2 秒。</li>
        <li><strong>晚高峰时段（20:30–22:30）</strong>：丢包率控制良好，连续播放 4K 视频无明显缓冲。</li>
      </ul>
    `,
  },
  {
    slug: 'budget-relay-airport-review',
    category: 'reviews',
    title: '性价比中转机场实测：日常浏览、开发下载与晚高峰取舍分析',
    description:
      '围绕主打高性价比的公网中转机场方案，分析其在日常办公、GitHub 拉取与晚高峰视频场景下的真实表现与适用边界。',
    publishDate: '2026-12-07',
    updatedDate: '2026-12-13',
    featured: false,
    image: './images/card-reviews.svg',
    imageAlt: '高性价比中转机场多场景实测对比图',
    lastVerified: '2026-12-13',
    tags: ['机场测评', '性价比机场', '中转节点'],
    body: `
      <h2>测评定位</h2>
      <p>对于以查阅文档、收发邮件、拉取代码库为主的读者而言，一条调优得当的<strong>国内中转机场</strong>往往具备更高的性价比。</p>
      <h2>实测亮点与局限</h2>
      <ul>
        <li><strong>日常可用性高</strong>：白天与深夜时段带宽充裕，套餐门槛低。</li>
        <li><strong>晚高峰部分节点波动</strong>：21:00 左右偶发延迟升高，切换至新加坡或美国冷门节点可缓解。</li>
      </ul>
    `,
  },
  {
    slug: 'relay-vs-iepl-iplc-explained',
    category: 'knowledge',
    title: '直连、公网中转与 IEPL/IPLC 专线有什么区别？一文看懂机场线路',
    description:
      '用通俗易懂的语言解释机场 VPN 中常见的直连、BGP 中转、IPLC 与 IEPL 专线原理，帮助普通读者理解价格差异与适用场景。',
    publishDate: '2026-12-03',
    updatedDate: '2026-12-15',
    featured: true,
    image: './images/card-knowledge.svg',
    imageAlt: '直连、中转与 IEPL 专线网络传输路径对比图',
    lastVerified: '2026-12-15',
    tags: ['IEPL专线', '中转节点', '知识库'],
    body: `
      <h2>三种主流线路对比</h2>
      <table>
        <thead><tr><th>线路类型</th><th>传输路径特点</th><th>晚高峰稳定性</th><th>常见价格区间</th></tr></thead>
        <tbody>
          <tr><td>普通直连</td><td>本地宽带直接连接海外落地机</td><td>易受国际出口拥堵影响</td><td>较低</td></tr>
          <tr><td>公网中转</td><td>本地 → 国内中转机 → 海外落地机</td><td>较直连明显改善，偶有波动</td><td>适中</td></tr>
          <tr><td>IEPL / IPLC 专线</td><td>本地 → 国内入口 → 跨境内网专线 → 落地机</td><td>晚高峰延迟与丢包控制最佳</td><td>中高</td></tr>
        </tbody>
      </table>
    `,
  },
  {
    slug: 'proxy-protocols-comparison',
    category: 'knowledge',
    title: '常见代理协议对比：Shadowsocks、Trojan、VLESS 与 Hysteria2',
    description:
      '科普机场 VPN 中最常见的四种传输协议特点、适用客户端以及在稳定性、功耗与握手速度上的差异。',
    publishDate: '2026-12-06',
    updatedDate: '2026-12-14',
    featured: false,
    image: './images/card-knowledge.svg',
    imageAlt: 'Shadowsocks、Trojan、VLESS 与 Hysteria2 协议特性对比图',
    lastVerified: '2026-12-14',
    tags: ['代理协议', '知识库', '客户端配置'],
    body: `
      <h2>四种常见协议简明对比</h2>
      <table>
        <thead><tr><th>协议名称</th><th>底层传输</th><th>主要特点</th><th>客户端支持度</th></tr></thead>
        <tbody>
          <tr><td>Shadowsocks (SS)</td><td>TCP / UDP</td><td>轻量成熟、手机端省电、专线机场常用</td><td>几乎全平台支持</td></tr>
          <tr><td>Trojan</td><td>TLS over TCP</td><td>伪装成常见 HTTPS 流量，兼容性好</td><td>主流客户端均支持</td></tr>
          <tr><td>VLESS (Reality)</td><td>TCP / TLS</td><td>现代架构、握手开销低、抗探测能力强</td><td>新版内核客户端支持</td></tr>
          <tr><td>Hysteria2</td><td>QUIC (UDP)</td><td>弱网与高丢包环境下吞吐表现突出</td><td>需较新客户端内核</td></tr>
        </tbody>
      </table>
    `,
  },
  {
    slug: 'clash-verge-setup-guide',
    category: 'tutorials',
    title: 'Clash Verge (Rev) 桌面端安装与机场订阅配置教程（Windows / macOS）',
    description:
      '手把手演示如何在 Windows 与 macOS 上安装 Clash Verge，导入机场订阅链接、开启规则分流并检查节点延迟。',
    publishDate: '2026-12-04',
    updatedDate: '2026-12-15',
    featured: true,
    image: './images/card-tutorials.svg',
    imageAlt: 'Clash Verge 桌面端订阅导入与分流设置流程示意图',
    lastVerified: '2026-12-15',
    tags: ['使用教程', 'Clash Verge', 'Windows', 'macOS'],
    body: `
      <h2>四步完成配置</h2>
      <h3>第一步：安装并切换中文界面</h3>
      <p>安装完成后打开客户端，在设置中将语言切换为简体中文，并确认使用 Mihomo（Clash Meta）内核。</p>
      <h3>第二步：导入机场订阅</h3>
      <p>点击左侧栏<strong>订阅（Profiles）</strong>，粘贴机场提供的订阅地址并点击导入，随后选中激活该订阅。</p>
      <h3>第三步：选择节点与分流模式</h3>
      <p>在<strong>代理（Proxies）</strong>页面建议将模式设为<strong>规则（Rule）</strong>，确保国内网站直连、海外请求走节点。</p>
      <h3>第四步：开启系统代理</h3>
      <p>打开<strong>系统代理（System Proxy）</strong>开关即可正常访问。</p>
    `,
  },
  {
    slug: 'ios-shadowrocket-subscription-guide',
    category: 'tutorials',
    title: 'iOS Shadowrocket（小火箭）订阅导入与日常分流设置指南',
    description:
      '详细说明 iPhone 与 iPad 上使用 Shadowrocket 导入机场订阅、设置自动更新订阅以及开启基础分流规则的实用步骤。',
    publishDate: '2026-12-08',
    updatedDate: '2026-12-14',
    featured: false,
    image: './images/card-tutorials.svg',
    imageAlt: 'iOS Shadowrocket 订阅添加与规则分流界面示意图',
    lastVerified: '2026-12-14',
    tags: ['使用教程', 'iOS', 'Shadowrocket'],
    body: `
      <h2>导入订阅链接</h2>
      <ol>
        <li>复制机场后台提供的通用或 Shadowrocket 专用订阅链接。</li>
        <li>打开 Shadowrocket，点击右上角 <code>+</code> 号，类型选择 <strong>Subscribe（订阅）</strong>，粘贴 URL 后保存。</li>
      </ol>
      <h2>全局路由建议</h2>
      <p>在首页<strong>全局路由</strong>中，日常使用建议设为<strong>配置（Config）</strong>，避免国内应用绕行海外节点造成延迟增加。</p>
    `,
  },
  {
    slug: 'how-to-avoid-airport-vpn-pitfalls',
    category: 'blog',
    title: '新手挑选机场 VPN 避坑清单：避免盲目追求低价与不限流量噱头',
    description:
      '总结新手在挑选机场 VPN 时最容易踩的五个误区，包括永久不限流量、一次性买多年和忽视节点倍率等常见问题。',
    publishDate: '2026-12-01',
    updatedDate: '2026-12-15',
    featured: true,
    image: './images/card-blog.svg',
    imageAlt: '机场 VPN 选购常见误区与核查清单示意图',
    lastVerified: '2026-12-15',
    tags: ['首选机场VPN推荐', '避坑指南', '选型建议'],
    body: `
      <h2>五个需要警惕的常见宣传话术</h2>
      <ol>
        <li><strong>“永久套餐”或“超低价年付不限流量”</strong>：跨境带宽与服务器维护都有持续成本，违背成本规律的长期承诺往往稳定性较差。</li>
        <li><strong>只展示单次极速测速图</strong>：凌晨测出的峰值不代表晚高峰 21:00 的真实可用性。</li>
        <li><strong>隐藏高倍率节点</strong>：购买前需确认主力节点是 <code>1x</code> 还是高倍率扣费。</li>
        <li><strong>缺少正规官网公告与工单系统</strong>：入口域名变更时很难及时获得通知。</li>
        <li><strong>强迫使用来路不明的闭源客户端</strong>：优先选择支持 Clash、Shadowrocket 等通用客户端的服务。</li>
      </ol>
    `,
  },
  {
    slug: 'annual-vs-monthly-subscription-strategy',
    category: 'blog',
    title: '机场套餐选月付、季付还是年付？兼顾成本与灵活性的续费策略',
    description:
      '分析不同计费周期在价格折扣、线路变更风险与实际流量利用率上的差异，给出适合个人用户的续费建议。',
    publishDate: '2026-12-03',
    updatedDate: '2026-12-11',
    featured: false,
    image: './images/card-blog.svg',
    imageAlt: '月付、季付、年付机场套餐成本与风险对比',
    lastVerified: '2026-12-11',
    tags: ['套餐选择', '性价比机场'],
    body: `
      <h2>分阶段续费建议</h2>
      <ul>
        <li><strong>初次体验期（第 1 个月）</strong>：建议月付或小流量体验包，观察是否契合本地宽带。</li>
        <li><strong>稳定使用期（3 个月以上）</strong>：确认维护及时后再考虑季付。</li>
        <li><strong>备用机场</strong>：优先考虑不限时按量流量包。</li>
      </ul>
    `,
  },
];

export function getArticlesByCategory(cat) {
  return ARTICLES.filter((a) => a.category === cat);
}

export function getArticle(cat, slug) {
  return ARTICLES.find((a) => a.category === cat && a.slug === slug);
}

export function getFeaturedArticles() {
  return ARTICLES.filter((a) => a.featured);
}
