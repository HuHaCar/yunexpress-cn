<script setup lang="ts">
const { data: site } = await useSite()
const { show } = useToast()
const modalVisible = useState('contact-modal-visible', () => false)

const settings = computed<Record<string, string>>(() => site.value?.settings ?? {})
const showTop = ref(false)
const telOpen = ref(false)

function onScroll() {
  showTop.value = window.scrollY > 400
}

function backTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

function callHotline() {
  telOpen.value = !telOpen.value
}

function aiAssistant() {
  show('智能客服助手正在认真学习业务知识，很快就能为您提供 7×24 小时的智能咨询服务。现在您可以拨打服务热线或点击留言，我们会尽快回复您。')
}

onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true })
  onScroll()
})
onBeforeUnmount(() => window.removeEventListener('scroll', onScroll))
</script>

<template>
  <!-- 右侧悬浮工具条：与原站一致的黄色方块按钮 + 智能客服 -->
  <div class="fixed right-5 top-[42%] z-40 hidden -translate-y-1/2 flex-col items-center gap-3 md:flex">
    <!-- 服务热线 -->
    <div class="relative">
      <button
        type="button"
        class="flex size-[56px] cursor-pointer items-center justify-center rounded-2xl bg-[#f7b322] text-white shadow-[0_10px_24px_-8px_rgba(247,179,34,0.8)] transition hover:-translate-y-0.5 hover:bg-[#f6931e]"
        title="服务热线"
        aria-label="服务热线"
        @click="callHotline"
      >
        <svg viewBox="0 0 24 24" class="size-7" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
          <path d="M6.6 3.8c.5-.5 1.3-.4 1.7.2l1.8 2.6c.4.5.3 1.2-.1 1.7l-1 1.1a12.5 12.5 0 0 0 4.6 4.6l1.1-1c.5-.4 1.2-.5 1.7-.1l2.6 1.8c.6.4.7 1.2.2 1.7l-1 1.1c-.6.6-1.4.9-2.2.7C11.5 17.2 6.8 12.5 5.8 8c-.2-.8.1-1.6.7-2.2l.1-2Z" />
        </svg>
      </button>
      <div
        v-if="telOpen"
        class="absolute right-full top-1/2 mr-3 w-max -translate-y-1/2 rounded-xl bg-neutral-900 px-4 py-2.5 text-sm text-white shadow-xl"
      >
        <p class="font-medium">服务热线 {{ settings.hotline }}</p>
        <p class="mt-0.5 text-xs text-neutral-300">服务时间 {{ settings.hotlineHours }}</p>
      </div>
    </div>

    <!-- 在线留言 / 反馈 -->
    <button
      type="button"
      class="flex size-[56px] cursor-pointer items-center justify-center rounded-2xl bg-[#f7b322] text-white shadow-[0_10px_24px_-8px_rgba(247,179,34,0.8)] transition hover:-translate-y-0.5 hover:bg-[#f6931e]"
      title="留言反馈"
      aria-label="留言反馈"
      @click="modalVisible = true"
    >
      <svg viewBox="0 0 24 24" class="size-7" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
        <rect x="5" y="3.5" width="14" height="17" rx="2.5" />
        <path d="M9 8.5h6M9 12h6M9 15.5h3.5" />
        <path d="m15.5 16 2.5 2.5" />
      </svg>
    </button>

    <!-- 获取报价 -->
    <button
      type="button"
      class="flex size-[56px] cursor-pointer items-center justify-center rounded-2xl bg-[#f7b322] text-white shadow-[0_10px_24px_-8px_rgba(247,179,34,0.8)] transition hover:-translate-y-0.5 hover:bg-[#f6931e]"
      title="获取报价"
      aria-label="获取报价"
      @click="modalVisible = true"
    >
      <svg viewBox="0 0 24 24" class="size-7" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
        <rect x="3.5" y="8" width="17" height="4" rx="1" />
        <path d="M5 12v7.5a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V12M12 8v12.5" />
        <path d="M12 8c-1.5-3-5.5-3.5-5.5-1S9 8 12 8Zm0 0c1.5-3 5.5-3.5 5.5-1S15 8 12 8Z" />
      </svg>
    </button>

    <!-- 智能客服（占位） -->
    <button
      type="button"
      class="flex size-[56px] cursor-pointer items-center justify-center rounded-2xl bg-gradient-to-br from-[#39c2cf] to-[#008284] text-white shadow-[0_10px_24px_-8px_rgba(0,130,132,0.7)] transition hover:-translate-y-0.5"
      title="智能客服"
      aria-label="智能客服"
      @click="aiAssistant"
    >
      <svg viewBox="0 0 24 24" class="size-7" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
        <rect x="4.5" y="7.5" width="15" height="11" rx="4" />
        <path d="M12 4v3.5M9.5 12.5h.01M14.5 12.5h.01M9.5 15.5c1.6 1 3.4 1 5 0M2.5 12v3M21.5 12v3" />
      </svg>
    </button>

    <!-- 回到顶部 -->
    <button
      type="button"
      class="flex size-[44px] cursor-pointer items-center justify-center rounded-full bg-white text-neutral-500 shadow-md ring-1 ring-black/5 transition hover:text-[#f6931e]"
      title="回到顶部"
      aria-label="回到顶部"
      :class="showTop ? 'opacity-100' : 'pointer-events-none opacity-0'"
      @click="backTop"
    >
      <svg viewBox="0 0 24 24" class="size-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M12 19V6M6 12l6-6 6 6" />
      </svg>
    </button>
  </div>
</template>
