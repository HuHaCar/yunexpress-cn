<script setup lang="ts">
const { data: site } = await useSite()
const { comingSoon } = usePlaceholder()
const contactVisible = useState('contact-modal-visible', () => false)
const { openLink } = useLinkHandler()

const settings = computed<Record<string, string>>(() => site.value?.settings ?? {})
const footer = computed<any>(() => site.value?.global?.footer ?? {})
const columns = computed<any[]>(() => footer.value.columns ?? [])
const friendLinks = computed<any[]>(() => footer.value.friendLinks ?? [])
const socials = computed<any[]>(() => footer.value.socials ?? [])
const policies = computed<any[]>(() => footer.value.policies ?? [])
</script>

<template>
  <footer class="mt-16 bg-[#f5f6f7] text-neutral-700 md:mt-24">
    <!-- 底部 CTA -->
    <div class="border-b border-neutral-200/70 bg-white">
      <div class="page-container flex flex-col items-start justify-between gap-6 py-8 md:flex-row md:items-center">
        <div>
          <p class="text-xs font-medium uppercase tracking-[0.2em] text-brand-600">{{ settings.tagline }}</p>
          <h3 class="mt-2 text-2xl font-bold text-neutral-900 md:text-3xl">与云途物流一同携手共进</h3>
          <p class="mt-2 text-sm text-neutral-500">全球业务发展 · 获取专属跨境物流报价方案</p>
        </div>
        <div class="flex flex-wrap items-center gap-3">
          <button type="button" class="btn-brand" @click="contactVisible = true">获取报价</button>
          <button type="button" class="btn-outline" @click="contactVisible = true">联系我们</button>
        </div>
      </div>
    </div>

    <div class="page-container grid gap-10 py-12 lg:grid-cols-[1.1fr_2fr_1.2fr]">
      <!-- 客服与地址 -->
      <div>
        <p class="text-sm text-neutral-500">客户服务</p>
        <a :href="`tel:${settings.hotline || ''}`" class="mt-1 block font-display text-3xl font-bold tracking-wide text-brand-600">
          {{ settings.hotline }}
        </a>
        <p class="mt-1 text-sm text-neutral-500">服务时间：{{ settings.hotlineHours }}</p>

        <div class="mt-6 space-y-3 text-sm">
          <p class="flex items-start gap-2">
            <img src="/assets/psyt-image/imagesnew/images/home-icon-location.webp" alt="" class="mt-0.5 size-5 shrink-0" />
            <span>{{ settings.address }}</span>
          </p>
          <p class="flex items-center gap-2">
            <img src="/assets/psyt-image/imagesnew/images/home-icon-phone.webp" alt="" class="size-5 shrink-0" />
            <span>商务合作：{{ settings.email }}</span>
          </p>
        </div>

        <div class="mt-6 flex flex-wrap gap-2">
          <a
            :href="settings.trackUrl || '#'"
            target="_blank"
            rel="noopener"
            class="rounded-full border border-neutral-300 px-4 py-1.5 text-xs text-neutral-700 transition hover:border-brand-500 hover:text-brand-700"
          >轨迹查询</a>
          <a
            :href="settings.hsUrl || '#'"
            target="_blank"
            rel="noopener"
            class="rounded-full border border-neutral-300 px-4 py-1.5 text-xs text-neutral-700 transition hover:border-brand-500 hover:text-brand-700"
          >海关编码查询</a>
        </div>
      </div>

      <!-- 页脚导航列 -->
      <div class="grid grid-cols-2 gap-8 sm:grid-cols-4">
        <div v-for="col in columns" :key="col.title">
          <h4 class="text-[15px] font-bold text-neutral-900">{{ col.title }}</h4>
          <ul class="mt-4 space-y-2.5">
            <li v-for="link in col.links" :key="link.label">
              <button
                type="button"
                class="cursor-pointer text-left text-sm text-neutral-500 transition hover:text-brand-700"
                @click="openLink(link)"
              >{{ link.label }}</button>
            </li>
          </ul>
        </div>
      </div>

      <!-- 社媒矩阵 -->
      <div>
        <h4 class="text-[15px] font-bold text-neutral-900">社媒矩阵</h4>
        <div class="mt-4 grid grid-cols-5 gap-2 sm:grid-cols-5">
          <div v-for="s in socials" :key="s.label" class="group relative">
            <div class="overflow-hidden rounded-xl bg-white p-1.5 shadow-sm ring-1 ring-black/5">
              <img :src="s.qrcode" :alt="s.label + '二维码'" loading="lazy" class="aspect-square w-full rounded-lg object-cover" />
            </div>
            <p class="mt-1.5 flex items-center justify-center gap-1 text-center text-[11px] text-neutral-500">
              <img :src="s.icon" alt="" class="size-3.5" />
              {{ s.label }}
            </p>
          </div>
        </div>

        <h4 class="mt-8 text-[15px] font-bold text-neutral-900">友情链接</h4>
        <div class="mt-3 flex flex-wrap gap-x-4 gap-y-2">
          <a
            v-for="f in friendLinks"
            :key="f.label"
            :href="f.url || undefined"
            :target="f.url ? '_blank' : undefined"
            rel="noopener"
            class="text-sm text-neutral-500 transition hover:text-brand-700"
            :class="!f.url ? 'cursor-pointer' : ''"
            @click="!f.url && comingSoon('该合作站点链接正在整理中，稍后即可访问，感谢关注。')"
          >{{ f.label }}</a>
        </div>
      </div>
    </div>

    <!-- 版权与备案 -->
    <div class="border-t border-neutral-200/70">
      <div class="page-container flex flex-col items-center justify-between gap-3 py-5 text-xs text-neutral-500 md:flex-row">
        <p>{{ settings.copyright }}</p>
        <div class="flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
          <button
            v-for="p in policies"
            :key="p.label"
            type="button"
            class="cursor-pointer transition hover:text-brand-700"
            @click="openLink(p)"
          >{{ p.label }}</button>
          <span class="hidden text-neutral-300 md:inline">|</span>
          <span class="flex items-center gap-1">
            <img src="/assets/psyt-image/imagesnew/images/beian_icon.png" alt="" class="size-4" />
            {{ settings.icp }}
          </span>
          <span>{{ settings.policeRecord }}</span>
        </div>
      </div>
    </div>
  </footer>
</template>
