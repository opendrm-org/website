<script setup lang="ts">
useHead({ title: 'Pricing' })
</script>

<template>
  <div>
    <PricingHero />
    <PricingPlans />
    <PricingEveryPlan />
    <!-- TODO: not in design: no trial-signup or contact destination exists yet. -->
    <FinalCta title="Start free. Pay when we run it." primary-label="Start a 14-day trial" primary-to="#" secondary-to="#" />
  </div>
</template>
