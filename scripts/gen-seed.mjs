// 生成 Flyway 初始化数据 V2__seed_content.sql（内容为演示模拟数据）
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dataDir = path.join(__dirname, 'data');
const outFile = path.join(__dirname, '..', 'backend', 'src', 'main', 'resources', 'db', 'migration', 'V2__seed_content.sql');
const read = (f) => JSON.parse(fs.readFileSync(path.join(dataDir, f), 'utf8'));
const q = (v) => (v === null || v === undefined ? 'NULL' : `'${String(v).replace(/\\/g, '\\\\').replace(/'/g, "''")}'`);

// 远程素材地址 -> 本地托管路径
function local(url) {
  if (!url) return '';
  const m = url.match(/^https?:\/\/([^/]+)\/(.+)$/);
  if (!m) return url;
  const dir = m[1] === 'www.yunexpress.cn' ? 'yc' : m[1].split('.')[0];
  return `/assets/${dir}/${m[2].split('?')[0]}`;
}

const sql = [];
sql.push('-- 以下为演示内容数据（自动生成，勿手改；修改请用后台或脚本）');
sql.push('SET NAMES utf8mb4;');

/* ---------------- 站点配置 ---------------- */
const settings = {
  siteTitle: '云途物流YunExpress - 专业的跨境电商国际专线小包物流服务商',
  siteName: '云途物流 YunExpress',
  hotline: '400-8575-500',
  hotlineHours: '8:00-23:00',
  email: 'info@yunexpress.cn',
  address: '深圳市龙岗区坂田街道坂雪岗大道创汇国际中心17F',
  tagline: 'Cross-Border E-Commerce Logistics Expert',
  icp: '粤ICP备14056559号-5',
  policeRecord: '粤公网安备 44030702004026号',
  copyright: 'Copyright 2025, 版权所有深圳市前海云途物流有限公司',
  loginUrl: 'https://passport.yunexpress.cn/login/',
  registerUrl: 'https://passport.yunexpress.cn/login/#/register?language=cn',
  trackUrl: 'https://www.yuntrack.com/parcelTracking',
  hsUrl: 'https://hs-tariff.yunexpress.com/'
};
sql.push('\n-- 站点配置');
for (const [k, v] of Object.entries(settings)) {
  sql.push(`INSERT INTO site_setting(setting_key, setting_value) VALUES (${q(k)}, ${q(v)});`);
}

/* ---------------- 导航 ---------------- */
const nav = [
  { key: 'home', title: '首页', type: 'ROUTE', url: '/', children: [] },
  {
    key: 'product', title: '产品服务', type: 'ROUTE', url: '/our-solutions/b2c-dedicated-line', children: [
      { title: '跨境B2C专线', type: 'ROUTE', url: '/our-solutions/b2c-dedicated-line' },
      { title: 'FBA头程', type: 'PLACEHOLDER', url: '' },
      { title: '云仓一件代发', type: 'PLACEHOLDER', url: '' },
      { title: '定制化物流', type: 'PLACEHOLDER', url: '' },
      { title: '平台认证产品', type: 'PLACEHOLDER', url: '' },
      { title: '全球网络-亚太始发', type: 'PLACEHOLDER', url: '' }
    ]
  },
  {
    key: 'eco', title: '云途生态', type: 'ROUTE', url: '/yun-ecosystem/partners', children: [
      { title: '合作伙伴', type: 'ROUTE', url: '/yun-ecosystem/partners' },
      { title: '平台入驻', type: 'PLACEHOLDER', url: '' }
    ]
  },
  {
    key: 'resource', title: '资源工具', type: 'ROUTE', url: '', children: [
      { title: '揽收服务', type: 'ROUTE', url: '/resource/collection-service' },
      { title: '价格计算', type: 'ROUTE', url: '/resource/shipping-calculator' },
      { title: '轨迹查询', type: 'PLACEHOLDER', url: '' },
      { title: '海关编码查询', type: 'EXTERNAL', url: 'https://hs-tariff.yunexpress.com/' },
      { title: '空运查询', type: 'PLACEHOLDER', url: '' }
    ]
  },
  {
    key: 'about', title: '关于我们', type: 'ROUTE', url: '/about-us', children: [
      { title: '关于云途', type: 'ROUTE', url: '/about-us' },
      { title: 'ESG', type: 'ROUTE', url: '/esg' },
      { title: '新闻中心', type: 'ROUTE', url: '/newsroom/news' },
      { title: '联系我们', type: 'PLACEHOLDER', url: '' },
      { title: '人才招聘', type: 'PLACEHOLDER', url: '' }
    ]
  }
];
sql.push('\n-- 导航菜单');
let navSort = 0;
const navIds = {};
for (const item of nav) {
  navSort += 10;
  sql.push(`INSERT INTO nav_menu(parent_id, title, link_type, link_url, sort_order) VALUES (NULL, ${q(item.title)}, ${q(item.type)}, ${q(item.url)}, ${navSort});`);
  navIds[item.key] = `@nav_${item.key}`;
  sql.push(`SET @nav_${item.key} = LAST_INSERT_ID();`);
  let cs = 0;
  for (const c of item.children) {
    cs += 10;
    sql.push(`INSERT INTO nav_menu(parent_id, title, link_type, link_url, sort_order) VALUES (@nav_${item.key}, ${q(c.title)}, ${q(c.type)}, ${q(c.url)}, ${cs});`);
  }
}

/* ---------------- 首页轮播 ---------------- */
sql.push('\n-- 首页轮播（URL 来自数据库；当前为写死的本地素材路径）');
const banners = read('home.json').slice().sort((a, b) => (a.ConfigType === 'V' ? 0 : 1) - (b.ConfigType === 'V' ? 0 : 1));
let bSort = 0;
for (const b of banners) {
  bSort += 10;
  const type = b.ConfigType === 'V' ? 'VIDEO' : 'IMAGE';
  const linkType = b.Website ? 'EXTERNAL' : 'NONE';
  sql.push(`INSERT INTO banner(media_type, media_url, poster_url, title, link_type, link_url, sort_order, enabled) VALUES (${q(type)}, ${q(local(b.FileUrl))}, ${q(local(b.VideoImageUrl))}, ${q(b.ConfigName)}, ${q(linkType)}, ${q(b.Website || '')}, ${bSort}, 1);`);
}

/* ---------------- 首页统计 ---------------- */
sql.push('\n-- 首页数据统计');
const stats = [
  ['100+', '自营分公司'], ['30+', '集货中转中心'], ['100W+', '日均包裹处理量'],
  ['10000+', '服务企业级客户'], ['200+', '自营国际专线'], ['5000+', '专业物流服务人员']
];
let sSort = 0;
for (const [v, l] of stats) {
  sSort += 10;
  sql.push(`INSERT INTO home_stat(stat_value, label, sort_order) VALUES (${q(v)}, ${q(l)}, ${sSort});`);
}

/* ---------------- 为什么选择云途 ---------------- */
sql.push('\n-- 为什么选择云途');
const whyUs = [
  ['安全合规', 'Compliance-Driven Growth', '阳光高效、便捷清关，合规报关服务，帮助企业高效、合规出海，实现合规出口退税需求。', 'why-01.webp'],
  ['揽收无忧', 'Free Pickup, Zero Hassle', '网点布局广泛，全国30+城市一件免费上门揽收，轻松辐射全球。', 'why-02.webp'],
  ['运力无忧', 'Strong Capacity, Steady Delivery', '4架自运营 B777F 全货机，联合 Atlas 开通多条包机货运航线，打造国际货运航线网络布局；与国内外多家航司深度合作，舱位稳定、时效可控。', 'why-03.webp'],
  ['服务无忧', 'You’re Always in Control', '智慧物流系统，货物轨迹全流程实时追踪；全球高效硬件系统支撑，稳定妥投；多主流电商平台认证服务商，市场认可；专业服务团队，7×24 小时响应。', 'why-04.webp']
];
let wSort = 0;
for (const [title, subtitle, desc, icon] of whyUs) {
  wSort += 10;
  sql.push(`INSERT INTO why_us(title, subtitle, description, icon_url, link_type, link_url, sort_order) VALUES (${q(title)}, ${q(subtitle)}, ${q(desc)}, ${q('/assets/psyt-image/imagesnew/images/' + icon)}, 'PLACEHOLDER', '', ${wSort});`);
}

/* ---------------- 行业解决方案 ---------------- */
sql.push('\n-- 行业解决方案');
const industries = [
  ['服装行业', '针对服装体积大、运输成本高的特点，云途物流推出全球服装专线，所有国家包裹实际重量不计材积，大幅降低运输成本，实现高时效、低成本、全程可视化的跨境运输方案，助力服装卖家高效履约、拓展全球市场。'],
  ['美妆个护行业', '聚焦液体、膏体、乳液等特殊品类的跨境运输需求，云途物流结合全球航班网络与优质末端资源，为美妆品牌提供安全、合规、高效的跨境物流解决方案，让全球消费者享受高效、安全的购物体验。'],
  ['3C电子行业', '电子产品具有易燃性、在运输安全方面要求严格。云途物流针对3C电子产品，提供安全合规、高时效的专线服务，覆盖欧美、东南亚等核心市场，采用全链路可视化追踪系统，确保商品安全抵达。'],
  ['轻小件', '轻小件商品具有货值低、重量轻、订单量大的特点，对物流的成本控制和时效稳定性要求极高。针对轻小件行业特性，云途物流推出轻小件专线服务，提供极致降本、稳定时效的跨境物流方案，助力卖家提升利润空间与履约效率。'],
  ['大货', '针对大货运输成本高、体积重量限制等痛点，云途物流推出大货18000专线，专为大货定制，极大降低空运成本。让卖家在全球市场实现低成本、高效率的发货体验。'],
  ['一件代发', '中国仓是云途物流依托大数据算法而推出的仓配前置一站式服务。通过智能化管理，为跨境卖家提供一站式订单核验、国内仓储代收、打包加固、一件代发、物流运输等服务，帮助卖家省去自建仓和管理的成本。'],
  ['主流电商平台定制物流', '云途物流是平台官方认证的物流服务商，可根据 Amazon、Walmart、eBay 等主流平台的差异化履约要求，提供定制化跨境物流方案，全方位助力卖家控制物流成本、提升履约表现。'],
  ['全球网络-亚太始发', '提供香港、越南、泰国、韩国四大亚太始发地至全球的物流服务，整合优质物流资源，提供专业商业清关与本地派送一站式解决方案。']
];
let iSort = 0;
industries.forEach(([name, desc], idx) => {
  iSort += 10;
  sql.push(`INSERT INTO industry(name, description, image_url, link_type, link_url, sort_order) VALUES (${q(name)}, ${q(desc)}, ${q('/assets/psyt-image/imagesnew/images/home-solution-' + (idx + 1) + '.png')}, 'PLACEHOLDER', '', ${iSort});`);
});

/* ---------------- 产品服务卡片 ---------------- */
sql.push('\n-- 首页产品服务卡片');
const products = [
  ['B2C专线', '整合国际优质运力资源，打造高效全链路门到门自营专线服务', 'product-bg-01.webp', 'ROUTE', '/our-solutions/b2c-dedicated-line'],
  ['FBA头程', '提供大货/重货空运、海运多种物流解决方案，高效头程直送', 'product-bg-02.webp', 'PLACEHOLDER', ''],
  ['云仓一件代发', '仓配前置一站式云仓服务，帮助卖家省去自建仓和管理成本', 'product-bg-03.webp', 'PLACEHOLDER', ''],
  ['定制化物流', '丰富定制类产品，满足个性化物流需求', 'product-bg-04.webp', 'PLACEHOLDER', ''],
  ['平台认证产品', '多主流电商平台官方认证，履约表现稳定可靠', 'product-bg-05.webp', 'PLACEHOLDER', ''],
  ['全球网络-亚太始发', '香港、越南、泰国、韩国四大亚太始发地至全球的一站式物流服务', 'banner-b2b.webp', 'PLACEHOLDER', '']
];
let pSort = 0;
for (const [name, desc, img, type, url] of products) {
  pSort += 10;
  sql.push(`INSERT INTO product_card(name, description, image_url, link_type, link_url, sort_order) VALUES (${q(name)}, ${q(desc)}, ${q('/assets/psyt-image/imagesnew/images/' + img)}, ${q(type)}, ${q(url)}, ${pSort});`);
}

/* ---------------- 合作伙伴 ---------------- */
sql.push('\n-- 合作伙伴（P平台/S建站/M支付/E ERP/O其他）');
const partners = read('partners.json');
let ptSort = 0;
for (const p of partners) {
  ptSort += 10;
  sql.push(`INSERT INTO partner(name, category, logo_url, website, is_top, sort_order) VALUES (${q(p.ConfigName)}, ${q(p.ConfigType || 'O')}, ${q(local(p.FileUrl))}, ${q(p.Website || '')}, ${p.IsTop ? 1 : 0}, ${ptSort});`);
}

/* ---------------- 新闻（模拟文章约 2000 字） ---------------- */
sql.push('\n-- 新闻中心（正文为模拟创作）');

function topicOf(title) {
  if (/亚马逊|FBM|FIST/.test(title)) return 'amazon';
  if (/TikTok/.test(title)) return 'tiktok';
  if (/税改|欧盟|UHF|PID|新规|美国USPS/.test(title)) return 'policy';
  if (/黑五|旺季|圣诞|礼包|礼遇|爆单/.test(title)) return 'peak';
  if (/荣誉|福布斯|荣获|奖/.test(title)) return 'award';
  return 'general';
}

const common = {
  trend: [
    '近年来，全球跨境电商市场保持稳健增长，消费者对配送时效、物流信息透明度与签收体验提出了更高要求，物流能力正成为卖家出海的核心竞争力之一。',
    '从行业格局看，跨境物流正从单一的价格竞争转向“时效 + 服务 + 合规”的综合比拼，能够提供稳定运力与全链路可视化的服务商更受卖家青睐。',
    '随着新兴市场消费需求释放，卖家在选品与渠道上更加多元，对物流产品的覆盖面、灵活性与定制化能力也提出了新的期待。',
    '与此同时，航空运力、海外末端派送与海关政策都在持续变化，卖家需要与物流伙伴保持紧密协同，才能从容应对旺季与政策节点。',
    '从平台侧看，主流电商平台不断完善履约考核体系，发货时效、轨迹回传与妥投率等指标与店铺流量、买家评分息息相关。',
    '越来越多卖家开始采用“多平台 + 多市场”的经营策略，对物流服务商的全球网络覆盖与一体化履约能力提出了更高标准。',
    '行业观察人士指出，未来跨境物流的竞争将聚焦在数字化能力、全球资源整合与合规经营三个方面。',
    '物流体验已成为影响海外消费者复购决策的重要因素，稳定的时效与清晰的轨迹信息能够显著提升店铺口碑。'
  ],
  impact: [
    '对卖家而言，首先要重新评估自身订单结构与目标市场的时效要求，把物流成本与消费者体验放在同一张表里综合测算。',
    '在备货节奏上，建议卖家结合平台活动日历与历史销量数据，提前做好安全库存规划，避免旺季集中出货带来的压力。',
    '从运营角度看，物流方案的调整还会影响店铺的履约指标与流量表现，卖家需要密切关注平台规则变化并及时优化发货策略。',
    '对于多平台经营的卖家，可以按照平台考核要求与客群特征，为不同渠道匹配差异化的物流产品组合。',
    '成本控制同样是卖家关注的重点，在保证时效的前提下，通过合理的重量段选择与包装优化，仍有一定降本空间。',
    '消费者体验层面，清晰的轨迹信息与稳定的派送时效能够有效降低客诉率与退款率，帮助卖家维护店铺评分。',
    '建议卖家定期复盘各线路的妥投时效、异常率与签收表现，用数据驱动渠道优化，而不是只看单一报价。',
    '对于新市场拓展，卖家可以先通过小批量测试验证物流方案的稳定性，再根据实际表现逐步放量。'
  ],
  capability: [
    '在运力端，云途物流持续加大航空资源投入，运营多架宽体全货机，并与国内外主流航空公司保持深度合作，确保旺季舱位稳定、时效可控。',
    '在网络端，云途物流建成覆盖全国 30+ 城市的免费上门揽收网络，以深圳、东莞、嘉善等枢纽中心为支点，连接全球 220+ 国家及地区。',
    '在系统端，云途物流打造了全链路数字化物流平台，从揽收、集货、干线运输到末端派送，每一个节点都可实时追踪、全程可视。',
    '在合规端，云途物流建立专业的关务团队与合规体系，帮助卖家阳光清关、合规出口，降低跨境经营风险。',
    '在服务端，云途物流组建了专业的客户服务团队，提供 8:00-23:00 的热线支持，及时响应卖家在发货过程中的各类问题。',
    '在末端，云途物流与全球优质派送资源深度合作，结合不同市场的派送习惯优化路由，努力提升妥投率与签收体验。',
    '在揽收环节，云途物流支持全国多城市一件上门揽收，卖家无需自行送货，即可完成从仓库到口岸的高效衔接。',
    '在时效保障方面，云途物流通过包机、固定舱位与跨国卡车干线等多种方式组合运力，努力为卖家提供稳定的全程时效。'
  ],
  advice: [
    '建议卖家提前梳理自身的产品结构、目标市场与订单节奏，选择与自身业务特性匹配的物流产品组合。',
    '旺季来临前应尽早完成备货计划，预留充足的打包与交接时间，避免因集中出货造成时效波动。',
    '合理设置尾程派送方式与库存分布，可以有效缩短全程时效，提升消费者签收体验与店铺评分。',
    '在使用新渠道或新线路前，建议先进行小批量测试，验证妥投时效与轨迹更新情况，再逐步放量。',
    '关注目的国政策与平台规则变化，及时调整申报信息与发货方案，是保障跨境物流顺畅的关键。',
    '与物流服务商保持密切沟通，共享销售预测与备货计划，有助于提前锁定舱位和运力资源。',
    '做好包裹包装与重量复核，避免因尺寸、重量申报不一致产生额外费用或延误。',
    '为高价值商品合理配置物流保障方案，并保存好交接凭证，便于异常情况快速处理。'
  ],
  close: [
    '未来，云途物流将继续以客户为中心，持续完善全球物流网络，与广大卖家携手共进，让跨境物流更简单、更高效。',
    '云途物流也将继续围绕卖家的真实需求打磨产品与服务，为跨境电商行业的高质量发展贡献力量。',
    '面向未来，云途物流期待与更多卖家与生态伙伴同行，共同把握全球市场的新机遇。',
    '相信通过物流服务商与卖家的紧密协作，跨境出海的每一份订单都能更稳、更快地送达消费者手中。'
  ]
};

const topics = {
  amazon: {
    name: '亚马逊 FBM 卖家',
    points: [
      '亚马逊 FBM（Fulfillment by Merchant）模式下，卖家自行负责仓储与发货，物流时效与妥投率直接影响账号健康度与买家体验。',
      '云途物流与亚马逊官方合作持续深化，围绕 FBM Ship+、备货时间压缩等卖家关注的问题，提供了直发专线、快速揽收、稳定清关与可追踪末端派送的一体化解决方案。',
      '与传统自发货相比，平台认证承运商在轨迹回传、妥投时效、异常处理等环节更加规范，能帮助卖家更好地满足平台的履约考核要求。'
    ],
    tips: '对于 FBM 卖家而言，选择平台认可的物流方案、用好官方补贴与流量扶持，是提升竞争力的有效路径。'
  },
  tiktok: {
    name: 'TikTok Shop 卖家',
    points: [
      'TikTok Shop 近年来在全球多个市场高速增长，内容电商的爆发式流量对卖家的发货速度与库存弹性提出了更高要求。',
      '云途物流针对 TikTok Shop 卖家的履约特点，推出 3PL 合作、国内直发免备货等灵活方案，帮助卖家缩短出库时间、降低备货压力。',
      '同时，依托全流程可视化追踪系统，卖家与消费者都能随时掌握包裹状态，减少因物流信息不透明带来的客诉。'
    ],
    tips: '借助平台大促节点做好内容种草与库存协同，配合稳定的物流履约，是 TikTok Shop 卖家实现持续增长的重要保障。'
  },
  policy: {
    name: '跨境合规与政策变化',
    points: [
      '近年来，欧美等主要跨境市场的税务与贸易政策持续调整，申报合规、税号管理、低值包裹规则等成为卖家必须重视的课题。',
      '云途物流密切关注各国政策动态，及时推出配套的物流政策与服务方案，帮助卖家在政策过渡期平稳切换，减少不确定性对业务的影响。',
      '针对可能出现的清关延误或末端波动，云途物流提前储备运力并优化路由，尽量保障包裹的时效稳定。'
    ],
    tips: '面对政策调整，卖家应尽早核对商品申报信息与税务资料，与物流服务商同步方案，避免临时变更造成损失。'
  },
  peak: {
    name: '旺季发货卖家',
    points: [
      '每年黑五、网一、圣诞等旺季，是跨境电商卖家全年订单最集中的阶段，也是物流时效最容易被考验的时期。',
      '云途物流提前锁定包机与舱位资源，增开揽收班次，并针对旺季推出新客礼遇与限时优惠政策，帮助卖家以更低的成本应对出货高峰。',
      '旺季期间，合理的发货节奏与准确的库存预测同样重要，卖家需要与物流服务商提前对齐出货计划。'
    ],
    tips: '旺季订单爆发前，提前备货、分批出货、选择时效稳定的专线产品，可以让卖家在大促中既接得住流量，又守得住口碑。'
  },
  award: {
    name: '跨境卖家',
    points: [
      '行业荣誉的背后，是云途物流在运力建设、服务品质与合规经营方面的长期投入。',
      '云途物流持续完善全球网络布局，提升揽收、中转、干线、清关与末端派送各环节的服务能力，赢得了众多平台与卖家的认可。',
      '在行业评选中获得肯定，也意味着更高的服务标准与责任，云途物流将以此为契机持续提升客户体验。'
    ],
    tips: '选择具备稳定运力与合规能力的物流伙伴，是卖家全球化经营的重要基础。'
  },
  general: {
    name: '跨境电商卖家',
    points: [
      '随着全球电商市场的持续发展，跨境卖家对物流时效、成本与服务体验的要求不断提高。',
      '云途物流围绕不同品类、不同重量段与不同市场的需求，构建了丰富的专线产品矩阵，覆盖服装、美妆、3C 电子、轻小件与大货等多种场景。',
      '通过自营专线与优质末端资源相结合，云途物流努力为卖家提供高性价比的一站式跨境物流服务。'
    ],
    tips: '结合自身业务选择合适的物流产品，并保持与物流服务商的良好沟通，有助于卖家在激烈的市场竞争中稳步前行。'
  }
};

function buildArticle(n, idx) {
  const t = topicOf(n.ConfigName);
  const pool = topics[t];
  const pick = (arr, off) => arr[((idx + off) % arr.length + arr.length) % arr.length];
  const lead = `导语：${n.ConfigName}。本文将围绕这一主题，为跨境卖家梳理事件背景、核心内容、对业务的影响以及可落地的实操建议，帮助大家更好地理解并应用相关信息。`;
  const sections = [
    ['事件背景', `${n.ConfigName}。${pool.points[0]}${pick(common.trend, idx)}${pick(common.trend, idx + 1)}${pick(common.trend, idx + 2)}${pick(common.trend, idx + 3)}`],
    ['核心内容', `${pool.points[1]}${pool.points[2]}${pick(common.capability, idx)}`],
    ['对卖家的影响', `${pool.tips}${pick(common.impact, idx)}${pick(common.impact, idx + 1)}${pick(common.impact, idx + 2)}${pick(common.impact, idx + 3)}`],
    ['云途的能力支撑', `${pick(common.capability, idx + 1)}${pick(common.capability, idx + 2)}${pick(common.capability, idx + 3)}${pick(common.capability, idx + 4)}${pick(common.capability, idx + 5)}`],
    ['卖家实操建议', `${pick(common.advice, idx)}${pick(common.advice, idx + 1)}${pick(common.advice, idx + 2)}${pick(common.advice, idx + 3)}${pick(common.advice, idx + 4)}${pick(common.advice, idx + 5)}`],
    ['行业展望', `${pick(common.trend, idx + 4)}${pick(common.trend, idx + 5)}${pick(common.trend, idx + 6)}${pick(common.trend, idx + 7)}`],
    ['结语', `${pick(common.close, idx)}${pick(common.close, idx + 1)}${pick(common.impact, idx + 4)}`]
  ];
  let html = `<p><strong>导语：</strong>${n.ConfigName}。本文将围绕这一主题，为跨境卖家梳理事件背景、核心内容、对业务的影响以及可落地的实操建议，帮助大家更好地理解并应用相关信息。</p>`;
  let chars = lead.length;
  for (const [h, body] of sections) {
    html += `<h3>${h}</h3><p>${body}</p>`;
    chars += body.length;
  }
  // 字数不足时补充趋势段落（尽量不与前文重复）
  const extras = [pick(common.close, idx + 2), pick(common.close, idx + 3)];
  for (const extra of extras) {
    if (chars >= 1950) break;
    html += `<p>${extra}</p>`;
    chars += extra.length;
  }
  return html.trim();
}

function summaryOf(title, t) {
  const map = {
    amazon: '聚焦亚马逊 FBM 卖家的发货时效与履约体验，解读云途物流相关服务方案与实操建议。',
    tiktok: '解析 TikTok Shop 卖家的履约需求，了解云途物流国内直发与 3PL 服务如何助力卖家增长。',
    policy: '梳理跨境税务与政策变化要点，帮助卖家提前做好合规准备，平稳度过政策过渡期。',
    peak: '旺季出货高峰来临，如何兼顾时效与成本？本文为卖家整理旺季发货策略与物流建议。',
    award: '云途物流再获行业认可，持续以稳定运力与优质服务助力跨境电商卖家全球化发展。',
    general: '围绕跨境电商物流的热点话题，为卖家提供时效、成本与合规方面的实用参考。'
  };
  return map[t] || title.slice(0, 60);
}

const newsRows = [];
for (const f of ['news_P.json', 'news_A.json']) {
  const rows = read(f).Datas || [];
  for (const n of rows) {
    const t = topicOf(n.ConfigName);
    newsRows.push({ id: n.Id, cat: n.ConfigType || (f === 'news_P.json' ? 'P' : 'A'), title: n.ConfigName, date: n.PublishDate, cover: local(n.FileUrl), top: n.Id === 28 ? 1 : 0, t });
  }
}
// 补一条通知类示例，保持栏目结构完整
if (!newsRows.some((n) => n.cat === 'N')) {
  newsRows.push({ id: 9001, cat: 'N', title: '关于云途物流官网系统升级维护的通知', date: '2026-10-15', cover: '', top: 0, t: 'general' });
}
let idx = 0;
for (const n of newsRows) {
  const html = buildArticle({ ConfigName: n.title }, idx);
  sql.push(`INSERT INTO news(id, category, title, summary, cover_url, publish_date, is_top, content) VALUES (${n.id}, ${q(n.cat)}, ${q(n.title)}, ${q(summaryOf(n.title, n.t))}, ${q(n.cover)}, ${q(n.date)}, ${n.top}, ${q(html)});`);
  idx++;
}

/* ---------------- 内页区块 ---------------- */
sql.push('\n-- 内页区块内容');
function section(pageKey, sectionKey, title, obj, sort) {
  sql.push(`INSERT INTO page_section(page_key, section_key, title, content_json, sort_order) VALUES (${q(pageKey)}, ${q(sectionKey)}, ${q(title || '')}, ${q(JSON.stringify(obj))}, ${sort});`);
}

section('global', 'footer', '', {
  columns: [
    { title: '关于我们', links: [{ label: '云途简介', linkType: 'ROUTE', url: '/about-us' }, { label: 'ESG', linkType: 'ROUTE', url: '/esg' }, { label: '新闻中心', linkType: 'ROUTE', url: '/newsroom/news' }, { label: '人才招聘', linkType: 'PLACEHOLDER', url: '' }] },
    { title: '产品服务', links: [{ label: '跨境B2C专线', linkType: 'ROUTE', url: '/our-solutions/b2c-dedicated-line' }, { label: 'FBA头程', linkType: 'PLACEHOLDER', url: '' }, { label: '云仓一件代发', linkType: 'PLACEHOLDER', url: '' }, { label: '定制化物流服务', linkType: 'PLACEHOLDER', url: '' }] },
    { title: '生态服务', links: [{ label: '合作伙伴', linkType: 'ROUTE', url: '/yun-ecosystem/partners' }, { label: '平台入驻', linkType: 'PLACEHOLDER', url: '' }, { label: '揽收服务', linkType: 'ROUTE', url: '/resource/collection-service' }, { label: '价格计算', linkType: 'ROUTE', url: '/resource/shipping-calculator' }] },
    { title: '资源工具', links: [{ label: '轨迹查询', linkType: 'PLACEHOLDER', url: '' }, { label: '海关编码查询', linkType: 'EXTERNAL', url: 'https://hs-tariff.yunexpress.com/' }, { label: '空运查询', linkType: 'PLACEHOLDER', url: '' }] }
  ],
  friendLinks: [
    { label: '纵腾集团', url: 'https://www.zongteng.com/' },
    { label: '云途货运', url: '' },
    { label: '谷仓海外仓', url: 'https://www.goodcang.com/' },
    { label: 'YUNFULFILLMENT', url: '' },
    { label: 'WORLDTECH', url: '' }
  ],
  socials: [
    { label: '公众号', qrcode: '/assets/psyt-image/imagesnew/images/qrcode-wechat.jpg', icon: '/assets/psyt-image/imagesnew/images/home-social-wechat.png' },
    { label: '小红书', qrcode: '/assets/psyt-image/imagesnew/images/qrcode-redbook.jpg', icon: '/assets/psyt-image/imagesnew/images/home-social-redbook.png' },
    { label: '抖音', qrcode: '/assets/psyt-image/imagesnew/images/qrcode-douyin.jpg', icon: '/assets/psyt-image/imagesnew/images/home-social-douyin.png' },
    { label: '视频号', qrcode: '/assets/psyt-image/imagesnew/images/qrcode-video.jpg', icon: '/assets/psyt-image/imagesnew/images/home-social-video.png' },
    { label: '微博', qrcode: '/assets/psyt-image/imagesnew/images/qrcode-weibo.png', icon: '/assets/psyt-image/imagesnew/images/home-social-weibo.png' }
  ],
  policies: [
    { label: 'Cookies政策', linkType: 'PLACEHOLDER', url: '' },
    { label: '个人信息保护政策', linkType: 'PLACEHOLDER', url: '' },
    { label: '注册协议', linkType: 'PLACEHOLDER', url: '' }
  ]
}, 10);

/* B2C 专线 */
section('b2c', 'hero', '', {
  eyebrow: '跨境B2C专线',
  title: '整合国际优质运力资源',
  subtitle: '打造高效全链路门到门自营专线服务',
  background: '/assets/psyt-image/imagesnew/images/about-us-title-bg.webp',
  highlights: [
    { title: '覆盖', value: '220+', unit: '国家及地区', icon: '/assets/psyt-image/imagesnew/images/b2c-01.webp' },
    { title: '一件揽收', desc: '全国30+城市提供一件上门揽收服务', icon: '/assets/psyt-image/imagesnew/images/b2c-02.webp' },
    { title: '轨迹追踪', desc: '全流程可视化追踪', icon: '/assets/psyt-image/imagesnew/images/b2c-03.webp' },
    { title: '多品类运输', desc: '满足服装、化妆品、带电、大货等产品运输需求', icon: '/assets/psyt-image/imagesnew/images/b2c-04.webp' },
    { title: '主流认可', desc: '市场及国际主流电商平台认可，实力保障', icon: '/assets/psyt-image/imagesnew/images/b2c-05.webp' },
    { title: '稳定合规', desc: '阳光高效，便捷清关', icon: '/assets/psyt-image/imagesnew/images/b2c-02.webp' }
  ]
}, 10);
section('b2c', 'solutions', '解决方案', {
  intro: '针对不同品类与不同市场的运输特点，云途物流打造了覆盖普货、带电、服装、化妆品与大货的专线产品矩阵，满足卖家多样化的跨境发货需求。',
  items: [
    { name: '全球专线·普货', image: '/assets/psyt-image/imagesnew/images/b2c-01.webp', desc: '适合常规日用品、服饰配件等普货品类，覆盖欧美、日韩、东南亚等核心市场，时效稳定、性价比高。', tags: ['门到门派送', '全程可追踪', '清关便捷'] },
    { name: '全球专线·带电', image: '/assets/psyt-image/imagesnew/images/b2c-02.webp', desc: '支持内置电池、配套电池等带电产品合规运输，专业包装与操作规范，保障运输安全。', tags: ['带电合规', '专业操作', '稳定时效'] },
    { name: '全球服装专线', image: '/assets/psyt-image/imagesnew/images/b2c-03.webp', desc: '服装品类实际重量不计材积，大幅降低运输成本，助力服装卖家高效履约、拓展全球市场。', tags: ['不计材积', '低成本', '高时效'] },
    { name: '全球化妆品专线', image: '/assets/psyt-image/imagesnew/images/b2c-04.webp', desc: '面向液体、膏体、乳液等美妆个护品类，提供安全、合规、高效的跨境物流解决方案。', tags: ['特殊品类', '合规运输', '安全妥投'] },
    { name: '大货专线', image: '/assets/psyt-image/imagesnew/images/b2c-05.webp', desc: '针对大货运输成本高、体积重量限制等痛点，推出大货专线产品，专为大货定制，有效降低空运成本。', tags: ['大件运输', '成本优化', '批量出货'] }
  ]
}, 20);

/* 合作伙伴页 */
section('partners', 'hero', '', {
  eyebrow: '生态服务',
  title: '合作伙伴',
  subtitle: '携手全球主流电商平台、建站服务商、支付机构与 ERP 服务商，共同打造开放共赢的跨境电商生态。',
  background: '/assets/psyt-image/imagesnew/images/about-us-title-bg.webp',
  categories: [
    { key: 'P', name: '电商平台', desc: '与全球主流电商平台官方合作，为平台卖家提供认证物流服务。' },
    { key: 'S', name: '独立站建站', desc: '对接主流独立站建站平台，让独立站卖家轻松接入云途物流服务。' },
    { key: 'E', name: 'ERP SaaS', desc: '与主流 ERP 系统无缝对接，实现订单、打单、发货一体化管理。' },
    { key: 'M', name: '支付', desc: '联合跨境支付机构，为卖家提供更便捷的资金与物流协同体验。' },
    { key: 'O', name: '其他', desc: '与物流追踪、浏览器工具等生态伙伴合作，持续丰富卖家服务场景。' }
  ],
  contact: { title: '商务合作', email: 'info@yunexpress.cn', desc: '欢迎平台、建站、ERP、支付等各类生态伙伴与我们联系，共同服务全球跨境卖家。' }
}, 10);

/* 关于我们 */
section('about', 'hero', '', {
  eyebrow: '关于云途',
  title: '专业的跨境电商物流服务商',
  subtitle: '云途物流（YunExpress）致力于为全球跨境电商卖家提供高效、稳定、合规的一站式物流服务。',
  background: '/assets/psyt-image/imagesnew/images/about-us-title-bg.webp',
  stats: [
    { value: '100+', label: '自营分公司' },
    { value: '30+', label: '集货中转中心' },
    { value: '100W+', label: '日均包裹处理量' },
    { value: '10000+', label: '服务企业级客户' },
    { value: '200+', label: '自营国际专线' },
    { value: '5000+', label: '专业物流服务人员' }
  ]
}, 10);
section('about', 'timeline', '发展历程', {
  milestones: [
    { year: '2014', events: ['云途物流在深圳成立'] },
    { year: '2015', events: ['开通美国、德国专线'] },
    { year: '2016', events: ['开通英国、法国专线'] },
    { year: '2017', events: ['开通意大利、西班牙、澳洲、日本专线', '成为 Amazon 官方推荐物流服务商'] },
    { year: '2018', events: ['开通奥地利、荷兰、瑞典、波兰专线', '成为 Joom 官方指定物流服务商', '成为 Wish 官方物流合作伙伴'] },
    { year: '2019', events: ['东莞智慧物流园全面开放', '成为 eBay 官方物流合作伙伴', '成为 Shopify 推荐物流合作伙伴；全球标快、特惠带电、特惠普货 3 档等级产品上线'] },
    { year: '2020', events: ['成为 Allegro、敦煌网、Fnac 官方推荐物流合作伙伴', '开通挪威、瑞士专线；开通美国平邮专线'] },
    { year: '2021', events: ['欧洲总部成立，全面开通欧洲 30 国专线', '开通东南亚、南美专线', '开通全球化妆品、服装等专线，服务专业化', '开通厦门-马城常态化包机', 'G2G 跨国卡车干线网络成型'] },
    { year: '2022', events: ['寮步枢纽中心启用', '进一步扩展拉美、亚太市场', '韩国、日本相继开仓', '升级巴西专线', '购置第一架波音飞机 777F 宽体货机执飞中欧专线'] },
    { year: '2023', events: ['云途物流国际航空枢纽落成', '云途电商快递发布', '4 架 B777F 宽体全货机'] },
    { year: '2024', events: ['嘉善枢纽中心启用', '云途特快产品发布'] }
  ],
  images: ['about-2014.webp', 'about-2015.webp', 'about-2016.webp', 'about-2017.webp', 'about-2018.webp', 'about-2019.webp', 'about-2020.webp', 'about-2021.webp', 'about-2022.webp', 'about-2023.webp', 'about-2024.webp'].map((f) => '/assets/psyt-image/imagesnew/images/' + f)
}, 20);
section('about', 'video', '品牌宣传片', {
  poster: '/assets/psyt-image/imagesnew/images/about-us-video-bg.webp',
  playIcon: '/assets/psyt-image/imagesnew/images/about-us-video-play.png',
  note: '云途物流国际航空枢纽宣传片',
  videoUrl: ''
}, 30);
section('about', 'network', '我们全球分布', {
  description: '云途物流在全球设立自营分公司与集货中转中心，构建起覆盖亚太、欧洲、北美、拉美等区域的服务网络。',
  regions: [
    { name: '中国总部', city: '深圳', address: '深圳市龙岗区坂田街道坂雪岗大道创汇国际中心17F' },
    { name: '华南枢纽', city: '东莞', address: '东莞智慧物流园' },
    { name: '华东枢纽', city: '嘉善', address: '嘉善枢纽中心' },
    { name: '欧洲总部', city: '欧洲', address: '欧洲总部及多个欧洲国家自营分公司' },
    { name: '北美', city: '美国', address: '美国自营分公司与集货中转中心' },
    { name: '亚太', city: '日本 / 韩国', address: '日本、韩国相继开仓' },
    { name: '拉美', city: '巴西', address: '巴西专线持续升级' }
  ],
  images: ['about-01.webp', 'about-02.webp', 'about-03.webp', 'about-04.webp', 'about-05.webp', 'about-06.webp'].map((f) => '/assets/psyt-image/imagesnew/images/' + f)
}, 40);
section('about', 'matrix', '集团服务矩阵', {
  description: '依托集团资源，云途物流与兄弟公司协同，构建覆盖专线、货运、海外仓、履约等环节的一体化跨境物流服务体系。',
  image: '/assets/psyt-image/imagesnew/images/about-matrix.webp',
  items: [
    { name: '跨境B2C专线', desc: '门到门自营专线小包服务' },
    { name: 'FBA头程', desc: '空运、海运头程物流解决方案' },
    { name: '云仓一件代发', desc: '仓配前置一站式云仓服务' },
    { name: '定制化物流', desc: '满足个性化需求的定制产品' }
  ]
}, 50);
section('about', 'jobs', '与云途物流一同携手共进', {
  description: '我们致力于将公司发展与员工个人发展需求相结合，让每位同事在工作中始终感受到云途物流卓越的文化氛围，体验个人职业成就，并不断提升生活质量。',
  background: '/assets/psyt-image/imagesnew/images/about-job-bg.png',
  positions: [
    { name: '国际物流管培生', dept: '客户服务', date: '2026-11-20' },
    { name: '海外仓运营专员', dept: '运营中心', date: '2026-11-08' },
    { name: '关务专员', dept: '关务中心', date: '2026-10-28' },
    { name: '产品经理（物流方向）', dept: '产品中心', date: '2026-10-15' }
  ]
}, 60);

/* ESG */
section('esg', 'hero', '', {
  eyebrow: 'ESG',
  title: '可持续发展',
  subtitle: '云途物流始终致力于探索绿色物流解决方案，促进环境及社会可持续发展，践行社会责任，探索美好生活。',
  background: '/assets/psyt-image/imagesnew/images/about-us-title-bg.webp'
}, 10);
section('esg', 'governance', '企业治理', {
  stat: { value: '100%', label: '供应商《廉洁协议》签署率' },
  description: '云途物流在信息安全、隐私保护方面领先同行，为客户合规出海提供服务保障。',
  items: [
    { title: '合规经营', desc: '建立健全企业合规管理体系，坚持依法合规经营，持续完善内部控制与风险管理机制。' },
    { title: '廉洁共建', desc: '与供应商全面签署《廉洁协议》，共同营造公开、公平、透明的合作环境。' },
    { title: '信息安全', desc: '持续加强信息安全管理与隐私保护能力建设，保障客户与用户数据安全。' }
  ]
}, 20);
section('esg', 'sustainability', '可持续发展', {
  description: '通过绿色环保箱解决方案，有效减少包裹运输时的资源消耗和碳排放，并搭载 RFID 芯片，在实现可追溯的同时增加循环次数。',
  stats: [
    { value: '50+', label: '骨架可循环次数', note: '骨架：50 次以上' },
    { value: '6-8', label: '外袋可循环次数', note: '外袋：6-8 次循环' },
    { value: '70%+', label: '新能源汽车使用占比', note: '持续扩大新能源汽车使用规模' },
    { value: '65.9', label: '二氧化碳排放量（千吨/年）', note: '可减少二氧化碳排放 65.9 千吨/年' }
  ],
  cards: [
    { title: '可持续环保箱', desc: '通过绿色环保箱解决方案，有效减少包裹运输时的资源消耗和碳排放，并搭载 RFID 芯片，在实现可追溯的同时增加循环次数。', image: '/assets/psyt-image/imagesnew/images/esg-01.webp' },
    { title: '绿色运输', desc: '采用排放友好型运输解决方案，持续扩大新能源汽车使用规模，优化碳足迹。', image: '/assets/psyt-image/imagesnew/images/esg-02.webp' },
    { title: '人文关怀', desc: '保障员工合法权益，尊重多元文化，提倡以人为本，为员工提供发展空间。', image: '/assets/psyt-image/imagesnew/images/esg-03.webp' }
  ]
}, 30);
section('esg', 'people', '人文关怀', {
  groups: [
    { title: '保障权益', items: ['依法保障员工工作时间及休假权益；', '推出职场防性骚扰政策，依法保障女性员工权益。'] },
    { title: '尊重多元', items: ['尊重不同的文化和思维，禁止性别、民族、宗教信仰等歧视行为，提倡以人为本，肯定员工价值，为员工提供发展空间；', '提倡性别平等，女性员工比例约达 50%。'] }
  ]
}, 40);

fs.writeFileSync(outFile, sql.join('\n') + '\n', 'utf8');
console.log('generated', outFile, 'lines', sql.length, 'news', newsRows.length);
