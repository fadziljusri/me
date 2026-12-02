<script setup lang="ts">
import { profile } from '~/data/profile'

const year = useCurrentYear()
</script>

<template>
  <footer class="border-t border-line">
    <div class="container-page flex flex-col items-center gap-3 py-6 text-sm text-muted sm:flex-row sm:justify-between">
      <p>&copy; {{ year }} {{ profile.name }}</p>
      <SocialLinks size="sm" />
    </div>
  </footer>
</template>
