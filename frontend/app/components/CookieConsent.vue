<script setup lang="ts">
// 底部 Cookie 同意条：与原站一致的深色通栏样式，选择结果记入 localStorage
const visible = ref(false)
const { comingSoon } = usePlaceholder()

const STORAGE_KEY = 'yunexpress-cookie-consent'

function decide(value: 'accepted' | 'rejected') {
  try {
    window.localStorage.setItem(STORAGE_KEY, value)
  } catch {
    /* 隐私模式等场景忽略存储失败 */
  }
  visible.value = false
}

onMounted(() => {
  try {
    if (!window.localStorage.getItem(STORAGE_KEY)) visible.value = true
  } catch {
    visible.value = true
  }
})
</script>

<template>
  <Teleport to="body">
    <Transition name="cookie">
      <div v-if="visible" class="fixed inset-x-0 bottom-0 z-[70] bg-[#0d1330] py-5 text-white shadow-[0_-10px_30px_-12px_rgba(0,0,0,0.45)]">
        <div class="page-container flex flex-col gap-5 lg:flex-row lg:items-center">
          <p class="flex-1 text-[13px] leading-relaxed text-white/95 md:text-sm">
            我们放置Cookie是为了确保我们的网站正常运行为了改善您的浏览体验，简化和个性化我们的营销内容，并向您展示个性化广告（包括在第三方网站上）。我们有时会共享cookie数据为了这些目的，我们与合作伙伴合作。我们的Cookie会记住您的设置和您在我们网站上的表格上填写的数据并进行分析我们网站的流量。我们的Cookie还记录了您是如何找到我们的，以及收集有关您浏览习惯的信息。您可以阅读更多关于我们在我们的
            <button type="button" class="cursor-pointer underline underline-offset-4 hover:text-[#f7b322]" @click="comingSoon('Cookie 政策的详细内容正在整理完善中，我们会尽快为您呈现完整说明，感谢理解。')">Cookie政策</button>
            .
          </p>
          <div class="flex shrink-0 items-center justify-center gap-4 md:gap-6">
            <button type="button" class="cursor-pointer text-sm text-white/90 underline-offset-4 hover:underline" @click="comingSoon('更多关于 Cookie 与数据使用的说明正在准备中，稍后即可查看，感谢关注。')">更多信息</button>
            <button type="button" class="inline-flex h-10 cursor-pointer items-center justify-center rounded-full bg-[#f7b322] px-9 text-sm font-medium text-neutral-900 transition hover:bg-[#f6931e]" @click="decide('accepted')">接受</button>
            <button type="button" class="inline-flex h-10 cursor-pointer items-center justify-center rounded-full bg-[#f7b322] px-9 text-sm font-medium text-neutral-900 transition hover:bg-[#f6931e]" @click="decide('rejected')">拒绝</button>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.cookie-enter-active,
.cookie-leave-active {
  transition: transform 0.3s ease, opacity 0.3s ease;
}
.cookie-enter-from,
.cookie-leave-to {
  transform: translateY(100%);
  opacity: 0;
}
</style>
