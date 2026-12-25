<script setup lang="ts">
defineProps<{ items: any[] }>()
const { openLink } = useLinkHandler()
</script>

<template>
  <section class="py-14 md:py-20">
    <div class="page-container">
      <h2 class="section-title">解决方案</h2>
      <p class="section-subtitle">深耕行业场景，为不同品类卖家提供专属物流方案</p>

      <div class="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <button
          v-for="item in items"
          :key="item.id"
          type="button"
          class="group relative h-[240px] cursor-pointer overflow-hidden rounded-3xl text-left text-white md:h-[280px]"
          @click="openLink(item)"
        >
          <img
            :src="item.imageUrl"
            :alt="item.name"
            loading="lazy"
            class="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-black/35 to-black/10 transition-colors duration-300 group-hover:from-black/85" />

          <div class="relative z-10 flex h-full flex-col justify-end p-5 md:p-6">
            <h3 class="text-lg font-bold md:text-xl">{{ item.name }}</h3>
            <p class="mt-2 line-clamp-3 text-[13px] leading-relaxed text-white/85 transition-all duration-300 md:line-clamp-none md:max-h-0 md:opacity-0 md:group-hover:max-h-40 md:group-hover:opacity-100">
              {{ item.description }}
            </p>
            <span class="mt-3 inline-flex items-center gap-1 text-sm font-medium text-brand-400">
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
