<script setup lang="ts">
const { data: page } = await useFetch('/api/public/page/about', {
  key: 'page-about',
  transform: (res: any) => res?.data ?? {}
})
const hero = computed<any>(() => page.value.hero ?? {})
const timeline = computed<any>(() => page.value.timeline ?? {})
const video = computed<any>(() => page.value.video ?? {})
const network = computed<any>(() => page.value.network ?? {})
const matrix = computed<any>(() => page.value.matrix ?? {})
const jobs = computed<any>(() => page.value.jobs ?? {})
const { show } = useToast()
const { comingSoon } = usePlaceholder()

const activeYear = ref(timeline.value.milestones?.[0]?.year ?? '2014')
const activeMilestone = computed(() => {
  const list = timeline.value.milestones || []
  return list.find((m: any) => m.year === activeYear.value) ?? list[0]
})

function playVideo() {
  if (video.value.videoUrl) {
    window.open(video.value.videoUrl, '_blank', 'noopener')
  } else {
    show('品牌宣传片正在高清转码中，很快就能为您呈现，感谢您的关注与耐心。')
  }
}

function applyJob(job: any) {
  comingSoon(`「${job.name}」岗位的在线投递通道正在开通中，欢迎先将简历发送至招聘邮箱，我们会尽快与您联系。`)
}

useSeoMeta({
  title: '云途简介 - 云途物流YunExpress',
  description: '云途物流（YunExpress）发展历程、全球布局与集团服务矩阵介绍。'
})
</script>

<template>
  <div>
    <!-- 头部横幅 + 数据 -->
    <section class="relative overflow-hidden bg-neutral-900 text-white">
      <img :src="hero.background" alt="" class="absolute inset-0 h-full w-full object-cover opacity-55" />
      <div class="absolute inset-0 bg-gradient-to-r from-neutral-900/85 via-neutral-900/55 to-neutral-900/25" />
      <div class="page-container relative z-10 py-16 md:py-24">
        <p class="inline-flex rounded-full bg-brand-500/90 px-4 py-1 text-sm font-medium text-neutral-900">{{ hero.eyebrow || '关于云途' }}</p>
        <h1 class="mt-5 text-3xl font-bold md:text-5xl">{{ hero.title }}</h1>
        <p class="mt-4 max-w-[680px] text-base text-white/85 md:text-lg">{{ hero.subtitle }}</p>
      </div>
    </section>

    <section class="relative z-10 -mt-10 md:-mt-12">
      <div class="page-container">
        <div class="grid grid-cols-2 gap-x-4 gap-y-6 rounded-[28px] bg-white px-4 py-7 shadow-card ring-1 ring-black/5 sm:grid-cols-3 lg:grid-cols-6 md:px-8">
          <div v-for="(s, i) in hero.stats || []" :key="i" class="text-center">
            <p class="font-display text-3xl font-bold text-brand-600 md:text-4xl">{{ s.value }}</p>
            <p class="mt-1.5 text-sm text-neutral-500">{{ s.label }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- 发展历程 -->
    <section class="py-14 md:py-20">
      <div class="page-container">
        <h2 class="section-title">发展历程</h2>
        <p class="section-subtitle">一步一个脚印，见证云途物流的成长</p>

        <div class="mt-10 grid gap-8 lg:grid-cols-[1fr_1.1fr]">
          <!-- 年份轴 -->
          <div class="no-scrollbar flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:gap-2 lg:overflow-visible lg:pb-0">
            <button
              v-for="m in timeline.milestones || []"
              :key="m.year"
              type="button"
              class="flex shrink-0 cursor-pointer items-center gap-4 rounded-2xl px-5 py-3.5 text-left transition lg:w-full"
              :class="activeYear === m.year ? 'bg-brand-500 text-neutral-900 shadow-sm' : 'bg-neutral-50 text-neutral-600 hover:bg-brand-50'"
              @click="activeYear = m.year"
            >
              <span class="font-display text-xl font-bold md:text-2xl">{{ m.year }}</span>
              <span class="hidden text-sm opacity-80 lg:line-clamp-1">{{ m.events?.[0] }}</span>
            </button>
          </div>

          <!-- 当前年份内容 -->
          <div v-if="activeMilestone" class="overflow-hidden rounded-[28px] bg-neutral-50 ring-1 ring-black/5">
            <div class="flex h-[240px] items-center justify-center bg-white p-4 md:h-[320px]">
              <img
                :src="timeline.images?.[(timeline.milestones || []).findIndex((m: any) => m.year === activeMilestone.year)]"
                :alt="activeMilestone.year"
                class="max-h-full w-full object-contain"
              />
            </div>
            <div class="p-6 md:p-8">
              <h3 class="font-display text-3xl font-bold text-brand-600">{{ activeMilestone.year }}</h3>
              <ul class="mt-4 space-y-2.5">
                <li v-for="(e, i) in activeMilestone.events" :key="i" class="flex items-start gap-2.5 text-[15px] leading-relaxed text-neutral-700">
                  <span class="mt-2 size-1.5 shrink-0 rounded-full bg-brand-500" />
                  <span>{{ e }}</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 品牌宣传片 -->
    <section class="bg-neutral-50 py-14 md:py-16">
      <div class="page-container">
        <button type="button" class="group relative block w-full cursor-pointer overflow-hidden rounded-[28px]" @click="playVideo">
          <img :src="video.poster" :alt="video.note || '品牌宣传片'" class="h-[240px] w-full object-cover transition-transform duration-700 group-hover:scale-105 md:h-[460px]" />
          <div class="absolute inset-0 bg-black/25 transition group-hover:bg-black/35" />
          <div class="absolute inset-0 flex flex-col items-center justify-center text-white">
            <img :src="video.playIcon" alt="播放" class="size-16 transition-transform duration-300 group-hover:scale-110 md:size-20" />
            <p class="mt-4 text-lg font-medium md:text-xl">{{ video.note || '品牌宣传片' }}</p>
            <p class="mt-1 text-sm text-white/75">点击播放，了解云途物流的全球服务能力</p>
          </div>
        </button>
      </div>
    </section>

    <!-- 全球分布 -->
    <section class="py-14 md:py-20">
      <div class="page-container">
        <h2 class="section-title">我们全球分布</h2>
        <p class="section-subtitle">{{ network.description }}</p>

        <div class="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div v-for="(img, i) in (network.images || []).slice(0, 4)" :key="i" class="overflow-hidden rounded-3xl">
            <img :src="img" :alt="'全球分布 ' + (i + 1)" loading="lazy" class="h-[200px] w-full object-cover transition-transform duration-700 hover:scale-105 md:h-[240px]" />
          </div>
        </div>

        <div class="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <div v-for="(r, i) in network.regions || []" :key="i" class="rounded-2xl bg-neutral-50 p-5 ring-1 ring-black/5">
            <div class="flex items-center gap-2">
              <span class="flex size-8 items-center justify-center rounded-full bg-brand-500 text-sm font-bold text-neutral-900">
                <svg viewBox="0 0 24 24" class="size-4" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M12 21s7-5.5 7-11a7 7 0 1 0-14 0c0 5.5 7 11 7 11Z" />
                  <circle cx="12" cy="10" r="2.5" />
                </svg>
              </span>
              <h4 class="font-bold text-neutral-900">{{ r.name }} · {{ r.city }}</h4>
            </div>
            <p class="mt-3 text-sm leading-relaxed text-neutral-500">{{ r.address }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- 集团服务矩阵 -->
    <section class="bg-neutral-50 py-14 md:py-20">
      <div class="page-container">
        <h2 class="section-title">集团服务矩阵</h2>
        <p class="section-subtitle">{{ matrix.description }}</p>
        <div class="mt-10 grid items-center gap-8 lg:grid-cols-2">
          <div class="overflow-hidden rounded-[28px] bg-white p-3 shadow-card">
            <img :src="matrix.image" alt="集团服务矩阵" loading="lazy" class="w-full rounded-[20px]" />
          </div>
          <div class="grid gap-3 sm:grid-cols-2">
            <div v-for="(item, i) in matrix.items || []" :key="i" class="rounded-2xl bg-white p-5 ring-1 ring-black/5">
              <span class="font-display text-2xl font-bold text-brand-500">0{{ i + 1 }}</span>
              <h4 class="mt-2 font-bold text-neutral-900">{{ item.name }}</h4>
              <p class="mt-1.5 text-sm leading-relaxed text-neutral-500">{{ item.desc }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 人才招聘 -->
    <section class="py-14 md:py-20">
      <div class="page-container">
        <div class="relative overflow-hidden rounded-[28px] bg-neutral-900 text-white">
          <img :src="jobs.background" alt="" class="absolute inset-0 h-full w-full object-cover opacity-25" />
          <div class="relative z-10 p-7 md:p-10">
            <h2 class="text-2xl font-bold md:text-4xl">{{ jobs.title || '与云途物流一同携手共进' }}</h2>
            <p class="mt-3 max-w-[720px] text-[15px] leading-relaxed text-white/80">{{ jobs.description }}</p>

            <div class="mt-8 overflow-hidden rounded-2xl bg-white/10 ring-1 ring-white/15 backdrop-blur">
              <div class="hidden grid-cols-[1.6fr_1fr_1fr_auto] gap-4 px-6 py-3 text-sm text-white/60 md:grid">
                <span>招聘职位</span><span>部门名称</span><span>发布日期</span><span />
              </div>
              <div
                v-for="(job, i) in jobs.positions || []"
                :key="i"
                class="grid grid-cols-1 items-center gap-2 border-t border-white/10 px-6 py-4 md:grid-cols-[1.6fr_1fr_1fr_auto] md:gap-4"
              >
                <span class="font-medium">{{ job.name }}</span>
                <span class="text-sm text-white/75">{{ job.dept }}</span>
                <span class="text-sm text-white/60">{{ job.date }}</span>
                <button type="button" class="w-fit cursor-pointer rounded-full bg-brand-500 px-4 py-1.5 text-sm font-medium text-neutral-900 transition hover:bg-brand-400" @click="applyJob(job)">投递简历</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
