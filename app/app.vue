<script setup lang="ts">
// titleTemplate must be set at runtime: functions in nuxt.config's app.head are not serialised.
useHead({
  titleTemplate: (title?: string) => (title ? `${title} · openDRM` : 'openDRM: self-hosted DRM, no toll per viewer'),
})
</script>

<template>
  <NuxtRouteAnnouncer />
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>
