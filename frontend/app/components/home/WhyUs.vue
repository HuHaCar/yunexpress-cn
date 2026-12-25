<script setup lang="ts">
defineProps<{ items: any[] }>()
const { comingSoon } = usePlaceholder()
</script>

<template>
  <section class="py-14 md:py-20">
    <div class="page-container">
      <h2 class="section-title">为什么选择云途</h2>
      <p class="section-subtitle">合规驱动增长 · 揽收、运力、服务全程无忧</p>

      <div class="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div
          v-for="item in items"
          :key="item.id"
          class="group relative flex cursor-pointer flex-col overflow-hidden rounded-[28px] border border-white bg-[#f2f2f2] p-6 transition-all duration-300 hover:-translate-y-1.5 hover:bg-white hover:shadow-card md:p-7"
        >
          <div class="flex items-start justify-between">
            <div>
              <h3 class="text-xl font-bold text-neutral-900 md:text-2xl">{{ item.title }}</h3>
              <p class="mt-1 text-xs font-medium uppercase tracking-wide text-brand-600">{{ item.subtitle }}</p>
            </div>
            <img :src="item.iconUrl" :alt="item.title" loading="lazy" class="size-14 object-contain transition-transform duration-300 group-hover:scale-110 md:size-16" />
          </div>
          <p class="mt-5 flex-1 text-sm leading-relaxed text-neutral-600">{{ item.description }}</p>
          <button
            type="button"
            class="mt-6 inline-flex w-fit cursor-pointer items-center gap-1.5 text-sm font-medium text-brand-700 transition group-hover:gap-2.5"
            @click="comingSoon('更多服务详情正在整理完善中，我们的顾问可以为您详细介绍，欢迎点击右侧按钮留言咨询。')"
          >
            了解更多
            <svg viewBox="0 0 16 16" class="size-4" fill="none" stroke="currentColor" stroke-width="1.8">
              <path d="M3 8h10m0 0-3.5-3.5M13 8l-3.5 3.5" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  </section>
</template>
