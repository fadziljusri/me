<script setup lang="ts">
import { profile } from '~/data/profile'

const year = useCurrentYear()
</script>

<template>
  <footer class="border-t border-line">
    <div class="container-page flex flex-col items-center gap-3 py-6 text-sm text-muted sm:flex-row sm:justify-between">
      <p>&copy; {{ year }} {{ profile.name }}</p>
      <div class="flex flex-wrap items-center justify-center gap-2">
        <a :href="`mailto:${profile.email}`" class="inline-flex min-h-11 items-center gap-2 [overflow-wrap:anywhere] transition-colors hover:text-heading">
          <Fa icon="envelope" aria-hidden="true" />
          {{ profile.email }}
        </a>
        <CopyEmailButton variant="icon" />
      </div>
    </div>
  </footer>
</template>
