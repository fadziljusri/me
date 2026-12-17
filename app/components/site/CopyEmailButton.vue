<script setup lang="ts">
import { profile } from '~/data/profile'

// `icon`: a compact 44px square beside an "Email me" link (Home hero, footer)
const props = withDefaults(defineProps<{ variant?: 'button' | 'icon' }>(), { variant: 'button' })

// Mail links do nothing on machines without a mail app, so offer the address on the clipboard too
type State = 'idle' | 'copied' | 'failed'
const state = ref<State>('idle')
let timer: ReturnType<typeof setTimeout> | undefined

async function copy() {
  try {
    await navigator.clipboard.writeText(profile.email)
    state.value = 'copied'
  }
  catch {
    state.value = 'failed'
  }
  clearTimeout(timer)
  timer = setTimeout(() => (state.value = 'idle'), 2500)
}

onBeforeUnmount(() => clearTimeout(timer))

const announcement = computed(() => ({
  idle: '',
  copied: `Email address copied: ${profile.email}`,
  failed: `Couldn’t copy. The address is ${profile.email}`,
})[state.value])
</script>

<template>
  <button
    v-if="props.variant === 'icon'"
    type="button"
    class="grid size-11 shrink-0 place-items-center rounded-(--radius-btn) border border-line bg-surface text-muted transition-colors hover:border-link hover:text-heading print:hidden"
    :aria-label="state === 'copied' ? 'Email address copied' : 'Copy email address'"
    :title="state === 'copied' ? 'Copied' : 'Copy email address'"
    @click="copy"
  >
    <Fa :icon="state === 'copied' ? 'check' : ['far', 'copy']" aria-hidden="true" :class="{ 'text-link': state === 'copied' }" />
  </button>
  <button v-else type="button" class="btn-secondary w-full sm:w-auto print:hidden" @click="copy">
    <Fa :icon="state === 'copied' ? 'check' : ['far', 'copy']" aria-hidden="true" :class="{ 'text-link': state === 'copied' }" />
    <span>{{ state === 'copied' ? 'Copied' : state === 'failed' ? 'Copy failed' : 'Copy email' }}</span>
  </button>
  <!-- Announced once per click; the visible label alone isn't reliably read when it changes -->
  <span class="sr-only" role="status" aria-live="polite">{{ announcement }}</span>
</template>
