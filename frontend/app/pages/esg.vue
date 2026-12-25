<script setup lang="ts">
const { data: page } = await useFetch('/api/public/page/esg', {
  key: 'page-esg',
  transform: (res: any) => res?.data ?? {}
})
const hero = computed<any>(() => page.value.hero ?? {})
const governance = computed<any>(() => page.value.governance ?? {})
const sustainability = computed<any>(() => page.value.sustainability ?? {})
const people = computed<any>(() => page.value.people ?? {})

useSeoMeta({
  title: 'ESG - 云途物流YunExpress',
  description: '云途物流始终致力于探索绿色物流解决方案，促进环境及社会可持续发展，践行社会责任。'
})
</script>

<template>
  <div>
    <!-- 头部横幅 -->
    <section class="relative overflow-hidden bg-neutral-900 text-white">
      <img :src="hero.background" alt="" class="absolute inset-0 h-full w-full object-cover opacity-55" />
      <div class="absolute inset-0 bg-gradient-to-r from-neutral-900/85 via-neutral-900/55 to-neutral-900/25" />
      <div class="page-container relative z-10 py-16 md:py-24">
        <p class="inline-flex rounded-full bg-brand-500/90 px-4 py-1 text-sm font-medium text-neutral-900">{{ hero.eyebrow || 'ESG' }}</p>
        <h1 class="mt-5 text-3xl font-bold md:text-5xl">{{ hero.title || '可持续发展' }}</h1>
        <p class="mt-4 max-w-[720px] text-base text-white/85 md:text-lg">{{ hero.subtitle }}</p>
      </div>
    </section>

    <!-- 企业治理 -->
    <section class="py-14 md:py-20">
      <div class="page-container">
        <h2 class="section-title">{{ governance.title || '企业治理' }}</h2>
        <div class="mt-10 grid items-center gap-8 rounded-[28px] bg-neutral-50 p-6 ring-1 ring-black/5 md:p-10 lg:grid-cols-[0.9fr_1.4fr]">
          <div v-if="governance.stat" class="rounded-3xl bg-white p-8 text-center shadow-sm">
            <p class="font-display text-5xl font-bold text-brand-500 md:text-6xl">{{ governance.stat.value }}</p>
            <p class="mt-3 text-base text-neutral-600">{{ governance.stat.label }}</p>
          </div>
          <div>
            <p class="text-base leading-relaxed text-neutral-700 md:text-lg">{{ governance.description }}</p>
            <div class="mt-6 grid gap-3 sm:grid-cols-3">
              <div v-for="(item, i) in governance.items || []" :key="i" class="rounded-2xl bg-white p-5 ring-1 ring-black/5">
                <h4 class="font-bold text-neutral-900">{{ item.title }}</h4>
                <p class="mt-2 text-sm leading-relaxed text-neutral-500">{{ item.desc }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 可持续发展 -->
    <section class="bg-neutral-50 py-14 md:py-20">
      <div class="page-container">
        <h2 class="section-title">{{ sustainability.title || '可持续发展' }}</h2>
        <p class="section-subtitle mx-auto max-w-[820px]">{{ sustainability.description }}</p>

        <div class="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
          <div v-for="(s, i) in sustainability.stats || []" :key="i" class="rounded-[24px] bg-white p-6 text-center shadow-sm ring-1 ring-black/5">
            <p class="font-display text-4xl font-bold text-brand-500 md:text-5xl">{{ s.value }}</p>
            <p class="mt-3 text-sm font-medium text-neutral-800">{{ s.label }}</p>
            <p v-if="s.note" class="mt-1.5 text-xs leading-relaxed text-neutral-400">{{ s.note }}</p>
          </div>
        </div>

        <div class="mt-8 grid gap-4 md:grid-cols-3">
          <div v-for="(card, i) in sustainability.cards || []" :key="i" class="group overflow-hidden rounded-[28px] bg-white shadow-sm ring-1 ring-black/5">
            <div class="overflow-hidden">
              <img :src="card.image" :alt="card.title" loading="lazy" class="h-[220px] w-full object-cover transition-transform duration-700 group-hover:scale-105" />
            </div>
            <div class="p-6">
              <h4 class="text-lg font-bold text-neutral-900">{{ card.title }}</h4>
              <p class="mt-2 text-sm leading-relaxed text-neutral-500">{{ card.desc }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 人文关怀 -->
    <section class="py-14 md:py-20">
      <div class="page-container">
        <h2 class="section-title">{{ people.title || '人文关怀' }}</h2>
        <div class="mt-10 grid gap-4 md:grid-cols-2">
          <div v-for="(g, i) in people.groups || []" :key="i" class="rounded-[28px] bg-neutral-50 p-7 ring-1 ring-black/5 md:p-8">
            <div class="flex items-center gap-3">
              <span class="flex size-10 items-center justify-center rounded-2xl bg-brand-500 text-neutral-900">
                <svg v-if="i === 0" viewBox="0 0 24 24" class="size-5" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3Z" stroke-linejoin="round" />
                </svg>
                <svg v-else viewBox="0 0 24 24" class="size-5" fill="none" stroke="currentColor" stroke-width="2">
                  <circle cx="9" cy="8" r="3" /><circle cx="17" cy="9" r="2.5" /><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6M15 14.5c3 .2 5 2.4 5 5.5" stroke-linecap="round" />
                </svg>
              </span>
              <h3 class="text-xl font-bold text-neutral-900">{{ g.title }}</h3>
            </div>
            <ul class="mt-5 space-y-3">
              <li v-for="(item, j) in g.items || []" :key="j" class="flex items-start gap-2.5 text-[15px] leading-relaxed text-neutral-600">
                <span class="mt-2 size-1.5 shrink-0 rounded-full bg-brand-500" />
                <span>{{ item }}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
