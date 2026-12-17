<script setup lang="ts">
import { highlights } from '~/data/profile'
</script>

<template>
  <AboutSection id="highlights" title="Selected engineering highlights">
    <ul class="grid gap-4 md:grid-cols-2 *:min-w-0">
      <li v-for="(item, i) in highlights" :key="item.title" v-reveal="(i % 2) * 80" class="card flex flex-col p-5 md:p-6">
        <!-- Title stays the heading for assistive tech; the figure leads visually -->
        <h3 class="order-2 mt-5 text-lg font-bold">{{ item.title }}</h3>
        <p class="order-1 border-b border-dashed border-line-strong pb-4">
          <span class="figure block text-[clamp(2.25rem,1.9rem+1.5vw,3rem)] text-heading">{{ item.figure }}</span>
          <span class="mt-1.5 block text-sm text-muted">{{ item.figureLabel }}</span>
        </p>
        <p class="order-3 mt-0.5 text-sm text-muted">{{ item.context }}</p>
        <p class="order-4 mt-3">{{ item.text }}</p>
      </li>
    </ul>
  </AboutSection>
</template>
