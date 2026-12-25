<script setup lang="ts">
const { data: page } = await useFetch('/api/public/page/partners', {
  key: 'page-partners',
  transform: (res: any) => res?.data ?? {}
})
const { data: partnerRes } = await useFetch('/api/public/partners', {
  key: 'partners-all',
  transform: (res: any) => res?.data ?? []
})
const hero = computed<any>(() => page.value.hero ?? {})
const categories = computed<any[]>(() => hero.value.categories ?? [])
const active = ref('P')
const activeCategory = computed(() => categories.value.find((c) => c.key === active.value) ?? categories.value[0])

const grouped = computed<Record<string, any[]>>(() => {
  const map: Record<string, any[]> = {}
  for (const p of partnerRes.value || []) {
    if (!map[p.category]) map[p.category] = []
    map[p.category]!.push(p)
  }
  return map
})
const list = computed<any[]>(() => grouped.value[active.value] || [])

const { show } = useToast()
function openPartner(p: any) {
  if (p.website) {
    window.open(p.website, '_blank', 'noopener')
  } else {
    show(`${p.name} 与云途物流已建立生态合作，更多合作详情正在整理中，感谢关注。`)
  }
}

useSeoMeta({
  title: '合作伙伴 - 云途物流合作伙伴',
  description: '云途物流携手全球主流电商平台、独立站建站、ERP、支付等生态伙伴，共建跨境电商服务生态。'
})
</script>

<template>
  <div>
    <!-- 头部横幅 -->
    <section class="relative overflow-hidden bg-neutral-900 text-white">
      <img :src="hero.background" alt="" class="absolute inset-0 h-full w-full object-cover opacity-55" />
      <div class="absolute inset-0 bg-gradient-to-r from-neutral-900/85 via-neutral-900/55 to-neutral-900/20" />
      <div class="page-container relative z-10 py-16 text-center md:py-24">
        <p class="inline-flex rounded-full bg-brand-500/90 px-4 py-1 text-sm font-medium text-neutral-900">{{ hero.eyebrow || '生态服务' }}</p>
        <h1 class="mt-5 text-3xl font-bold md:text-5xl">{{ hero.title || '合作伙伴' }}</h1>
        <p class="mx-auto mt-4 max-w-[720px] text-base text-white/85 md:text-lg">{{ hero.subtitle }}</p>
      </div>
    </section>

    <!-- 分类与 Logo 墙 -->
    <section class="py-12 md:py-16">
      <div class="page-container">
        <div class="flex flex-wrap justify-center gap-2">
          <button
            v-for="c in categories"
            :key="c.key"
            type="button"
            class="cursor-pointer rounded-full px-6 py-2.5 text-sm font-medium transition"
            :class="active === c.key ? 'bg-brand-500 text-neutral-900 shadow-sm' : 'bg-neutral-100 text-neutral-600 hover:bg-brand-50 hover:text-brand-700'"
            @click="active = c.key"
          >{{ c.name }}</button>
        </div>

        <div v-if="activeCategory" class="mt-6 text-center">
          <p class="text-[15px] text-neutral-500">{{ activeCategory.desc }}</p>
        </div>

        <div class="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          <button
            v-for="p in list"
            :key="p.id"
            type="button"
            class="group flex h-[110px] cursor-pointer flex-col items-center justify-center rounded-2xl bg-neutral-50 px-4 ring-1 ring-black/5 transition hover:-translate-y-1 hover:bg-white hover:shadow-card"
            :title="p.website ? '访问 ' + p.name : p.name"
            @click="openPartner(p)"
          >
            <img :src="p.logoUrl" :alt="p.name" loading="lazy" class="max-h-12 max-w-[80%] object-contain transition-transform duration-300 group-hover:scale-105" />
            <span class="mt-3 line-clamp-1 max-w-full text-xs text-neutral-500">{{ p.name }}</span>
          </button>
        </div>
      </div>
    </section>

    <!-- 商务合作 -->
    <section v-if="hero.contact" class="pb-16 md:pb-20">
      <div class="page-container">
        <div class="flex flex-col items-start justify-between gap-5 rounded-[28px] bg-neutral-900 px-7 py-8 text-white md:flex-row md:items-center md:px-10">
          <div>
            <p class="text-sm font-medium text-brand-400">{{ hero.contact.title || '商务合作' }}</p>
            <p class="mt-2 max-w-[620px] text-[15px] text-white/80">{{ hero.contact.desc }}</p>
          </div>
          <div class="flex flex-col items-start gap-2 md:items-end">
            <a :href="'mailto:' + hero.contact.email" class="font-display text-xl font-bold text-brand-400 md:text-2xl">{{ hero.contact.email }}</a>
            <span class="text-xs text-white/60">期待与您携手，共同服务全球跨境卖家</span>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
