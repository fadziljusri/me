<script setup lang="ts">
// Halftone portrait that "pixels in": a solid mosaic of small navy squares covers it, then each square fades
// out in place in a diagonal wave from the top-left corner to the bottom-right. Pure CSS, so it also plays before hydration.
const COLS = 32
const ROWS = 40
const STEP_MS = 13 // delay between neighbouring diagonals

const blocks = Array.from({ length: COLS * ROWS }, (_, i) => {
  const row = Math.floor(i / COLS)
  const col = i % COLS
  return { key: i, delay: `${(row + col) * STEP_MS}ms` }
})

// Below the fold (phones), hold the wave until the portrait scrolls into view
const root = ref<HTMLElement>()
const waiting = ref(false)
const run = ref(0) // re-keys the cover so a held wave restarts from the first block
let observer: IntersectionObserver | undefined

onMounted(() => {
  const el = root.value
  if (!el || !('IntersectionObserver' in window)) return
  if (el.getBoundingClientRect().top < window.innerHeight) return
  waiting.value = true
  run.value++
  observer = new IntersectionObserver(([entry]) => {
    if (!entry?.isIntersecting) return
    waiting.value = false
    observer?.disconnect()
  }, { rootMargin: '0px 0px -15% 0px' })
  observer.observe(el)
})

onBeforeUnmount(() => observer?.disconnect())
</script>

<template>
  <!--
    The image is a dot stencil (CSS mask) filled with neutral slate on a fixed navy plate, so it looks the same
    in both themes. Phones get a lightly trimmed 3:2 landscape of the whole scene (intro text stays near the top); md+ gets the 4:5 portrait.
    Both are generated from app/assets/me-original.jpg. The cover grid keeps square cells in either shape; rows
    beyond the frame are clipped.
  -->
  <div
    ref="root"
    role="img"
    aria-label="Halftone portrait of Fadzil Jusri"
    class="relative aspect-[3/2] w-full overflow-hidden rounded-(--radius-card) border border-line bg-[#0e1726] md:aspect-[4/5] print:hidden"
  >
    <div class="portrait-halftone size-full" />
    <div
      :key="run"
      class="pixel-cover absolute inset-0 grid grid-cols-32 content-start *:aspect-square"
      :class="{ 'is-waiting': waiting }"
      aria-hidden="true"
    >
      <span v-for="block in blocks" :key="block.key" :style="{ animationDelay: block.delay }" />
    </div>
  </div>
</template>
