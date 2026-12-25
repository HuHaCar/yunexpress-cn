// ISR 中间件：优先返回缓存的静态 HTML，实现「静态页速度 + 按需更新」
export default defineEventHandler(async (event) => {
  const url = getRequestURL(event)
  const pathname = url.pathname
  if (!isCacheableRequest(event.method, pathname)) return

  // 后台重新生成请求：放行到渲染器，由 render:response 钩子回写缓存
  if (getHeader(event, 'x-isr-revalidate') === '1') {
    event.context.isr = { key: isrKey(pathname, url.search), ttl: isrTtlFor(pathname) }
    return
  }

  const ttl = isrTtlFor(pathname)
  const key = isrKey(pathname, url.search)
  const cache = useStorage('cache')
  const entry = await cache.getItem<IsrEntry>(key)

  if (entry) {
    const age = Math.floor((Date.now() - entry.createdAt) / 1000)
    setResponseHeader(event, 'content-type', entry.headers['content-type'] || 'text/html; charset=utf-8')
    setResponseHeader(event, 'x-isr-cache', age < entry.ttl ? 'HIT' : 'STALE')
    setResponseHeader(event, 'x-isr-age', String(age))
    setResponseHeader(event, 'cache-control', `public, max-age=${entry.ttl}, s-maxage=${entry.ttl}, stale-while-revalidate=60`)

    if (age >= entry.ttl) {
      // 过期：后台异步重新生成，本次仍返回旧页面（stale-while-revalidate）
      event.waitUntil?.(regenerate(event, pathname, url.search))
    }
    return entry.body
  }

  // 未命中：正常 SSR 渲染，渲染完成后写入缓存
  setResponseHeader(event, 'x-isr-cache', 'MISS')
  event.context.isr = { key, ttl }
})

// 触发一次内部渲染请求以刷新缓存
async function regenerate(event: any, pathname: string, search: string) {
  try {
    const app = useNitroApp() as any
    const target = `${pathname}${search}`
    await app.localFetch(target, { headers: { 'x-isr-revalidate': '1' } })
  } catch (err) {
    console.error('[isr] regenerate failed', pathname, err)
  }
}
