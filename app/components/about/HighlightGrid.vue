<script setup lang="ts">
import { highlights } from '~/data/profile'
</script>

<template>
  <AboutSection id="highlights" title="Selected engineering highlights">
    <!--
      Each card spans three shared rows (figure, title, text) via subgrid, so in two columns the dashed rules and
      titles line up across a row even when one label wraps. Markup follows the visual order: figure first.
    -->
    <ul class="grid grid-cols-1 gap-x-4 md:grid-cols-2 *:min-w-0">
      <li
        v-for="(item, i) in highlights"
        :key="item.title"
        v-reveal="(i % 2) * 80"
        class="card row-span-3 mb-4 grid last:mb-0 md:nth-last-2:mb-0 grid-cols-1 grid-rows-subgrid gap-0 p-5 md:p-6 *:min-w-0"
        :aria-labelledby="`highlight-${i}`"
      >
        <p v-if="item.figure" class="border-b border-dashed border-line-strong pb-4">
          <span class="figure block text-[clamp(2.25rem,1.9rem+1.5vw,3rem)] text-heading">{{ item.figure }}</span>
          <span class="mt-1.5 block text-sm text-muted">{{ item.figureLabel }}</span>
        </p>
        <div :class="item.figure ? 'pt-5' : 'row-start-1'">
          <h3 :id="`highlight-${i}`" class="text-lg font-bold">{{ item.title }}</h3>
          <p class="mt-0.5 text-sm text-muted">{{ item.context }}</p>
        </div>
        <p class="mt-3">{{ item.text }}</p>
      </li>
    </ul>
  </AboutSection>
</template>
