<script setup lang="ts">
const route = useRoute()
const hasFooter = computed(() => route.path !== '/')
</script>

<template>
  <section class="has-background-dark has-text-white">
    <UiNavbar />

    <slot />

    <UiFooter v-show="hasFooter" />
  </section>
</template>
