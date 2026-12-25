import tailwindcss from '@tailwindcss/vite'

// 运行时缓存：配置了 NUXT_REDIS_URL 时用 Redis 共享 ISR 缓存，否则用本地文件系统
const redisUrl = process.env.NUXT_REDIS_URL

export default defineNuxtConfig({
  compatibilityDate: '2026-01-01',
  devtools: { enabled: false },
  css: ['~/assets/css/main.css'],
  vite: {
    plugins: [tailwindcss()]
  },
  runtimeConfig: {
    apiBase: process.env.NUXT_API_BASE || 'http://127.0.0.1:8080',
    revalidateToken: process.env.NUXT_REVALIDATE_TOKEN || 'yunexpress-revalidate-token',
    public: {
      hsUrl: process.env.NUXT_PUBLIC_HS_URL || 'https://hs-tariff.yunexpress.com/',
      trackUrl: process.env.NUXT_PUBLIC_TRACK_URL || 'https://www.yuntrack.com/parcelTracking'
    }
  },
  nitro: {
    storage: redisUrl
      ? { cache: { driver: 'redis', url: redisUrl } }
      : { cache: { driver: 'fs', base: process.env.NUXT_CACHE_DIR || './.data/cache' } }
  },
  routeRules: {
    // 内容页启用 ISR：缓存 HTML，过期后后台重新生成
    '/': { isr: 300 },
    '/our-solutions/**': { isr: 3600 },
    '/yun-ecosystem/**': { isr: 3600 },
    '/about-us': { isr: 3600 },
    '/esg': { isr: 3600 },
    '/newsroom/**': { isr: 600 },
    // 静态资源长缓存
    '/assets/**': { headers: { 'cache-control': 'public, max-age=31536000, immutable' } }
  },
  app: {
    head: {
      htmlAttrs: { lang: 'zh-CN' },
      title: '云途物流YunExpress - 专业的跨境电商国际专线小包物流服务商',
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'keywords', content: '云途物流,跨境电商物流,国际专线,跨境专线小包,美国专线,欧洲专线,日本专线' },
        { name: 'description', content: '云途物流（YunExpress）——专业的跨境电商国际专线小包物流服务商，提供全球专线、FBA头程、云仓一件代发等一站式跨境物流服务。' }
      ]
    }
  }
})
