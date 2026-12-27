import tailwindcss from '@tailwindcss/vite'

// ISR 缓存存储：使用文件系统（Docker 中挂载到 /data/cache 卷）；base 在构建时写入 Nitro 配置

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
    storage: {
      cache: { driver: 'fs', base: process.env.NUXT_CACHE_DIR || './.data/cache' }
    }
  },
  routeRules: {
    // 说明：ISR 缓存由 server/middleware/01.isr.ts 自托管实现（规则见 server/utils/isr.ts），
    // 这里不再写 routeRules.isr —— 否则 Nuxt 会把页面数据抽成外部 _payload.json，
    // 旧 HTML 配新 payload 会导致水合不一致；不写则 payload 内联在 HTML 里，缓存的是同一份快照。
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
