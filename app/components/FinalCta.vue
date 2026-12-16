<script setup lang="ts">
// Yellow closing band ("Raise the gate.") used at the bottom of several pages.
withDefaults(
  defineProps<{
    title?: string
    primaryLabel?: string
    primaryTo?: string
    secondaryLabel?: string
    secondaryTo?: string
  }>(),
  {
    title: 'Raise the gate.',
    primaryLabel: 'Run it yourself',
    primaryTo: '/self-hosting',
    secondaryLabel: 'Source on GitHub',
    secondaryTo: GITHUB_REPO,
  },
)
</script>

<template>
  <section class="cta section">
    <h2 class="title">{{ title }}</h2>
    <div class="buttons">
      <NuxtLink :to="primaryTo" class="btn primary">{{ primaryLabel }}</NuxtLink>
      <NuxtLink v-if="secondaryLabel" :to="secondaryTo" class="btn secondary">{{ secondaryLabel }}</NuxtLink>
    </div>
  </section>
</template>

<style scoped>
.cta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 32px;
  padding-block: 64px;
  background: var(--color-signal);
}

.title {
  color: var(--color-ink);
  font-family: var(--font-display);
  font-size: 72px;
  font-weight: 700;
  letter-spacing: -0.02em;
  line-height: 72px;
}

.buttons {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.btn {
  display: flex;
  align-items: center;
  height: 52px;
  padding-inline: 22px;
  border-radius: 2px;
  font-size: 16px;
  font-weight: 700;
  line-height: 20px;
  white-space: nowrap;
}

.primary {
  background: var(--color-ink);
  color: #FFFFFF;
}

.secondary {
  border: 2px solid var(--color-ink);
  color: var(--color-ink);
}

@media (max-width: 960px) {
  .cta {
    flex-direction: column;
    align-items: flex-start;
  }

  .title {
    font-size: 48px;
    line-height: 50px;
  }
}

@media (max-width: 640px) {
  .cta {
    padding-block: 48px;
  }

  .title {
    font-size: 40px;
    line-height: 42px;
  }
}
</style>
