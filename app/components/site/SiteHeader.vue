<script setup lang="ts">
import { profile } from '~/data/profile'

const navItems = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
]

const route = useRoute()
const menuOpen = ref(false)
const menuButton = ref<HTMLButtonElement>()
const header = ref<HTMLElement>()

function isActive(to: string) {
  return route.path.replace(/\/$/, '') === to.replace(/\/$/, '')
}

function closeMenu({ restoreFocus = false } = {}) {
  if (!menuOpen.value) return
  menuOpen.value = false
  if (restoreFocus) menuButton.value?.focus()
}

function onKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape') closeMenu({ restoreFocus: true })
}

function onPointerDown(event: PointerEvent) {
  if (menuOpen.value && !header.value?.contains(event.target as Node)) closeMenu()
}

// Match the md breakpoint where the desktop navigation takes over
let desktopQuery: MediaQueryList | undefined
function onBreakpoint(event: MediaQueryListEvent) {
  if (event.matches) closeMenu()
}

watch(() => route.path, () => closeMenu())

onMounted(() => {
  document.addEventListener('keydown', onKeydown)
  document.addEventListener('pointerdown', onPointerDown)
  desktopQuery = window.matchMedia('(min-width: 48rem)')
  desktopQuery.addEventListener('change', onBreakpoint)
})

onBeforeUnmount(() => {
  document.removeEventListener('keydown', onKeydown)
  document.removeEventListener('pointerdown', onPointerDown)
  desktopQuery?.removeEventListener('change', onBreakpoint)
})
</script>

<template>
  <header ref="header" class="sticky top-0 z-40 border-b border-line bg-canvas/95 backdrop-blur-sm">
    <div class="container-page flex min-h-16 flex-wrap items-center justify-between gap-x-4 gap-y-1 py-2.5">
      <NuxtLink to="/" class="-ml-1 flex min-h-11 min-w-0 items-center gap-3 rounded-(--radius-btn) px-1 text-heading">
        <span class="grid size-9 shrink-0 place-items-center rounded-(--radius-btn) bg-brand text-white" aria-hidden="true">
          <Fa :icon="['far', 'face-meh-blank']" class="text-xl" />
        </span>
        <span class="text-lg font-black tracking-tight">{{ profile.name }}</span>
      </NuxtLink>

      <!-- Right side: links sit directly beside the theme switch -->
      <div class="-mr-2 flex items-center gap-1 md:gap-3">
        <!-- Desktop navigation -->
        <nav aria-label="Main" class="hidden md:block">
          <ul class="flex items-center gap-1">
            <li v-for="item in navItems" :key="item.to">
              <NuxtLink
                :to="item.to"
                class="relative inline-flex min-h-11 items-center px-3 font-bold transition-colors"
                :class="isActive(item.to)
                  ? 'text-heading after:absolute after:inset-x-3 after:bottom-1.5 after:h-0.5 after:rounded-full after:bg-brand'
                  : 'text-muted hover:text-heading'"
                :aria-current="isActive(item.to) ? 'page' : undefined"
              >
                {{ item.label }}
              </NuxtLink>
            </li>
            <li class="ml-1">
              <a
                :href="profile.resumeUrl"
                target="_blank"
                rel="noopener"
                class="btn border border-brand px-4 text-link hover:bg-brand hover:text-white"
              >
                Resume
                <Fa icon="up-right-from-square" class="text-xs" aria-hidden="true" />
                <span class="sr-only">(opens in a new tab)</span>
              </a>
            </li>
          </ul>
        </nav>

        <ThemeToggle />

        <!-- Mobile menu button -->
        <button
          ref="menuButton"
          type="button"
          class="grid size-11 place-items-center rounded-(--radius-btn) text-heading md:hidden"
          :aria-expanded="menuOpen"
          aria-controls="mobile-menu"
          :aria-label="menuOpen ? 'Close menu' : 'Open menu'"
          @click="menuOpen = !menuOpen"
        >
          <Fa :icon="menuOpen ? 'xmark' : 'bars'" class="text-xl" aria-hidden="true" />
        </button>
      </div>
    </div>

    <!-- Mobile menu (disclosure) -->
    <nav
      v-show="menuOpen"
      id="mobile-menu"
      aria-label="Main"
      class="border-t border-line bg-canvas md:hidden"
    >
      <ul class="container-page flex flex-col py-2">
        <li v-for="item in navItems" :key="item.to">
          <NuxtLink
            :to="item.to"
            class="flex min-h-12 items-center border-l-2 pl-3 font-bold"
            :class="isActive(item.to) ? 'border-brand text-heading' : 'border-transparent text-muted'"
            :aria-current="isActive(item.to) ? 'page' : undefined"
            @click="closeMenu()"
          >
            {{ item.label }}
          </NuxtLink>
        </li>
        <li>
          <a
            :href="profile.resumeUrl"
            target="_blank"
            rel="noopener"
            class="flex min-h-12 items-center gap-2 border-l-2 border-transparent pl-3 font-bold text-link"
            @click="closeMenu()"
          >
            Resume
            <Fa icon="up-right-from-square" class="text-xs" aria-hidden="true" />
            <span class="sr-only">(opens in a new tab)</span>
          </a>
        </li>
      </ul>
    </nav>
  </header>
</template>
