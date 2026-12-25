<script setup lang="ts">
const tabs = [
  {
    key: 'cn',
    name: '中国',
    image: '/assets/psyt-image/imagesnew/images/global-map-bg.webp',
    desc: '以深圳、东莞、嘉善等枢纽中心为支点，覆盖全国 30+ 城市的免费上门揽收网络，连接全球主要跨境市场。',
    cities: ['深圳', '东莞', '嘉善', '广州', '义乌', '厦门', '香港']
  },
  {
    key: 'eu',
    name: '欧洲',
    image: '/assets/psyt-image/imagesnew/images/global-map-01.webp',
    desc: '欧洲总部成立并全面开通欧洲 30 国专线，中欧包机与跨国卡车干线网络稳定运行。',
    cities: ['英国', '德国', '法国', '意大利', '西班牙', '荷兰', '波兰', '瑞典']
  },
  {
    key: 'na',
    name: '北美',
    image: '/assets/psyt-image/imagesnew/images/global-map-02.webp',
    desc: '美国、加拿大专线稳定运营，覆盖主流电商平台核心市场，支持多品类门到门派送。',
    cities: ['美国', '加拿大', '温哥华', '多伦多', '芝加哥', '洛杉矶', '迈阿密', '墨西哥']
  },
  {
    key: 'other',
    name: '其它',
    image: '/assets/psyt-image/imagesnew/images/global-map-bg.webp',
    desc: '持续拓展亚太、拉美、中东等新兴市场，开通东南亚、南美、日本、韩国、澳洲等多条专线。',
    cities: ['日本', '韩国', '澳洲', '东南亚', '巴西', '墨西哥', '中东']
  }
]
const active = ref('cn')
const current = computed(() => tabs.find((t) => t.key === active.value)!)
</script>

<template>
  <section class="bg-neutral-50 py-14 md:py-20">
    <div class="page-container">
      <h2 class="section-title">全球网络布局</h2>
      <p class="section-subtitle">自营专线网络覆盖全球 220+ 国家及地区</p>

      <div class="mt-8 flex flex-wrap justify-center gap-2">
        <button
          v-for="t in tabs"
          :key="t.key"
          type="button"
          class="cursor-pointer rounded-full px-6 py-2 text-sm font-medium transition"
          :class="active === t.key ? 'bg-brand-500 text-neutral-900 shadow-sm' : 'bg-white text-neutral-600 hover:text-brand-700'"
          @click="active = t.key"
        >{{ t.name }}</button>
      </div>

      <div class="mt-8 grid items-center gap-8 lg:grid-cols-[1.5fr_1fr]">
        <div class="overflow-hidden rounded-[28px] bg-white p-3 shadow-card">
          <img :src="current.image" :alt="'全球网络-' + current.name" class="w-full rounded-[20px] object-cover" />
        </div>
        <div>
          <h3 class="text-2xl font-bold text-neutral-900">{{ current.name }}网络</h3>
          <p class="mt-3 text-[15px] leading-relaxed text-neutral-600">{{ current.desc }}</p>
          <div class="mt-5 flex flex-wrap gap-2">
            <span v-for="c in current.cities" :key="c" class="rounded-full bg-brand-50 px-3.5 py-1.5 text-sm text-brand-700">{{ c }}</span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
