<script setup lang="ts">
const visible = useState('contact-modal-visible', () => false)
const { show } = useToast()

const form = reactive({ name: '', contact: '', company: '', content: '' })
const loading = ref(false)
const submitted = ref(false)
const errorText = ref('')

function reset() {
  form.name = ''
  form.contact = ''
  form.company = ''
  form.content = ''
  errorText.value = ''
  submitted.value = false
  loading.value = false
}

function close() {
  visible.value = false
  window.setTimeout(reset, 200)
}

function validate(): string {
  if (!form.name.trim()) return '请填写您的称呼，方便我们与您沟通'
  if (!form.contact.trim()) return '请留下您的联系方式（手机或邮箱）'
  if (!form.content.trim()) return '请简单描述您的需求或建议'
  return ''
}

async function submit() {
  const msg = validate()
  if (msg) {
    errorText.value = msg
    return
  }
  errorText.value = ''
  loading.value = true
  try {
    const res: any = await $fetch('/api/public/contact', {
      method: 'POST',
      body: {
        name: form.name.trim(),
        contact: form.contact.trim(),
        company: form.company.trim(),
        content: form.content.trim()
      }
    })
    if (res?.code === 0) {
      submitted.value = true
      show('留言已提交，感谢您的信任与支持！', 'success')
    } else {
      errorText.value = res?.message || '提交未成功，请稍后再试'
    }
  } catch (e: any) {
    errorText.value = e?.data?.message || '提交未成功，请检查网络后再试'
  } finally {
    loading.value = false
  }
}

function onKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape' && visible.value) close()
}

onMounted(() => window.addEventListener('keydown', onKeydown))
onBeforeUnmount(() => window.removeEventListener('keydown', onKeydown))
</script>

<template>
  <Teleport to="body">
    <Transition name="modal">
      <div v-if="visible" class="fixed inset-0 z-[80] flex items-center justify-center p-4">
        <div class="absolute inset-0 bg-black/50 backdrop-blur-[2px]" @click="close" />
        <div class="relative w-full max-w-[520px] overflow-hidden rounded-3xl bg-white shadow-2xl">
          <!-- 标题栏 -->
          <div class="flex items-start justify-between bg-gradient-to-r from-brand-500 to-brand-400 px-7 py-5">
            <div>
              <h3 class="text-xl font-bold text-neutral-900">{{ submitted ? '感谢您的留言' : '联系我们' }}</h3>
              <p class="mt-1 text-sm text-neutral-800/80">{{ submitted ? '您的每一份意见对我们都至关重要' : '留下您的需求，专业顾问将尽快与您联系' }}</p>
            </div>
            <button type="button" class="cursor-pointer rounded-full p-1.5 text-neutral-900/70 transition hover:bg-white/30 hover:text-neutral-900" aria-label="关闭" @click="close">
              <svg viewBox="0 0 24 24" class="size-5" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M6 6l12 12M18 6 6 18" stroke-linecap="round" />
              </svg>
            </button>
          </div>

          <!-- 成功态 -->
          <div v-if="submitted" class="px-7 py-10 text-center">
            <div class="mx-auto flex size-16 items-center justify-center rounded-full bg-green-500/10 text-green-500">
              <svg viewBox="0 0 24 24" class="size-8" fill="none" stroke="currentColor" stroke-width="2.5">
                <path d="M5 13l4 4L19 7" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
            </div>
            <p class="mt-5 text-lg font-bold text-neutral-900">非常感谢您的宝贵意见！</p>
            <p class="mx-auto mt-3 max-w-[380px] text-sm leading-relaxed text-neutral-600">
              我们已认真收到您的留言，并会高度重视您的每一条建议与需求。云途物流的专业服务团队将在 1 个工作日内与您取得联系，再次感谢您的信任与支持。
            </p>
            <button type="button" class="btn-brand mt-8" @click="close">好的，谢谢</button>
          </div>

          <!-- 表单 -->
          <form v-else class="space-y-4 px-7 py-6" @submit.prevent="submit">
            <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <label class="block">
                <span class="mb-1.5 block text-sm font-medium text-neutral-700">您的称呼 <em class="text-brand-600">*</em></span>
                <input v-model="form.name" type="text" maxlength="64" placeholder="如：张先生 / 李女士" class="w-full rounded-xl border border-neutral-200 bg-neutral-50 px-4 py-2.5 text-sm outline-none transition focus:border-brand-500 focus:bg-white focus:ring-2 focus:ring-brand-500/20" />
              </label>
              <label class="block">
                <span class="mb-1.5 block text-sm font-medium text-neutral-700">联系方式 <em class="text-brand-600">*</em></span>
                <input v-model="form.contact" type="text" maxlength="128" placeholder="手机号或邮箱" class="w-full rounded-xl border border-neutral-200 bg-neutral-50 px-4 py-2.5 text-sm outline-none transition focus:border-brand-500 focus:bg-white focus:ring-2 focus:ring-brand-500/20" />
              </label>
            </div>
            <label class="block">
              <span class="mb-1.5 block text-sm font-medium text-neutral-700">公司名称</span>
              <input v-model="form.company" type="text" maxlength="128" placeholder="选填" class="w-full rounded-xl border border-neutral-200 bg-neutral-50 px-4 py-2.5 text-sm outline-none transition focus:border-brand-500 focus:bg-white focus:ring-2 focus:ring-brand-500/20" />
            </label>
            <label class="block">
              <span class="mb-1.5 block text-sm font-medium text-neutral-700">需求或建议 <em class="text-brand-600">*</em></span>
              <textarea v-model="form.content" rows="4" maxlength="1024" placeholder="请告诉我们您想了解的产品、线路或任何宝贵建议…" class="w-full resize-none rounded-xl border border-neutral-200 bg-neutral-50 px-4 py-2.5 text-sm outline-none transition focus:border-brand-500 focus:bg-white focus:ring-2 focus:ring-brand-500/20" />
            </label>
            <p v-if="errorText" class="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">{{ errorText }}</p>
            <button type="submit" class="btn-brand w-full" :disabled="loading">
              <svg v-if="loading" class="size-4 animate-spin" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="3" class="opacity-25" />
                <path d="M22 12a10 10 0 0 0-10-10" stroke="currentColor" stroke-width="3" stroke-linecap="round" />
              </svg>
              {{ loading ? '提交中…' : '提交留言' }}
            </button>
            <p class="text-center text-xs text-neutral-400">我们尊重并保护您的个人信息，仅用于本次咨询回复</p>
          </form>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.modal-enter-active,
.modal-leave-active {
  transition: opacity 0.2s ease;
}
.modal-enter-active .relative,
.modal-leave-active .relative {
  transition: transform 0.22s ease;
}
.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}
.modal-enter-from .relative,
.modal-leave-to .relative {
  transform: translateY(16px) scale(0.97);
}
</style>
