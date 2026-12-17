<script setup lang="ts">
import type { NuxtError } from '#app'

// Runtime errors only. Unknown URLs are handled by pages/[...slug].vue, which is prerendered as 404.html.
defineProps<{ error: NuxtError }>()
</script>

<template>
  <NuxtLayout>
    <ErrorView :status-code="error.statusCode" clear />
  </NuxtLayout>
</template>
