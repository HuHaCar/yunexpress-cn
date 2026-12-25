<script setup lang="ts">
const route = useRoute()
const { show } = useToast()
const contactVisible = useState('contact-modal-visible', () => false)

useSeoMeta({ title: '页面建设中 - 云途物流YunExpress' })

onMounted(() => {
  show('该页面正在精心打磨中，很快就能与您见面，感谢您的耐心与关注。')
})
</script>

<template>
  <div class="bg-neutral-50 py-20 md:py-28">
    <div class="page-container max-w-[720px] text-center">
      <div class="mx-auto flex size-20 items-center justify-center rounded-3xl bg-brand-50 text-brand-600">
        <svg viewBox="0 0 24 24" class="size-10" fill="none" stroke="currentColor" stroke-width="1.6">
          <path d="M12 8v5m0 3.5h.01" stroke-linecap="round" />
          <circle cx="12" cy="12" r="9" />
        </svg>
      </div>
      <h1 class="mt-6 text-3xl font-bold text-neutral-900">页面正在精心筹备中</h1>
      <p class="mt-4 text-[15px] leading-relaxed text-neutral-500">
        我们正在为「{{ route.path }}」准备更完善的内容与服务，上线后将第一时间为您呈现。在此期间，您可以先浏览官网其他栏目，或直接联系我们获取帮助。
      </p>
      <div class="mt-8 flex flex-wrap justify-center gap-3">
        <NuxtLink to="/" class="btn-brand">返回首页</NuxtLink>
        <button type="button" class="btn-outline" @click="contactVisible = true">联系我们</button>
      </div>
    </div>
  </div>
</template>
