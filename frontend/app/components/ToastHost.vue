<script setup lang="ts">
const { toasts } = useToast()
</script>

<template>
  <Teleport to="body">
    <div class="pointer-events-none fixed left-1/2 top-24 z-[100] flex w-[min(92vw,560px)] -translate-x-1/2 flex-col items-center gap-3">
      <TransitionGroup name="toast">
        <div
          v-for="t in toasts"
          :key="t.id"
          class="pointer-events-auto flex items-start gap-3 rounded-2xl bg-white px-5 py-3.5 text-sm leading-relaxed text-neutral-800 shadow-[0_12px_40px_-8px_rgba(0,0,0,0.28)] ring-1 ring-black/5"
        >
          <span
            class="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full text-white"
            :class="t.type === 'success' ? 'bg-green-500' : 'bg-brand-500'"
          >
            <svg v-if="t.type === 'success'" viewBox="0 0 24 24" class="size-3.5" fill="none" stroke="currentColor" stroke-width="3">
              <path d="M5 13l4 4L19 7" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
            <svg v-else viewBox="0 0 24 24" class="size-3.5" fill="none" stroke="currentColor" stroke-width="2.5">
              <path d="M12 8v5m0 3.5h.01" stroke-linecap="round" />
            </svg>
          </span>
          <span>{{ t.message }}</span>
        </div>
      </TransitionGroup>
    </div>
  </Teleport>
</template>

<style scoped>
.toast-enter-active,
.toast-leave-active {
  transition: all 0.25s ease;
}
.toast-enter-from,
.toast-leave-to {
  opacity: 0;
  transform: translateY(-12px);
}
</style>
