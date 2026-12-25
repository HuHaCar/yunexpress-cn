<script setup lang="ts">
defineProps<{ stats: any[] }>()
</script>

<template>
  <section class="bg-white py-10 md:py-14">
    <div class="page-container">
      <div class="mx-auto grid max-w-[1180px] grid-cols-2 gap-x-4 gap-y-7 sm:grid-cols-3 lg:grid-cols-6">
        <div v-for="(s, i) in stats" :key="i" class="text-center">
          <p class="font-display text-3xl font-bold text-neutral-900 md:text-[40px] md:leading-tight">{{ s.value }}</p>
          <p class="mt-2 text-sm text-neutral-500 md:text-[15px]">{{ s.label }}</p>
        </div>
      </div>
    </div>
  </section>
</template>
