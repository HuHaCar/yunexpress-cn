// 站点公共数据（导航、页脚、站点配置），所有页面共享一次请求
export function useSite() {
  return useFetch('/api/public/site', {
    key: 'site-data',
    transform: (res: any) => res?.data ?? { settings: {}, nav: [], global: {} }
  })
}

// 统一处理链接点击：站内路由 / 外链 / 建设中提示
export function useLinkHandler() {
  const router = useRouter()
  const { comingSoon } = usePlaceholder()

  function openLink(link: { linkType?: string; linkUrl?: string } | undefined | null) {
    if (!link) return
    const { linkType, linkUrl } = link
    if (linkType === 'EXTERNAL' && linkUrl) {
      window.open(linkUrl, '_blank', 'noopener')
    } else if (linkType === 'ROUTE' && linkUrl) {
      router.push(linkUrl)
    } else if (linkType === 'PLACEHOLDER') {
      comingSoon()
    }
  }

  return { openLink }
}
