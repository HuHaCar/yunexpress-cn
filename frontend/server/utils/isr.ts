// 自托管 ISR（SWR 语义）：页面 HTML 缓存到 Nitro `cache` 存储（Redis 或文件系统）
// 命中且未过期 → 直接返回缓存；过期 → 先返回旧页面，后台重新渲染并回写缓存
export interface IsrEntry {
  body: string
  status: number
  statusText?: string
  headers: Record<string, string>
  createdAt: number
  ttl: number
}

// 与 nuxt.config.ts 的 routeRules 保持一致：路径 → 缓存秒数
export const ISR_RULES: Array<{ pattern: RegExp; ttl: number }> = [
  { pattern: /^\/$/, ttl: 300 },
  { pattern: /^\/our-solutions(\/.*)?$/, ttl: 3600 },
  { pattern: /^\/yun-ecosystem(\/.*)?$/, ttl: 3600 },
  { pattern: /^\/about-us$/, ttl: 3600 },
  { pattern: /^\/esg$/, ttl: 3600 },
  { pattern: /^\/newsroom(\/.*)?$/, ttl: 600 }
]

export function isrTtlFor(pathname: string): number {
  const rule = ISR_RULES.find((r) => r.pattern.test(pathname))
  return rule ? rule.ttl : 0
}

// 将路径/查询归一化为安全的缓存键片段（文件系统驱动不支持嵌套目录与特殊字符）
export function normalizeKeyPart(raw: string): string {
  if (!raw || raw === '/') return 'root'
  return raw.replace(/^\/+/, '').replace(/[^a-zA-Z0-9]+/g, '_').replace(/_+$/g, '')
}

export function isrKey(pathname: string, search: string): string {
  const q = search && search !== '?' ? `__${normalizeKeyPart(search.replace(/^\?/, ''))}` : ''
  return `isr:page_${normalizeKeyPart(pathname)}${q}`
}

// 按路径前缀匹配所有缓存键（含分页查询参数）
export function isrKeyPrefix(pathname: string): string {
  return `isr:page_${normalizeKeyPart(pathname)}`
}

export function isCacheableRequest(method: string | undefined, pathname: string): boolean {
  if (method !== 'GET' && method !== 'HEAD') return false
  if (pathname.startsWith('/api/') || pathname.startsWith('/_nuxt/') || pathname.startsWith('/assets/')) return false
  if (pathname === '/revalidate' || pathname === '/__nuxt_error') return false
  if (pathname.endsWith('.json') || pathname.includes('_payload')) return false
  return isrTtlFor(pathname) > 0
}
