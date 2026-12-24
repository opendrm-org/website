<script setup lang="ts">
useHead({ title: 'openDRM Cloud' })
</script>

<template>
  <div>
    <CloudHero />
    <CloudHowItWorks />
    <CloudPortal />
    <PricingPlans only="cloud" />
    <FinalCta
      title="Want us to run it?"
      primary-label="Ask on GitHub issues"
      :primary-to="GITHUB_ISSUES"
      secondary-label="See all pricing"
      secondary-to="/pricing"
    />
  </div>
</template>
