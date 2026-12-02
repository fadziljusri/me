<script setup lang="ts">
const { theme, toggle } = useTheme()
</script>

<template>
  <!--
    A real switch: the thumb slides between sun (light) and moon (dark).
    Position and icons follow <html data-theme> through CSS, so they're right before hydration;
    aria-checked follows the reactive state once the app is mounted.
  -->
  <button
    type="button"
    role="switch"
    :aria-checked="theme === 'dark'"
    aria-label="Dark theme"
    class="group grid h-11 shrink-0 place-items-center rounded-full px-1"
    @click="toggle"
  >
    <span
      class="relative flex h-8 w-14 items-center justify-between rounded-full border border-line bg-surface px-2 text-[0.6875rem] text-muted transition-colors duration-300 group-hover:border-link"
    >
      <!-- Track icons: the uncovered one shows the option you'd switch to -->
      <Fa icon="sun" aria-hidden="true" />
      <Fa icon="moon" aria-hidden="true" />

      <!-- Thumb -->
      <span
        class="absolute top-1/2 left-[3px] grid size-6 -translate-y-1/2 translate-x-6 place-items-center rounded-full bg-brand text-white shadow-md transition-[translate,scale] duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-active:scale-90 light:translate-x-0"
        aria-hidden="true"
      >
        <Fa
          icon="moon"
          class="absolute text-xs transition-[opacity,rotate,scale] duration-300 light:scale-50 light:-rotate-90 light:opacity-0"
        />
        <Fa
          icon="sun"
          class="absolute scale-50 rotate-90 text-xs opacity-0 transition-[opacity,rotate,scale] duration-300 light:scale-100 light:rotate-0 light:opacity-100"
        />
      </span>
    </span>
  </button>
</template>
