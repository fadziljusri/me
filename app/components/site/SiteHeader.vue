<script setup lang="ts">
import { profile } from '~/data/profile'

const navItems = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
]

const route = useRoute()

function isActive(to: string) {
  return route.path.replace(/\/$/, '') === to.replace(/\/$/, '')
}
</script>

<template>
  <!-- Three destinations fit inline at every width, so there's no menu to open -->
  <header class="sticky top-0 z-40 border-b border-line bg-canvas/95 backdrop-blur-sm">
    <div class="container-page flex min-h-16 flex-wrap items-center justify-between gap-x-2 py-2.5">
      <NuxtLink to="/" class="-ml-1 flex min-h-11 min-w-0 shrink-0 items-center gap-3 rounded-(--radius-btn) px-1 text-heading">
        <span class="grid size-9 shrink-0 place-items-center rounded-(--radius-btn) bg-brand text-white" aria-hidden="true">
          <Fa :icon="['far', 'face-meh-blank']" class="text-xl" />
        </span>
        <!-- The wordmark yields to the links on the narrowest phones but stays the link's name -->
        <span class="sr-only text-lg font-black tracking-tight min-[480px]:not-sr-only">{{ profile.name }}</span>
      </NuxtLink>

      <div class="-mr-2 flex flex-wrap items-center justify-end gap-x-1 md:gap-x-3">
        <nav aria-label="Main">
          <ul class="flex flex-wrap items-center justify-end">
            <li v-for="item in navItems" :key="item.to">
              <NuxtLink
                :to="item.to"
                class="relative inline-flex min-h-11 items-center px-1 text-[0.9375rem] font-bold transition-colors min-[360px]:px-2 min-[360px]:text-base sm:px-3"
                :class="isActive(item.to)
                  ? 'text-heading after:absolute after:inset-x-1 after:bottom-1.5 min-[360px]:after:inset-x-2 after:h-0.5 after:rounded-full after:bg-brand sm:after:inset-x-3'
                  : 'text-muted hover:text-heading'"
                :aria-current="isActive(item.to) ? 'page' : undefined"
              >
                {{ item.label }}
              </NuxtLink>
            </li>
            <li>
              <a
                :href="profile.resumeUrl"
                target="_blank"
                rel="noopener"
                class="inline-flex min-h-11 items-center gap-1.5 px-1 text-[0.9375rem] font-bold text-muted transition-colors hover:text-heading min-[360px]:px-2 min-[360px]:text-base sm:px-3"
              >
                Resume
                <span class="hidden min-[360px]:inline" aria-hidden="true"><Fa icon="up-right-from-square" class="text-xs" /></span>
                <span class="sr-only">(opens in a new tab)</span>
              </a>
            </li>
          </ul>
        </nav>

        <ThemeToggle />
      </div>
    </div>
  </header>
</template>
