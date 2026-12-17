<script setup lang="ts">
// Reading progress bar pinned to the top of the viewport.
// Uses a CSS scroll-driven animation (runs on the compositor, perfectly smooth) where supported,
// and falls back to a rAF-throttled scroll listener elsewhere.
const bar = ref<HTMLElement>()
let frame = 0

function update() {
  frame = 0
  const doc = document.documentElement
  const max = doc.scrollHeight - doc.clientHeight
  const progress = max > 0 ? Math.min(1, Math.max(0, doc.scrollTop / max)) : 0
  bar.value?.style.setProperty('transform', `scaleX(${progress})`)
}

function onScroll() {
  if (!frame) frame = requestAnimationFrame(update)
}

onMounted(() => {
  if (CSS.supports('animation-timeline: scroll()')) return
  update()
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', onScroll, { passive: true })
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('resize', onScroll)
  cancelAnimationFrame(frame)
})
</script>

<template>
  <div class="pointer-events-none fixed inset-x-0 top-0 z-50 h-[3px]" aria-hidden="true">
    <div
      ref="bar"
      class="scroll-progress h-full origin-left bg-linear-to-r from-brand to-link"
    />
  </div>
</template>
