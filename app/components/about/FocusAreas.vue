<script setup lang="ts">
import { focusAreas } from '~/data/profile'
</script>

<template>
  <AboutSection id="focus" title="Engineering focus">
    <ul class="grid gap-3 md:grid-cols-2 md:gap-4 xl:grid-cols-4 *:min-w-0">
      <li v-for="area in focusAreas" :key="area.title" class="card flex min-w-0 items-start gap-4 p-4 md:p-5 xl:flex-col xl:gap-3">
        <span class="grid size-10 shrink-0 place-items-center rounded-(--radius-btn) bg-brand/10 text-link" aria-hidden="true">
          <Fa :icon="area.icon" />
        </span>
        <div class="min-w-0">
          <h3 class="font-bold">{{ area.title }}</h3>
          <p class="mt-1 text-muted">{{ area.text }}</p>
        </div>
      </li>
    </ul>
  </AboutSection>
</template>
