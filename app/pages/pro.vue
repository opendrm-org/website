<script setup lang="ts">
definePageMeta({ layout: 'pro' })
useHead({ title: 'openDRM Pro' })
</script>

<template>
  <div>
    <ProHero />
    <ProPipeline />
    <ProWhyPipeline />
    <!-- "Book a pipeline demo": no demo booking page exists, so it goes to /pricing like the nav's "Talk to us". -->
    <FinalCta
      title="Bring one title. See it play."
      primary-label="Book a pipeline demo"
      primary-to="/pricing"
      secondary-label="Read the docs"
      :secondary-to="DOCS_URL"
    />
  </div>
</template>
