// 渲染完成钩子：把 SSR 生成的 HTML 写入 ISR 缓存
export default defineNitroPlugin((nitroApp) => {
  nitroApp.hooks.hook('render:response', async (response: any, { event }: any) => {
    const meta = event.context.isr as { key: string; ttl: number } | undefined
    if (!meta) return
    if (String(event.path || "").includes("_payload") || String(event.path || "").endsWith(".json")) return
    if (response.statusCode && response.statusCode >= 400) return

    const rawBody = response.body
    const body = typeof rawBody === 'string' ? rawBody : rawBody ? Buffer.from(rawBody).toString('utf8') : ''
    if (!body) return

    const headers: Record<string, string> = {}
    for (const [k, v] of Object.entries(response.headers || {})) {
      const lower = k.toLowerCase()
      if (['content-type', 'content-language'].includes(lower)) {
        headers[lower] = String(v)
      }
    }

    const entry = {
      body,
      status: response.statusCode || 200,
      headers,
      createdAt: Date.now(),
      ttl: meta.ttl
    }
    try {
      await useStorage('cache').setItem(meta.key, entry)
    } catch (err) {
      console.error('[isr] cache write failed', meta.key, err)
    }
  })
})
