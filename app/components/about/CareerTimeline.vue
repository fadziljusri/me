<script setup lang="ts">
import { career } from '~/data/profile'
</script>

<template>
  <AboutSection id="journey" title="Experience">
    <!--
      The line is drawn per entry, from this dot down to the next one, so it starts and ends exactly at the first
      and last dots. Dots sit on the vertical middle of the company heading's first line (text-xl: 1.75rem line).
    -->
    <ol class="space-y-10">
      <li v-for="(employer, index) in career" :key="employer.company" v-reveal class="relative pl-6 md:pl-8">
        <span
          v-if="index < career.length - 1"
          class="absolute top-[0.875rem] left-[5px] h-[calc(100%+2.5rem)] w-0.5 bg-line"
          aria-hidden="true"
        />
        <span
          class="absolute top-[0.875rem] left-0 size-3 -translate-y-1/2 rounded-full border-2 border-canvas bg-brand ring-2 ring-brand/30"
          aria-hidden="true"
        />
        <h3 class="text-xl/7 font-bold">{{ employer.company }}</h3>

        <ul class="mt-3 space-y-5">
          <li v-for="role in employer.roles" :key="role.title + role.period">
            <div class="flex flex-wrap items-baseline gap-x-3">
              <h4 class="font-bold text-body">{{ role.title }}</h4>
              <p class="text-sm text-muted">
                <template v-for="(part, i) in periodParts(role.period)" :key="part.text">
                  <template v-if="i > 0"> – </template>
                  <time v-if="part.datetime" :datetime="part.datetime">{{ part.text }}</time>
                  <template v-else>{{ part.text }}</template>
                </template>
              </p>
            </div>
            <ul class="mt-2 max-w-[62ch] space-y-1.5 text-body">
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
