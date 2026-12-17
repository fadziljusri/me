<script setup lang="ts">
import { certification, education } from '~/data/profile'
</script>

<template>
  <AboutSection id="credentials" title="Certification and education">
    <div class="grid gap-4 md:grid-cols-2 *:min-w-0">
      <article v-reveal class="card flex flex-col gap-3 p-5 min-[400px]:flex-row min-[400px]:gap-4 md:p-6">
        <span class="grid size-10 shrink-0 place-items-center rounded-(--radius-btn) bg-brand/10 text-link" aria-hidden="true">
          <Fa icon="certificate" />
        </span>
        <div class="min-w-0">
          <h3 class="font-bold">{{ certification.name }}</h3>
          <p class="mt-0.5 text-muted">{{ certification.issuer }} · {{ certification.year }}</p>
          <a :href="certification.url" target="_blank" rel="noopener" class="link mt-2 inline-flex min-h-11 items-center gap-2">
            Verify credential
            <Fa icon="up-right-from-square" class="text-xs" aria-hidden="true" />
            <span class="sr-only">(opens in a new tab)</span>
          </a>
        </div>
      </article>

      <article v-reveal="80" class="card flex flex-col gap-3 p-5 min-[400px]:flex-row min-[400px]:gap-4 md:p-6">
        <span class="grid size-10 shrink-0 place-items-center rounded-(--radius-btn) bg-brand/10 text-link" aria-hidden="true">
          <Fa icon="graduation-cap" />
        </span>
        <div class="min-w-0">
          <h3 class="font-bold">{{ education.degree }}</h3>
          <p class="mt-0.5 text-muted">{{ education.school }} · {{ education.period }}</p>
        </div>
      </article>
    </div>
  </AboutSection>
</template>
