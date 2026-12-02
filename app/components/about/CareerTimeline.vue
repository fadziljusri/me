<script setup lang="ts">
import { career } from '~/data/profile'
</script>

<template>
  <AboutSection id="journey" title="Experience">
    <ol class="relative space-y-10 border-l-2 border-line pl-6 md:pl-8">
      <li v-for="employer in career" :key="employer.company" class="relative">
        <span
          class="absolute top-1.5 -left-[calc(1.5rem+7px)] size-3 rounded-full border-2 border-canvas bg-brand ring-2 ring-brand/30 md:-left-[calc(2rem+7px)]"
          aria-hidden="true"
        />
        <h3 class="text-xl font-bold">{{ employer.company }}</h3>

        <ul class="mt-3 space-y-5">
          <li v-for="role in employer.roles" :key="role.title + role.period">
            <div class="flex flex-col md:flex-row md:items-baseline md:justify-between md:gap-6">
              <p class="font-bold text-body">{{ role.title }}</p>
              <p class="text-sm text-muted md:shrink-0 md:text-right">
                <time>{{ role.period }}</time>
              </p>
            </div>
            <ul class="mt-2 max-w-[72ch] space-y-1.5 text-body">
              <li v-for="line in role.summary" :key="line" class="relative pl-4 before:absolute before:top-[0.7em] before:left-0 before:size-1.5 before:rounded-full before:bg-decor">
                {{ line }}
              </li>
            </ul>
          </li>
        </ul>
      </li>
    </ol>
  </AboutSection>
</template>
