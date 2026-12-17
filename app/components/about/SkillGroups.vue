<script setup lang="ts">
import { coreSkills, skillGroups } from '~/data/profile'
</script>

<template>
  <AboutSection id="expertise" title="Technical expertise">
    <div v-reveal class="card p-5 md:p-6">
      <h3 class="font-bold">Core stack</h3>
      <ul class="mt-3 flex flex-wrap gap-2">
        <li
          v-for="skill in coreSkills"
          :key="skill"
          class="rounded-md border border-brand/30 bg-brand/10 px-3 py-1.5 font-bold text-heading"
        >
          {{ skill }}
        </li>
      </ul>
    </div>

    <div class="mt-8 grid gap-x-10 gap-y-7 md:grid-cols-2 *:min-w-0">
      <div v-for="(group, i) in skillGroups" :key="group.name" v-reveal="(i % 2) * 80">
        <h3 class="font-bold">{{ group.name }}</h3>
        <ul class="mt-2 flex flex-wrap gap-2">
          <li v-for="item in group.items" :key="item" class="tag">{{ item }}</li>
        </ul>
        <template v-if="'extra' in group">
          <p class="mt-3 text-sm text-muted">{{ group.extra.label }}</p>
          <ul class="mt-1.5 flex flex-wrap gap-2">
            <li v-for="item in group.extra.items" :key="item" class="tag">{{ item }}</li>
          </ul>
        </template>
      </div>
    </div>
  </AboutSection>
</template>
