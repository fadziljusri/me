<script setup lang="ts">
defineProps<{ id: string, title: string, intro?: string }>()
</script>

<template>
  <section :aria-labelledby="`${id}-title`" class="container-page">
    <div class="border-t border-line py-12 md:py-16">
      <div v-reveal>
        <h2 :id="`${id}-title`" class="text-section font-bold">{{ title }}</h2>
        <p v-if="intro" class="mt-2 max-w-[68ch] text-muted">{{ intro }}</p>
      </div>
      <div class="mt-6 md:mt-8">
        <slot />
      </div>
    </div>
  </section>
</template>
