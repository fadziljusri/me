<script setup lang="ts">
import { highlights } from '~/data/profile'
</script>

<template>
  <AboutSection id="highlights" title="Selected engineering highlights">
    <ul class="grid gap-4 md:grid-cols-2 *:min-w-0">
      <li v-for="item in highlights" :key="item.title" class="card p-5 md:p-6">
        <h3 class="text-lg font-bold">{{ item.title }}</h3>
        <p class="mt-0.5 text-sm text-muted">{{ item.context }}</p>
        <p class="mt-3">{{ item.text }}</p>
      </li>
    </ul>
  </AboutSection>
</template>
