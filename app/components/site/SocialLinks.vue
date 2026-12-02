<script setup lang="ts">
import { profile } from '~/data/profile'

withDefaults(defineProps<{ size?: 'sm' | 'md' }>(), { size: 'md' })

const links = [
  { label: 'GitHub', href: profile.social.github, icon: ['fab', 'github'] },
  { label: 'LinkedIn', href: profile.social.linkedin, icon: ['fab', 'linkedin'] },
]
</script>

<template>
  <ul class="flex items-center gap-1">
    <li v-for="link in links" :key="link.label">
      <a
        :href="link.href"
        target="_blank"
        rel="noopener"
        class="grid size-11 place-items-center rounded-(--radius-btn) text-muted transition-colors hover:bg-surface hover:text-heading"
      >
        <Fa :icon="link.icon" :class="size === 'sm' ? 'text-lg' : 'text-2xl'" aria-hidden="true" />
        <span class="sr-only">{{ link.label }} (opens in a new tab)</span>
      </a>
    </li>
  </ul>
</template>
