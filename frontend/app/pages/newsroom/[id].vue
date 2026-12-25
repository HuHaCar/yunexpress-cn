<script setup lang="ts">
const route = useRoute()
const TABS = [
  { key: 'news', label: '新闻', category: 'P' },
  { key: 'announcements', label: '公告', category: 'A' },
  { key: 'notice', label: '通知', category: 'N' }
]
const tabKey = computed(() => String(route.params.id || 'news'))
const currentTab = computed(() => TABS.find((t) => t.key === tabKey.value) ?? TABS[0]!)
const page = computed(() => Math.max(Number(route.query.page || 1), 1))
const size = 3

const { data: newsData } = await useFetch('/api/public/news', {
  key: computed(() => `news-${tabKey.value}-${page.value}`),
  query: computed(() => ({ category: currentTab.value.category, page: page.value, size })),
  watch: [tabKey, page],
  transform: (res: any) => res?.data ?? { list: [], total: 0 }
})

const list = computed<any[]>(() => newsData.value?.list ?? [])
const total = computed<number>(() => newsData.value?.total ?? 0)
const totalPages = computed(() => Math.max(Math.ceil(total.value / size), 1))

function goPage(p: number) {
  if (p < 1 || p > totalPages.value || p === page.value) return
  navigateTo({ path: `/newsroom/${tabKey.value}`, query: p > 1 ? { page: String(p) } : {} })
}

function goTab(key: string) {
  navigateTo(`/newsroom/${key}`)
}

useSeoMeta({
  title: '新闻中心 - 云途物流YunExpress',
  description: '云途物流新闻中心，涵盖跨境物流前沿资讯、公司公告与通知。'
})
</script>

<template>
  <div>
    <!-- 头部横幅 -->
    <section class="relative overflow-hidden bg-neutral-900 text-white">
      <img src="/assets/psyt-image/imagesnew/images/about-us-title-bg.webp" alt="" class="absolute inset-0 h-full w-full object-cover opacity-55" />
      <div class="absolute inset-0 bg-gradient-to-r from-neutral-900/85 via-neutral-900/60 to-neutral-900/25" />
      <div class="page-container relative z-10 py-14 md:py-20">
        <p class="inline-flex rounded-full bg-brand-500/90 px-4 py-1 text-sm font-medium text-neutral-900">关于我们</p>
        <h1 class="mt-5 text-3xl font-bold md:text-5xl">新闻中心</h1>
        <p class="mt-4 max-w-[640px] text-base text-white/85">了解云途物流的最新动态、行业资讯与重要公告</p>
      </div>
    </section>

    <section class="py-10 md:py-14">
      <div class="page-container">
        <!-- 分类切换 -->
        <div class="flex flex-wrap gap-2">
          <button
            v-for="t in TABS"
            :key="t.key"
            type="button"
            class="cursor-pointer rounded-full px-7 py-2.5 text-sm font-medium transition"
            :class="tabKey === t.key ? 'bg-brand-500 text-neutral-900 shadow-sm' : 'bg-neutral-100 text-neutral-600 hover:bg-brand-50 hover:text-brand-700'"
            @click="goTab(t.key)"
          >{{ t.label }}</button>
        </div>

        <!-- 新闻列表 -->
        <div v-if="list.length" class="mt-8 space-y-4">
          <article
            v-for="n in list"
            :key="n.id"
            class="group grid gap-5 rounded-[28px] bg-neutral-50 p-5 ring-1 ring-black/5 transition hover:bg-white hover:shadow-card md:grid-cols-[240px_1fr] md:p-6"
          >
            <NuxtLink :to="`/newsroom/detail/${n.id}`" class="block overflow-hidden rounded-2xl bg-neutral-200">
              <img
                v-if="n.coverUrl"
                :src="n.coverUrl"
                :alt="n.title"
                loading="lazy"
                class="h-[160px] w-full object-cover transition-transform duration-700 group-hover:scale-105 md:h-full md:min-h-[150px]"
              />
              <div v-else class="flex h-[160px] items-center justify-center bg-gradient-to-br from-brand-400 to-brand-600 md:h-full">
                <span class="font-display text-2xl font-bold text-neutral-900/70">YunExpress</span>
              </div>
            </NuxtLink>

            <div class="flex flex-col">
              <p class="text-sm text-neutral-400">{{ n.publishDate }}</p>
              <h2 class="mt-2 text-lg font-bold leading-snug text-neutral-900 transition group-hover:text-brand-700 md:text-xl">
                <NuxtLink :to="`/newsroom/detail/${n.id}`">{{ n.title }}</NuxtLink>
              </h2>
              <p class="mt-2 line-clamp-2 text-sm leading-relaxed text-neutral-500">{{ n.summary }}</p>
              <div class="mt-4 md:mt-auto md:pt-4">
                <NuxtLink :to="`/newsroom/detail/${n.id}`" class="inline-flex items-center gap-1.5 rounded-full bg-brand-500 px-5 py-1.5 text-sm font-medium text-neutral-900 transition hover:bg-brand-600">
                  了解更多
                  <svg viewBox="0 0 16 16" class="size-3.5 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" stroke-width="1.8">
                    <path d="M3 8h10m0 0-3.5-3.5M13 8l-3.5 3.5" stroke-linecap="round" stroke-linejoin="round" />
                  </svg>
                </NuxtLink>
              </div>
            </div>
          </article>
        </div>

        <!-- 空状态 -->
        <div v-else class="mt-10 flex flex-col items-center rounded-[28px] bg-neutral-50 py-16 text-center ring-1 ring-black/5">
          <img src="/assets/psyt-image/imagesnew/images/no-data.webp" alt="暂无数据" class="h-32 w-auto opacity-80" />
          <p class="mt-4 text-sm text-neutral-500">暂无相关内容，新的消息正在路上</p>
        </div>

        <!-- 分页 -->
        <nav v-if="totalPages > 1" class="mt-10 flex items-center justify-center gap-2" aria-label="分页">
          <button
            type="button"
            class="flex size-10 cursor-pointer items-center justify-center rounded-full bg-neutral-100 text-neutral-600 transition hover:bg-brand-50 disabled:cursor-not-allowed disabled:opacity-40"
            :disabled="page <= 1"
            @click="goPage(page - 1)"
          >
            <svg viewBox="0 0 16 16" class="size-4" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M10 3 5 8l5 5" stroke-linecap="round" stroke-linejoin="round" /></svg>
          </button>
          <button
            v-for="p in totalPages"
            :key="p"
            type="button"
            class="size-10 cursor-pointer rounded-full text-sm font-medium transition"
            :class="p === page ? 'bg-brand-500 text-neutral-900' : 'bg-neutral-100 text-neutral-600 hover:bg-brand-50'"
            @click="goPage(p)"
          >{{ p }}</button>
          <button
            type="button"
            class="flex size-10 cursor-pointer items-center justify-center rounded-full bg-neutral-100 text-neutral-600 transition hover:bg-brand-50 disabled:cursor-not-allowed disabled:opacity-40"
            :disabled="page >= totalPages"
            @click="goPage(page + 1)"
          >
            <svg viewBox="0 0 16 16" class="size-4" fill="none" stroke="currentColor" stroke-width="1.8"><path d="m6 3 5 5-5 5" stroke-linecap="round" stroke-linejoin="round" /></svg>
          </button>
        </nav>
      </div>
    </section>
  </div>
</template>
