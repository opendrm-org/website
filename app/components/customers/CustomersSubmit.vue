<script setup lang="ts">
import { STORY_SUBMIT_TO } from '~/data/customers'
</script>

<template>
  <section class="customers-submit section" aria-labelledby="customers-submit-title">
    <p class="customers-submit-eyebrow">Using openDRM?</p>
    <div class="customers-submit-row">
      <h2 id="customers-submit-title" class="customers-submit-title">
        Add your logo to the list of teams who own their DRM.
      </h2>
      <NuxtLink :to="STORY_SUBMIT_TO" class="customers-submit-button">Submit a case study</NuxtLink>
    </div>
  </section>
</template>

<style scoped>
.customers-submit {
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding-top: 64px;
  padding-bottom: 96px;
  border-top: 1px solid var(--color-rule);
}

.customers-submit-eyebrow {
  color: var(--color-ink-muted);
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.06em;
  line-height: 16px;
  text-transform: uppercase;
}

.customers-submit-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 32px;
}

.customers-submit-title {
  width: 800px;
  max-width: 100%;
  color: var(--color-ink);
  font-family: var(--font-display);
  font-size: 44px;
  font-weight: 700;
  line-height: 54px;
}

.customers-submit-button {
  display: flex;
  flex-shrink: 0;
  align-items: center;
  height: 48px;
  padding-inline: 20px;
  border-radius: 2px;
  background: var(--color-ink);
  color: #FFFFFF;
  font-size: 15px;
  font-weight: 700;
  line-height: 18px;
}

@media (max-width: 960px) {
  .customers-submit-row {
    flex-direction: column;
    align-items: flex-start;
  }

  .customers-submit-title {
    font-size: 36px;
    line-height: 44px;
  }
}
</style>
