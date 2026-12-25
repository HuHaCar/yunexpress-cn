// 同源代理：浏览器请求 /api/** 转发到 Spring Boot 后端（保留查询参数）
export default defineEventHandler((event) => {
  const config = useRuntimeConfig(event)
  const url = getRequestURL(event)
  const apiPath = url.pathname.replace(/^\/api/, '')
  return proxyRequest(event, `${config.apiBase}/api${apiPath}${url.search}`)
})
