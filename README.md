# yunexpress-cn 官网（高保真仿站）

基于云途物流官网（www.yunexpress.cn）公开页面制作的高保真演示站，仅部署在自有服务器、不对外公开运营。内容数据全部入库，由后端接口提供；首页轮播（含视频）地址从数据库读取。

- 前端：Nuxt 4（Vue 3 + TypeScript）+ Tailwind CSS 4 + SCSS 变量 + Swiper，自托管 ISR（SWR 语义）
- 后端：Spring Boot 3.5 + Java 21 + JdbcTemplate + Flyway + MySQL 8
- 部署：Docker Compose（MySQL + Redis + backend + frontend）

## 页面清单

| 路由 | 说明 |
|---|---|
| `/` | 首页：视频/图片轮播、轨迹查询（跳 yuntrack 带单号）、运费试算（委婉提示）、海关编码查询（跳 hs-tariff）、数据统计、为什么选择云途、全球网络布局、解决方案、产品服务、合作伙伴 |
| `/our-solutions/b2c-dedicated-line` | 跨境 B2C 专线：头部横幅、六大亮点、解决方案 Tab |
| `/yun-ecosystem/partners` | 合作伙伴：五类生态伙伴 Logo 墙（有官网的外链跳转）、商务合作 |
| `/about-us` | 关于云途：数据统计、发展历程（2014–2024）、宣传片、全球分布、集团服务矩阵、人才招聘 |
| `/esg` | ESG：企业治理、可持续发展、人文关怀 |
| `/newsroom/news` `/newsroom/announcements` `/newsroom/notice` | 新闻中心：分类切换、每页 3 条、分页 |
| `/newsroom/detail/:id` | 新闻详情：约 2000 字模拟文章、底部「返回上一级」按钮 |
| 其它站内路径 | 统一的「页面正在精心筹备中」页面（无生硬的“敬请期待”字样） |

登录/注册跳原站 passport；页脚与悬浮条的留言表单提交到后端入库，返回委婉的感谢提示。

## 目录结构

```text
yunexpress-cn/
├── backend/                         # Spring Boot 后端
│   ├── src/main/java/com/yunexpress/
│   │   ├── common/                  # ApiResponse 统一响应
│   │   ├── content/                 # ContentRepository（JdbcTemplate）、PublicController
│   │   └── exception/               # 全局异常处理
│   ├── src/main/resources/
│   │   ├── application.yml
│   │   └── db/migration/            # V1 表结构、V2 初始化内容（由 scripts/gen-seed.mjs 生成）
│   ├── Dockerfile
│   └── pom.xml
├── frontend/                        # Nuxt 4 前端
│   ├── app/
│   │   ├── components/              # 布局组件 + home/ 首页区块组件
│   │   ├── composables/             # useSite / useToast / usePlaceholder / useLinkHandler
│   │   ├── layouts/default.vue
│   │   ├── pages/                   # 上述页面
│   │   └── assets/css/main.css      # Tailwind 主题（品牌色、字体、动画）
│   ├── public/assets/               # 抓取到本地的图片、视频、字体、SVG
│   ├── server/
│   │   ├── api/[...path].ts         # /api/** 同源代理到 Spring Boot
│   │   ├── middleware/01.isr.ts     # ISR：命中返回缓存 / 过期先旧后新
│   │   ├── plugins/isr.ts           # 渲染完成回写缓存
│   │   ├── routes/revalidate.post.ts# 按需清缓存接口
│   │   └── utils/isr.ts             # 路径 → TTL 规则
│   ├── nuxt.config.ts
│   └── Dockerfile
├── scripts/
│   ├── gen-seed.mjs                 # 生成 V2 初始化 SQL（含约 2000 字/篇的 24 篇模拟文章）
│   └── data/                        # 抓取的原始配置 JSON（轮播、合作伙伴、新闻标题）
├── docker-compose.dev.yml           # 本地开发：MySQL + Redis
├── docker-compose.prod.yml          # 生产：全套容器
├── .env.example / .env.prod.example
└── README.md
```

## 数据表（为下一期后台管理系统预留）

`site_setting` 站点配置、`nav_menu` 多级导航、`banner` 首页轮播（图片/视频 URL）、`home_stat` 首页统计、`why_us` 卖点、`industry` 行业方案、`product_card` 产品卡片、`partner` 合作伙伴（P/S/M/E/O 分类）、`news` 新闻（P 新闻/A 公告/N 通知）、`page_section` 内页区块（b2c/partners/about/esg/global 的 JSON 内容）、`contact_message` 留言。

## 后端接口

| 方法 | 路径 | 说明 |
|---|---|---|
| GET | `/api/public/site` | 站点配置 + 导航树 + 页脚配置 |
| GET | `/api/public/home` | 首页聚合数据（banners/stats/whyUs/industries/products/partners） |
| GET | `/api/public/banners` | 首页轮播列表（URL 来自 `banner` 表） |
| GET | `/api/public/page/{b2c\|partners\|about\|esg}` | 内页区块 |
| GET | `/api/public/partners` | 全部合作伙伴 |
| GET | `/api/public/news?category=P&page=1&size=3` | 新闻分页列表 |
| GET | `/api/public/news/{id}` | 新闻详情 |
| POST | `/api/public/contact` | 留言提交（入库 `contact_message`） |

## 本地开发

```bash
# 1. 启动 MySQL(13306) + Redis(16379)，避免与本机已有的 3306/6379 冲突
cp .env.example .env
docker compose -f docker-compose.dev.yml up -d

# 2. 后端（本机 8080 被占用时换端口）
cd backend
DB_HOST=127.0.0.1 DB_PORT=13306 DB_USER=yunexpress DB_PASSWORD=yunexpress123 SERVER_PORT=18080 \
  ./mvnw spring-boot:run

# 3. 前端
cd frontend
npm install
NUXT_API_BASE=http://127.0.0.1:18080 npm run dev
```

修改初始化内容：编辑 `scripts/gen-seed.mjs` 后执行 `node scripts/gen-seed.mjs`，再清空数据库重新启动后端由 Flyway 建表导数据。

## ISR 说明与验证

Nuxt 官方在 Vercel/Netlify 上有平台级 ISR；自托管 node-server 下本项目通过 Nitro `cache` 存储实现同等体验的 ISR（SWR 语义）：

- 规则见 `frontend/server/utils/isr.ts`：`/` 300s，`/our-solutions/**`、`/yun-ecosystem/**`、`/about-us`、`/esg` 3600s，`/newsroom/**` 600s（带查询参数的分页各自缓存）
- 未命中：SSR 渲染并回写缓存，响应头 `x-isr-cache: MISS`
- 命中且未过期：直接返回缓存 HTML，`x-isr-cache: HIT`
- 已过期：先返回旧页面（`x-isr-cache: STALE`），后台异步重新渲染并回写
- 缓存存储：配置了 `NUXT_REDIS_URL` 用 Redis（多实例共享），否则用文件卷 `/data/cache`

```bash
curl -sI http://127.0.0.1:3000/about-us | grep -i x-isr      # MISS → HIT
# 按需刷新（后台管理上线后调用；不传 paths 则清空全部页面缓存）
curl -X POST -H 'Content-Type: application/json' -H 'x-revalidate-token: yunexpress-revalidate-token' \
  -d '{"paths":["/about-us"]}' http://127.0.0.1:3000/revalidate
```

## 生产部署（4 核 4G 服务器）

```bash
cp .env.prod.example .env.prod    # 修改所有 CHANGE_ME
docker compose --env-file .env.prod -f docker-compose.prod.yml up -d --build
```

- 访问：`http://服务器IP:${WEB_PORT}`（默认 80）
- 容器内存限制：mysql 512M、backend 448M（JVM -Xmx320m）、frontend 384M、redis 96M
- 建议在服务器上开启 2G swap；若在服务器上构建吃紧，可在本地 `docker save` 镜像后上传
- 启动后 `docker compose -f docker-compose.prod.yml ps` 等 backend 健康后访问首页

## 说明

- 图片、视频、字体等素材抓取自原站并本地托管；Logo、文案、电话、备案号等敏感信息按演示需要保留，上线公网前请自行评估替换。
- 本期不含后台管理系统，内容通过数据库 / Flyway 脚本维护；表结构与 `page_section` JSON 已按后台可编辑的方式设计。
