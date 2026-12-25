// 按需刷新 ISR 缓存：POST /revalidate { paths?: string[] }，需携带 x-revalidate-token
// 后台管理系统上线后，内容保存时调用此接口即可立即刷新对应页面
export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig(event)
  const body = await readBody(event).catch(() => ({}))
  const token = body?.token || getHeader(event, 'x-revalidate-token')
  if (!token || token !== config.revalidateToken) {
    throw createError({ statusCode: 401, statusMessage: 'invalid token' })
  }
  const paths: string[] = Array.isArray(body?.paths) ? body.paths.filter((p: unknown) => typeof p === 'string') : []
  const cache = useStorage('cache')
  const keys = await cache.getKeys()

  if (paths.length === 0) {
    // 未指定路径：清空全部页面缓存
    let removed = 0
    for (const key of keys) {
      if (key.startsWith('isr:page_')) {
        await cache.removeItem(key)
        removed++
      }
    }
    return { ok: true, cleared: 'all', removed }
  }

  let removed = 0
  for (const p of paths) {
    const prefix = isrKeyPrefix(p)
    for (const key of keys) {
      if (key === prefix || key.startsWith(`${prefix}__`)) {
        await cache.removeItem(key)
        removed++
      }
    }
  }
  return { ok: true, removed }
})
