<script setup lang="ts">
// Catch-all "not found" page. As a normal page (not an error), it's prerendered into 404.html with the full
// app shell, including the theme script, and the browser doesn't log an app-init error.
if (import.meta.server) setResponseStatus(useRequestEvent()!, 404)
</script>

<template>
  <ErrorView :status-code="404" />
</template>
