<script setup lang="ts">
const route = useRoute()
const { data: site } = await useSite()
const { show } = useToast()
const { comingSoon } = usePlaceholder()

const nav = computed<any[]>(() => site.value?.nav ?? [])
const settings = computed<Record<string, string>>(() => site.value?.settings ?? {})
const topNews = computed<any[]>(() => site.value?.topNews ?? [])

const mobileOpen = ref(false)
const mobileExpanded = ref<string | null>(null)
const regionOpen = ref(false)
// 桌面端下拉：所有栏目共用同一块展开面板
const menuOpen = ref(false)

function isActive(item: any): boolean {
  if (item.linkUrl === '/') return route.path === '/'
  if (item.linkUrl && route.path.startsWith(item.linkUrl)) return true
  return (item.children || []).some((c: any) => c.linkUrl && c.linkUrl !== '/' && route.path.startsWith(c.linkUrl))
}

function go(item: any) {
  menuOpen.value = false
  if (item.linkType === 'ROUTE' && item.linkUrl) {
    mobileOpen.value = false
    navigateTo(item.linkUrl)
  } else if (item.linkType === 'EXTERNAL' && item.linkUrl) {
    window.open(item.linkUrl, '_blank', 'noopener')
  } else if (item.linkType === 'PLACEHOLDER') {
    comingSoon()
  }
}

function toggleMobile(item: any) {
  if (item.children?.length) {
    mobileExpanded.value = mobileExpanded.value === item.title ? null : item.title
  } else {
    go(item)
  }
}

function switchLanguage() {
  regionOpen.value = false
  mobileOpen.value = false
  show('多语言服务正在加紧准备中，目前为您提供简体中文浏览体验，感谢您的理解与支持。')
}

function closeMenus() {
  regionOpen.value = false
}

watch(() => route.fullPath, () => {
  menuOpen.value = false
  mobileOpen.value = false
})

onMounted(() => document.addEventListener('click', closeMenus))
onBeforeUnmount(() => document.removeEventListener('click', closeMenus))
</script>

<template>
  <header class="sticky top-0 z-50 w-full">
    <!-- 顶部公告条：品牌口号 + 置顶新闻滚动 -->
    <div class="h-[60px] bg-[#008284] px-2 md:h-[74px]">
      <div class="page-container flex h-full items-center justify-center">
        <div class="flex max-lg:flex-col max-lg:items-center lg:items-center">
          <img src="/assets/psyt-image/imagesnew/images/box.webp" alt="Box Icon" class="mr-4 h-full w-auto max-lg:h-10" />
          <div class="flex items-center max-lg:flex-col">
            <span class="text-lg leading-tight text-white max-lg:text-xs">专业的跨境电商物流服务商</span>
            <span class="mx-4 text-white max-lg:hidden">|</span>
            <div class="relative max-w-[230px] overflow-hidden whitespace-nowrap font-bold text-[#f7b322] md:max-w-[350px]">
              <div class="news-scroll inline-flex">
                <template v-for="round in 2" :key="round">
                  <template v-for="n in topNews" :key="round + '-' + n.id">
                    <NuxtLink
                      :to="`/newsroom/detail/${n.id}`"
                      target="_blank"
                      rel="nofollow"
                      class="inline-block px-5 text-base text-[#f7b322] hover:text-[#ffd166] md:text-lg"
                    >{{ n.title }}</NuxtLink>
                  </template>
                </template>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 主导航 + 共用下拉面板（鼠标在导航或面板内保持展开） -->
    <div class="relative z-50" @mouseleave="menuOpen = false">
      <div class="relative z-50 bg-white shadow-md">
        <div class="page-container relative flex h-[73px] items-center justify-between">
          <NuxtLink to="/" class="shrink-0" aria-label="云途物流首页">
            <img src="/assets/psyt-image/imagesnew/images/logo.webp" alt="YunExpress Logo" class="h-9 w-auto md:h-11" />
          </NuxtLink>

          <!-- 桌面端导航 -->
          <nav class="hidden h-full lg:flex" @mouseenter="menuOpen = true">
            <ul class="flex h-full items-center gap-8 max-xl:gap-2">
              <li v-for="item in nav" :key="item.id" class="relative h-full">
                <button
                  type="button"
                  class="flex h-full cursor-pointer items-center gap-0.5 py-6 text-base transition-colors"
                  :class="isActive(item) ? 'text-[#f6931e]' : 'text-neutral-700 hover:text-[#008284]'"
                  @mouseenter="menuOpen = true"
                  @click="go(item)"
                >
                  {{ item.title }}
                  <svg viewBox="0 0 24 24" class="size-5 transition-transform duration-300" :class="menuOpen ? 'rotate-180' : ''" fill="currentColor" aria-hidden="true">
                    <path d="M7 10l5 5 5-5z" />
                  </svg>
                </button>
                <!-- 当前栏目底部指示条 -->
                <span
                  class="absolute inset-x-1 bottom-0 h-[3px] rounded-full bg-[#f7b322] transition-opacity"
                  :class="isActive(item) ? 'opacity-100' : 'opacity-0'"
                />
              </li>
            </ul>
          </nav>

          <!-- 右侧：地区 + 注册登录 + 移动端按钮 -->
          <div class="flex items-center gap-2 md:gap-3">
            <div class="relative" @click.stop>
              <button
                type="button"
                class="flex cursor-pointer items-center gap-1.5 rounded-lg px-2 py-1.5 text-base text-neutral-700 transition hover:text-[#008284]"
                @click="regionOpen = !regionOpen"
              >
                <img src="/assets/psyt-image/imagesnew/images/china.png" alt="China" class="h-4 w-6 rounded-[2px] object-cover" />
                <span class="hidden sm:inline">中国</span>
                <svg viewBox="0 0 24 24" class="size-5" fill="currentColor" aria-hidden="true"><path d="M7 10l5 5 5-5z" /></svg>
              </button>
              <div
                v-if="regionOpen"
                class="absolute right-0 top-full z-50 mt-2 w-52 overflow-hidden rounded-2xl bg-white py-2 shadow-[0_16px_40px_-12px_rgba(0,0,0,0.25)] ring-1 ring-black/5"
              >
                <div class="flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-[#008284]">
                  <img src="/assets/psyt-image/imagesnew/images/china.png" alt="" class="h-4 w-6 rounded-[2px] object-cover" />
                  中国大陆（简体中文）
                </div>
                <button type="button" class="flex w-full cursor-pointer items-center gap-2 px-4 py-2.5 text-left text-sm text-neutral-700 hover:bg-[#e6f3f3]" @click="switchLanguage">
                  <span class="flex size-5 items-center justify-center rounded-full bg-neutral-100 text-[11px] text-neutral-500">EN</span>
                  语言 / 地区切换
                </button>
              </div>
            </div>

            <a
              :href="settings.registerUrl || '#'"
              target="_blank"
              rel="noopener"
              class="hidden h-10 items-center rounded-lg bg-[#f7b322] px-6 text-base font-medium text-white transition hover:bg-[#f6931e] sm:inline-flex"
            >注 册</a>
            <a
              :href="settings.loginUrl || '#'"
              target="_blank"
              rel="noopener"
              class="hidden h-10 items-center rounded-lg bg-[#008284] px-6 text-base font-medium text-white transition hover:bg-[#00696b] sm:inline-flex"
            >登 录</a>

            <button
              type="button"
              class="flex size-10 cursor-pointer items-center justify-center rounded-lg text-neutral-800 hover:bg-neutral-100 lg:hidden"
              aria-label="打开菜单"
              @click="mobileOpen = !mobileOpen"
            >
              <svg v-if="!mobileOpen" viewBox="0 0 24 24" class="size-6" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M4 7h16M4 12h16M4 17h16" stroke-linecap="round" />
              </svg>
              <svg v-else viewBox="0 0 24 24" class="size-6" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M6 6l12 12M18 6 6 18" stroke-linecap="round" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      <!-- 共用下拉面板：顶部横幅 + 五列完整菜单 -->
      <Transition name="mega">
        <div
          v-show="menuOpen"
          class="absolute inset-x-0 top-full z-40 hidden max-h-[calc(100vh-147px)] overflow-y-auto bg-white pb-10 shadow-[0_30px_44px_-24px_rgba(0,0,0,0.35)] lg:block"
          @mouseenter="menuOpen = true"
        >
          <div class="page-container pt-5">
            <!-- 下拉顶部横幅 -->
            <div class="relative h-[96px] overflow-hidden rounded-2xl md:h-[110px]">
              <img src="/assets/psyt-image/imagesnew/images/sub-nav-bg.webp" alt="Sub Nav Bg" class="absolute inset-0 h-full w-full object-cover" />
              <div class="absolute inset-0 bg-[#008284]/25" />
              <p class="relative flex h-full items-center justify-center text-xl font-medium tracking-[0.3em] text-white md:text-[26px]">专业的跨境电商物流服务商</p>
            </div>

            <!-- 五列完整菜单 -->
            <div class="mt-8 grid grid-cols-5 gap-8">
              <div v-for="item in nav" :key="item.id">
                <button
                  type="button"
                  class="flex w-full cursor-pointer items-center justify-between border-b-[1.5px] pb-3 text-left text-[20px] font-semibold transition-colors"
                  :class="isActive(item) ? 'border-[#008284] text-[#008284]' : 'border-neutral-800 text-neutral-900 hover:text-[#008284]'"
                  @click="go(item)"
                >
                  <span>{{ item.title }}</span>
                  <svg viewBox="0 0 16 16" class="size-4 text-neutral-400" fill="none" stroke="currentColor" stroke-width="1.8">
                    <path d="m6 3 5 5-5 5" stroke-linecap="round" stroke-linejoin="round" />
                  </svg>
                </button>
                <ul class="mt-3 space-y-0.5">
                  <li v-for="child in item.children || []" :key="child.id">
                    <button
                      type="button"
                      class="flex w-full cursor-pointer items-center justify-between rounded-lg px-1 py-2.5 text-left text-[15px] transition-colors hover:bg-[#f3faf9] hover:text-[#008284]"
                      :class="route.path === child.linkUrl ? 'font-medium text-[#008284]' : 'text-neutral-700'"
                      @click="go(child)"
                    >
                      <span>{{ child.title }}</span>
                      <svg viewBox="0 0 16 16" class="size-4 shrink-0 text-neutral-400" fill="none" stroke="currentColor" stroke-width="1.8">
                        <path d="m6 3 5 5-5 5" stroke-linecap="round" stroke-linejoin="round" />
                      </svg>
                    </button>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </Transition>
    </div>

    <!-- 移动端菜单 -->
    <div v-if="mobileOpen" class="max-h-[calc(100vh-133px)] overflow-y-auto border-t border-neutral-100 bg-white px-4 pb-6 pt-2 lg:hidden">
      <div v-for="item in nav" :key="item.id" class="border-b border-neutral-100 last:border-0">
        <button
          type="button"
          class="flex w-full cursor-pointer items-center justify-between py-3.5 text-left text-[16px] font-medium"
          :class="isActive(item) ? 'text-[#f6931e]' : 'text-neutral-900'"
          @click="toggleMobile(item)"
        >
          {{ item.title }}
          <svg
            v-if="item.children?.length"
            viewBox="0 0 24 24"
            class="size-5 transition-transform"
            :class="mobileExpanded === item.title ? 'rotate-180' : ''"
            fill="currentColor"
          ><path d="M7 10l5 5 5-5z" /></svg>
        </button>
        <div v-if="item.children?.length && mobileExpanded === item.title" class="pb-2 pl-4">
          <button
            v-for="child in item.children"
            :key="child.id"
            type="button"
            class="block w-full cursor-pointer py-2.5 text-left text-[15px] text-neutral-600 hover:text-[#008284]"
            @click="go(child)"
          >{{ child.title }}</button>
        </div>
      </div>
      <div class="mt-4 flex gap-3">
        <a :href="settings.registerUrl || '#'" target="_blank" rel="noopener" class="flex h-10 flex-1 items-center justify-center rounded-lg bg-[#f7b322] text-white">注 册</a>
        <a :href="settings.loginUrl || '#'" target="_blank" rel="noopener" class="flex h-10 flex-1 items-center justify-center rounded-lg bg-[#008284] text-white">登 录</a>
      </div>
    </div>
  </header>
</template>

<style scoped>
.mega-enter-active,
.mega-leave-active {
  transition: opacity 0.2s ease, transform 0.22s ease;
}
.mega-enter-from,
.mega-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}
</style>
