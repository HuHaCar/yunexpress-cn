<script setup lang="ts">
const props = defineProps<{
  banners: any[]
  stats: any[]
  settings: Record<string, string>
}>()

const { show } = useToast()
const { comingSoon } = usePlaceholder()

const active = ref(0)
const videoRefs = ref<HTMLVideoElement[]>([])
const trackText = ref('')
const maxLen = 100
let timer: ReturnType<typeof setInterval> | null = null

const slides = computed<any[]>(() => props.banners || [])

function setSlide(i: number) {
  if (!slides.value.length) return
  active.value = (i + slides.value.length) % slides.value.length
  // 切换时重置视频播放进度
  nextTick(() => {
    const v = videoRefs.value[active.value]
    if (v) {
      try {
        v.currentTime = 0
        v.play()
      } catch {
        /* 自动播放被浏览器拦截时忽略 */
      }
    }
  })
}

function startAuto() {
  stopAuto()
  if (slides.value.length <= 1) return
  timer = setInterval(() => setSlide(active.value + 1), 4200)
}
function stopAuto() {
  if (timer) {
    clearInterval(timer)
    timer = null
  }
}

function onInput() {
  if (trackText.value.length > maxLen) trackText.value = trackText.value.slice(0, maxLen)
}

// 轨迹查询：携带单号跳转 yuntrack
function searchTrack() {
  const ids = trackText.value
    .split(/[\s,，;；\n\r]+/)
    .map((s) => s.trim())
    .filter(Boolean)
  if (!ids.length) {
    show('请先输入以 YT 开头的追踪号码，我们马上为您查询物流轨迹。')
    return
  }
  const base = props.settings.trackUrl || 'https://www.yuntrack.com/parcelTracking'
  window.open(`${base}?id=${encodeURIComponent(ids.join(','))}`, '_blank', 'noopener')
}

function openHs() {
  window.open(props.settings.hsUrl || 'https://hs-tariff.yunexpress.com/', '_blank', 'noopener')
}

onMounted(() => {
  active.value = 0
  const v = videoRefs.value[0]
  if (v && slides.value[0]?.mediaType === 'VIDEO') {
    v.play().catch(() => {})
  }
  startAuto()
})
onBeforeUnmount(stopAuto)
</script>

<template>
  <section class="relative bg-white">
    <!-- 全幅轮播：图片 / 视频，淡入淡出切换 -->
    <div
      class="relative h-[56vh] min-h-[320px] w-full overflow-hidden bg-neutral-900 md:h-[calc(100vh-147px)] md:max-h-[900px]"
      @mouseenter="stopAuto"
      @mouseleave="startAuto"
    >
      <div
        v-for="(b, i) in slides"
        :key="b.id ?? i"
        class="absolute inset-0 transition-opacity duration-700"
        :class="i === active ? 'z-10 opacity-100' : 'pointer-events-none z-0 opacity-0'"
      >
        <video
          v-if="b.mediaType === 'VIDEO'"
          :ref="(el: any) => (videoRefs[i] = el)"
          :src="b.mediaUrl"
          :poster="b.posterUrl || undefined"
          class="h-full w-full object-cover"
          muted
          loop
          playsinline
          preload="auto"
          x5-playsinline
          webkit-playsinline
          disablepictureinpicture
        />
        <a
          v-else
          :href="b.linkType === 'EXTERNAL' ? b.linkUrl : undefined"
          :target="b.linkType === 'EXTERNAL' ? '_blank' : undefined"
          rel="noopener"
          class="block h-full w-full"
        >
          <img :src="b.mediaUrl" :alt="b.title || '轮播图'" class="h-full w-full object-cover" />
        </a>
      </div>

      <!-- 轮播指示点 -->
      <div class="absolute inset-x-0 bottom-[190px] z-20 hidden justify-center gap-2 md:flex">
        <button
          v-for="(b, i) in slides"
          :key="'dot-' + i"
          type="button"
          class="h-2.5 cursor-pointer rounded-full transition-all duration-300"
          :class="i === active ? 'w-9 bg-[#f7b322]' : 'w-2.5 bg-white/70 hover:bg-white'"
          :aria-label="`切换到第 ${i + 1} 张`"
          @click="setSlide(i)"
        />
      </div>

      <!-- 底部渐变，保证浮动查询面板对比度 -->
      <div class="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-40 bg-gradient-to-t from-black/35 to-transparent" />
    </div>

    <!-- 浮动查询面板：轨迹查询 + 运费试算 + 海关编码查询 -->
    <div class="relative z-30 mx-auto -mt-14 w-[calc(100%-2rem)] max-w-[1120px] rounded-3xl bg-white/95 p-4 shadow-[0_18px_50px_-18px_rgba(0,0,0,0.35)] ring-1 ring-black/5 backdrop-blur md:absolute md:bottom-10 md:left-1/2 md:mx-0 md:mt-0 md:w-[calc(100%-4rem)] md:-translate-x-1/2 md:p-5">
      <div class="flex flex-col gap-3 lg:flex-row lg:items-center">
        <label class="relative flex-1">
          <span class="pointer-events-none absolute left-4 top-3.5 text-sm font-bold tracking-wider text-[#f6931e] md:left-5 md:top-4">查询</span>
          <textarea
            v-model="trackText"
            rows="2"
            :maxlength="maxLen"
            placeholder="输入您的追踪号码（以YT开头）&#10;多个数字应以逗号、空格或换行分隔。"
            class="w-full resize-none rounded-2xl border border-neutral-200 bg-neutral-50 py-3 pl-16 pr-16 text-sm leading-relaxed outline-none transition placeholder:text-neutral-400 focus:border-[#f7b322] focus:bg-white focus:ring-2 focus:ring-[#f7b322]/25 md:pl-20 md:text-[15px]"
            @input="onInput"
          />
          <span class="absolute bottom-2 right-4 text-xs text-neutral-400">{{ trackText.length }}/{{ maxLen }}</span>
        </label>
        <div class="flex shrink-0 flex-col gap-2 sm:flex-row lg:flex-col xl:flex-row">
          <button
            type="button"
            class="inline-flex h-12 cursor-pointer items-center justify-center rounded-full bg-[#f7b322] px-10 text-base font-medium text-neutral-900 transition hover:bg-[#f6931e] active:scale-[0.98]"
            @click="searchTrack"
          >查 询</button>
          <div class="grid w-full grid-cols-2 gap-2">
            <button
              type="button"
              class="inline-flex h-12 cursor-pointer items-center justify-center whitespace-nowrap rounded-full border border-[#f7b322] px-5 text-sm font-medium text-[#e8830f] transition hover:bg-[#fff8e6]"
              @click="comingSoon('运费试算工具正在进行最后的调试优化，很快就能为您提供精准报价，感谢您的耐心等候。')"
            >运费试算</button>
            <button
              type="button"
              class="inline-flex h-12 cursor-pointer items-center justify-center whitespace-nowrap rounded-full border border-[#f7b322] px-5 text-sm font-medium text-[#e8830f] transition hover:bg-[#fff8e6]"
              @click="openHs"
            >海关编码查询</button>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
