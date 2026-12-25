<script setup lang="ts">
defineProps<{ items: any[] }>()
const { openLink } = useLinkHandler()
</script>

<template>
  <section class="bg-neutral-50 py-14 md:py-20">
    <div class="page-container">
      <h2 class="section-title">产品服务</h2>
      <p class="section-subtitle">一百余种物流产品，满足多种物流需求</p>

      <div class="mt-10 grid grid-cols-1 gap-3 md:grid-cols-3">
        <button
          v-for="item in items"
          :key="item.id"
          type="button"
          class="group relative h-[230px] cursor-pointer overflow-hidden rounded-3xl text-left shadow-sm md:h-[280px]"
          @click="openLink(item)"
        >
          <img
            :src="item.imageUrl"
            :alt="item.name"
            loading="lazy"
            class="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div class="absolute inset-0 bg-gradient-to-r from-black/75 via-black/40 to-transparent" />

          <div class="relative z-10 flex h-full flex-col justify-center p-6 text-white md:p-8">
            <h3 class="text-2xl font-bold md:text-[28px]">{{ item.name }}</h3>
            <p class="mt-2.5 max-w-[320px] text-sm leading-relaxed text-white/85">{{ item.description }}</p>
            <span class="mt-5 inline-flex w-fit items-center gap-1.5 rounded-full bg-brand-500 px-5 py-2 text-sm font-medium text-neutral-900 transition group-hover:bg-brand-400">
              了解更多
              <svg viewBox="0 0 16 16" class="size-3.5 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" stroke-width="1.8">
                <path d="M3 8h10m0 0-3.5-3.5M13 8l-3.5 3.5" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
            </span>
          </div>
        </button>
      </div>
    </div>
  </section>
</template>
