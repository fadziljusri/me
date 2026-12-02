<script setup lang="ts">
const links = [
  { name: 'github', href: 'https://github.com/fadziljusri/', icon: ['fab', 'github'], class: 'fa-2x' },
  { name: 'linkedin', href: 'https://www.linkedin.com/in/fadziljusri/', icon: ['fab', 'linkedin'], class: 'fa-2x' },
  { name: 'codetrace', href: 'https://codetrace.com/users/fadziljusri', icon: ['fas', 'code'], style: { fontSize: '1.5rem' } },
]
</script>

<template>
  <div class="buttons social is-centered">
    <a
      v-for="link in links"
      :key="link.name"
      :href="link.href"
      target="_blank"
      rel="noopener"
      :aria-label="link.name"
      class="button is-text is-shadowless"
      :class="link.name"
    >
      <Fa :icon="link.icon" :class="link.class" :style="link.style" />
    </a>
  </div>
</template>

<style scoped>
.button {
  background-color: white;
  text-decoration: none;
}

.button.github {
  color: #24292e;
}

.button.linkedin {
  color: #0077b5;
}

.button.codetrace {
  color: #823dd0;
}
</style>
