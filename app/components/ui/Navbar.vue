<script setup lang="ts">
const RESUME_URL = 'https://drive.google.com/file/d/0B74ktrbYaAtobExsWTljZEtZYmM/view'
const DESKTOP_MIN_WIDTH = 1024

const navItems = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
]

const route = useRoute()
const menuOpen = ref(false)

const theme = computed(() => {
  if (menuOpen.value) return ''
  return route.path === '/' ? 'is-link' : 'is-dark'
})

function closeMenu() {
  menuOpen.value = false
}

function onResize() {
  if (window.innerWidth >= DESKTOP_MIN_WIDTH) closeMenu()
}

watch(() => route.path, closeMenu)

onMounted(() => window.addEventListener('resize', onResize))
onBeforeUnmount(() => window.removeEventListener('resize', onResize))
</script>

<template>
  <nav class="navbar is-fixed-top" :class="theme">
    <div class="navbar-brand">
      <a
        role="button"
        class="navbar-burger"
        :class="{ 'is-active': menuOpen }"
        aria-label="menu"
        :aria-expanded="menuOpen"
        aria-controls="main-navbar"
        @click="menuOpen = !menuOpen"
      >
        <span aria-hidden="true" />
        <span aria-hidden="true" />
        <span aria-hidden="true" />
        <span aria-hidden="true" />
      </a>
    </div>

    <div id="main-navbar" class="navbar-menu" :class="{ 'is-active': menuOpen }">
      <div class="navbar-start">
        <NuxtLink
          v-for="item in navItems"
          :key="item.to"
          :to="item.to"
          class="navbar-item has-text-centered"
          :class="{ 'is-active': item.to === route.path }"
          @click="closeMenu"
        >
          {{ item.label }}
        </NuxtLink>
        <a
          class="navbar-item has-text-centered"
          :href="RESUME_URL"
          target="_blank"
          rel="noopener"
          @click="(e) => { closeMenu(); (e.currentTarget as HTMLElement).blur() }"
        >
          Resume
        </a>
      </div>
    </div>
  </nav>
</template>

<style scoped>
.navbar-start {
  justify-content: center;
  margin: auto;
}

@media screen and (min-width: 1024px) {
  .navbar {
    box-shadow: 0 0.125rem 0.25rem rgb(0 0 0 / 25%);
  }
}

.navbar.is-dark .navbar-burger,
.navbar.is-link .navbar-burger {
  color: white;
}

a.navbar-item:focus {
  background-color: unset;
  outline: none;
}
</style>
