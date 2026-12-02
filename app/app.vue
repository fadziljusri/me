<script setup lang="ts">
// Dark is the CSS default; only the saved choice (applied by this inline script before paint)
// or the theme toggle sets <html data-theme="light">. Don't manage data-theme through useHead,
// or hydration would reset it.
useHead({
  script: [{ innerHTML: themeInitScript, tagPosition: 'head', tagPriority: 'critical' }],
})
</script>

<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>
