// 全局轻提示：页面右下/中部弹出，自动消失
export interface ToastItem {
  id: number
  message: string
  type: 'info' | 'success'
}

let seed = 0

export function useToast() {
  const toasts = useState<ToastItem[]>('app-toasts', () => [])

  function show(message: string, type: ToastItem['type'] = 'info', duration = 3200) {
    const id = ++seed
    toasts.value = [...toasts.value, { id, message, type }]
    if (import.meta.client) {
      window.setTimeout(() => dismiss(id), duration)
    }
  }

  function dismiss(id: number) {
    toasts.value = toasts.value.filter((t) => t.id !== id)
  }

  return { toasts, show, dismiss }
}

// 未建设页面的委婉提示文案（不出现生硬的“敬请期待”）
const COMING_SOON_MESSAGES = [
  '该页面正在精心打磨中，很快就能与您见面，感谢您的耐心与关注。',
  '我们正在为这个栏目做最后的准备，上线后第一时间为您呈现，谢谢理解。',
  '这个页面还在紧锣密鼓地筹备中，请您稍后再来看看，我们不会让您久等。',
  '相关内容正在整理完善，暂未开放访问，给您带来不便，敬请谅解。'
]

export function usePlaceholder() {
  const { show } = useToast()
  function comingSoon(message?: string) {
    const text = message || COMING_SOON_MESSAGES[Math.floor(Math.random() * COMING_SOON_MESSAGES.length)]!
    show(text)
  }
  return { comingSoon }
}
