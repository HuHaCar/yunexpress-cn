<script setup lang="ts">
const route = useRoute()
const id = computed(() => String(route.params.id))

const { data: article, error } = await useFetch(() => `/api/public/news/${id.value}`, {
  key: computed(() => `news-detail-${id.value}`),
  transform: (res: any) => res?.data ?? null
})

const categoryLabel: Record<string, string> = { P: '新闻', A: '公告', N: '通知' }

const router = useRouter()
function goBack() {
  if (import.meta.client && window.history.length > 1) {
    router.back()
  } else {
    navigateTo('/newsroom/news')
  }
}

useSeoMeta({
  title: computed(() => (article.value ? `${article.value.title} - 云途物流新闻中心` : '新闻详情 - 云途物流')),
  description: computed(() => article.value?.summary || '')
})
</script>

<template>
  <div class="bg-neutral-50/60">
    <div class="page-container max-w-[980px] py-8 md:py-12">
      <!-- 返回上一级 -->
      <button
        type="button"
        class="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-white px-4 py-2 text-sm text-neutral-600 shadow-sm ring-1 ring-black/5 transition hover:text-brand-700"
        @click="goBack"
      >
        <svg viewBox="0 0 16 16" class="size-4" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M10 3 5 8l5 5" stroke-linecap="round" stroke-linejoin="round" /></svg>
        返回上一级
      </button>

      <article v-if="article" class="mt-5 overflow-hidden rounded-[28px] bg-white shadow-card ring-1 ring-black/5">
        <div class="px-6 pt-8 md:px-12 md:pt-12">
          <span class="inline-flex rounded-full bg-brand-50 px-3.5 py-1 text-xs font-medium text-brand-700">
            {{ categoryLabel[article.category] || '新闻' }}
          </span>
          <h1 class="mt-4 text-2xl font-bold leading-snug text-neutral-900 md:text-[34px] md:leading-tight">{{ article.title }}</h1>
          <div class="mt-4 flex flex-wrap items-center gap-x-5 gap-y-1 text-sm text-neutral-400">
            <span>发布时间：{{ article.publishDate }}</span>
            <span>来源：云途物流</span>
          </div>
        </div>

        <div v-if="article.coverUrl" class="mt-6 px-6 md:px-12">
          <img :src="article.coverUrl" :alt="article.title" class="max-h-[460px] w-full rounded-2xl object-cover" />
        </div>

        <!-- 正文（约 2000 字模拟文章） -->
        <div class="article-body px-6 py-8 md:px-12 md:py-10" v-html="article.content" />

        <div class="flex items-center justify-between border-t border-neutral-100 px-6 py-6 md:px-12">
          <p class="text-sm text-neutral-400">感谢您的阅读，更多资讯请关注云途物流新闻中心</p>
          <button type="button" class="btn-brand !px-6 !py-2 text-sm" @click="goBack">返回上一级</button>
        </div>
      </article>

      <!-- 文章不存在 -->
      <div v-else class="mt-6 rounded-[28px] bg-white px-6 py-20 text-center shadow-card ring-1 ring-black/5">
        <img src="/assets/psyt-image/imagesnew/images/no-data.webp" alt="暂无数据" class="mx-auto h-36 w-auto opacity-80" />
        <p class="mt-5 text-lg font-medium text-neutral-800">这篇内容暂时找不到了</p>
        <p class="mt-2 text-sm text-neutral-500">它可能已被移动或删除，您可以返回新闻中心浏览其他文章。</p>
        <NuxtLink to="/newsroom/news" class="btn-brand mt-7">返回新闻中心</NuxtLink>
      </div>
    </div>
  </div>
</template>
