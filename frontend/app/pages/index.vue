<script setup lang="ts">
const { data: home } = await useFetch('/api/public/home', {
  key: 'home-data',
  transform: (res: any) => res?.data ?? { banners: [], stats: [], whyUs: [], industries: [], products: [], partners: [] }
})
const { data: site } = await useSite()
const settings = computed<Record<string, string>>(() => site.value?.settings ?? {})

useSeoMeta({
  title: '云途物流YunExpress - 专业的跨境电商国际专线小包物流服务商',
  description: '云途物流（YunExpress）——专业的跨境电商国际专线小包物流服务商，提供全球专线、FBA头程、云仓一件代发等一站式跨境物流服务。'
})
</script>

<template>
  <div>
    <HomeHero :banners="home.banners || []" :stats="home.stats || []" :settings="settings" />
    <HomeStats :stats="home.stats || []" />
    <HomeWhyUs :items="home.whyUs || []" />
    <HomeGlobalNetwork />
    <HomeSolutionsGrid :items="home.industries || []" />
    <HomeProductMatrix :items="home.products || []" />
    <HomePartnersMarquee :items="home.partners || []" />
  </div>
</template>
