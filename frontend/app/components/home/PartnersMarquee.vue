<script setup lang="ts">
defineProps<{ items: any[] }>()
const loop = computed<any[]>(() => [])
</script>

<template>
  <section class="py-14 md:py-20">
    <div class="page-container">
      <h2 class="section-title">合作伙伴</h2>
      <p class="section-subtitle">与全球主流电商平台及生态伙伴深度合作</p>
      <div class="mt-5 flex justify-center">
        <NuxtLink to="/yun-ecosystem/partners" class="btn-brand">了解更多</NuxtLink>
      </div>

      <div class="relative mt-10 overflow-hidden py-2 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        <div class="marquee-track gap-3">
          <template v-for="round in 2" :key="round">
            <div
              v-for="p in items"
              :key="round + '-' + p.id"
              class="flex h-[88px] w-[170px] shrink-0 items-center justify-center rounded-2xl bg-neutral-50 px-5 ring-1 ring-black/5 md:w-[200px]"
              :title="p.name"
            >
              <img :src="p.logoUrl" :alt="p.name" loading="lazy" class="max-h-12 max-w-full object-contain" />
            </div>
          </template>
        </div>
      </div>
    </div>
  </section>
</template>
