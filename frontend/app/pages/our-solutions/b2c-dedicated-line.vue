<script setup lang="ts">
const { data: page } = await useFetch('/api/public/page/b2c', {
  key: 'page-b2c',
  transform: (res: any) => res?.data ?? {}
})
const hero = computed<any>(() => page.value.hero ?? {})
const solutions = computed<any>(() => page.value.solutions ?? {})
const activeTab = ref(0)
const activeItem = computed<any>(() => (solutions.value.items || [])[activeTab.value] ?? null)

useSeoMeta({
  title: '跨境B2C专线 - 云途物流产品服务',
  description: '整合国际优质运力资源，打造高效全链路门到门自营专线服务。'
})
</script>

<template>
  <div>
    <!-- 头部横幅 -->
    <section class="relative overflow-hidden bg-neutral-900 text-white">
      <img :src="hero.background" alt="" class="absolute inset-0 h-full w-full object-cover opacity-60" />
      <div class="absolute inset-0 bg-gradient-to-r from-neutral-900/85 via-neutral-900/55 to-neutral-900/20" />
      <div class="page-container relative z-10 py-16 md:py-24">
        <p class="inline-flex rounded-full bg-brand-500/90 px-4 py-1 text-sm font-medium text-neutral-900">{{ hero.eyebrow || '跨境B2C专线' }}</p>
        <h1 class="mt-5 max-w-[760px] text-3xl font-bold leading-tight md:text-5xl">{{ hero.title }}</h1>
        <p class="mt-4 max-w-[640px] text-lg text-white/85 md:text-2xl">{{ hero.subtitle }}</p>
      </div>
    </section>

    <!-- 六大亮点 -->
    <section class="relative z-10 -mt-10 md:-mt-14">
      <div class="page-container">
        <div class="grid grid-cols-2 gap-3 rounded-[28px] bg-white p-4 shadow-card ring-1 ring-black/5 md:grid-cols-3 md:gap-4 md:p-6 lg:grid-cols-6">
          <div v-for="(h, i) in hero.highlights || []" :key="i" class="flex flex-col items-center rounded-2xl px-2 py-4 text-center transition hover:bg-brand-50 md:py-5">
            <img :src="h.icon" :alt="h.title" class="h-14 w-auto object-contain md:h-16" />
            <p class="mt-3 text-base font-bold text-neutral-900 md:text-lg">
              {{ h.title }}
              <span v-if="h.value" class="ml-1 font-display text-brand-600">{{ h.value }}</span>
            </p>
            <p v-if="h.unit" class="mt-1 text-sm text-neutral-500">{{ h.unit }}</p>
            <p v-if="h.desc" class="mt-1 text-[13px] leading-relaxed text-neutral-500">{{ h.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- 解决方案 -->
    <section class="py-14 md:py-20">
      <div class="page-container">
        <h2 class="section-title">{{ solutions.title || '解决方案' }}</h2>
        <p class="section-subtitle">{{ solutions.intro }}</p>

        <div class="mt-10 grid gap-6 lg:grid-cols-[280px_1fr]">
          <!-- 左侧产品切换 -->
          <div class="no-scrollbar flex gap-2 overflow-x-auto lg:flex-col lg:overflow-visible">
            <button
              v-for="(item, i) in solutions.items || []"
              :key="i"
              type="button"
              class="shrink-0 cursor-pointer rounded-2xl px-5 py-3.5 text-left text-sm font-medium transition lg:w-full lg:text-base"
              :class="activeTab === i ? 'bg-brand-500 text-neutral-900 shadow-sm' : 'bg-neutral-100 text-neutral-600 hover:bg-brand-50 hover:text-brand-700'"
              @click="activeTab = i"
            >{{ item.name }}</button>
          </div>

          <!-- 右侧详情 -->
          <div v-if="activeItem" class="overflow-hidden rounded-[28px] bg-neutral-50 ring-1 ring-black/5">
            <div class="grid md:grid-cols-2">
              <div class="flex items-center justify-center bg-white p-6 md:p-8">
                <img :src="activeItem.image" :alt="activeItem.name" class="max-h-[280px] w-full object-contain" />
              </div>
              <div class="flex flex-col justify-center p-6 md:p-8">
                <h3 class="text-2xl font-bold text-neutral-900">{{ activeItem.name }}</h3>
                <p class="mt-3 text-[15px] leading-relaxed text-neutral-600">{{ activeItem.desc }}</p>
                <div class="mt-5 flex flex-wrap gap-2">
                  <span v-for="tag in activeItem.tags || []" :key="tag" class="rounded-full bg-brand-50 px-3.5 py-1.5 text-sm text-brand-700">{{ tag }}</span>
                </div>
                <button type="button" class="btn-brand mt-7 w-fit" @click="usePlaceholder().comingSoon('该产品详情页正在制作中，如需了解线路报价与时效，欢迎点击右侧按钮留言，我们会第一时间为您解答。')">咨询该产品</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
