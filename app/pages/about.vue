<script setup lang="ts">
import { profile } from '~/data/profile'

usePageSeo({
  title: `About · ${profile.name}`,
  description: `Full-Stack Software Engineer with ${completedYearsSince(profile.careerStart)}+ years of experience in payment and subscription systems, software architecture, frontend modernization and AI-driven engineering.`,
  path: '/about/',
})
</script>

<template>
  <div class="pb-8">
    <ScrollProgress />
    <AboutIntro />
    <CareerTimeline />
    <HighlightGrid />
    <SkillGroups />
    <Credentials />
    <ContactActions />
  </div>
</template>
