<script setup lang="ts">
// openDRM Cloud is not live. Everything on this page describes what it will be.
</script>

<template>
  <section class="cloud-hero section">
    <p class="eyebrow">openDRM Cloud <span class="tag">Coming soon</span></p>
    <h1 class="headline">We run openDRM. You keep the rules.</h1>
    <p class="lead">
      A managed openDRM instance on its own hostname, launched from a web portal. The same source-available server you
      can self-host, on flat plans that never charge per license, per play or per device.
    </p>
    <div class="buttons">
      <NuxtLink :to="GITHUB_ISSUES" class="btn primary">Ask on GitHub issues</NuxtLink>
      <NuxtLink to="/self-hosting" class="btn secondary">Self-host today</NuxtLink>
    </div>
  </section>
</template>

<style scoped>
.cloud-hero {
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding-top: 96px;
  padding-bottom: 72px;
  border-bottom: 1px solid var(--color-rule);
}

.tag {
  margin-left: 8px;
  padding: 2px 6px;
  border-radius: 2px;
  background: var(--color-signal);
  color: var(--color-ink);
  font-size: 10px;
  vertical-align: 1px;
}

.headline {
  max-width: 1060px;
  color: var(--color-ink);
  font-family: var(--font-display);
  font-size: 80px;
  font-weight: 700;
  letter-spacing: -0.02em;
  line-height: 78px;
}

.lead {
  max-width: 640px;
  color: var(--color-ink);
  font-size: 18px;
  line-height: 28px;
}

.buttons {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  padding-top: 8px;
}

.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 48px;
  padding: 0 22px;
  border: 2px solid var(--color-ink);
  border-radius: 2px;
  font-size: 15px;
  font-weight: 700;
  line-height: 20px;
}

.primary {
  background: var(--color-ink);
  color: #FFFFFF;
}

.secondary {
  color: var(--color-ink);
}

@media (max-width: 640px) {
  .headline {
    font-size: 52px;
    line-height: 52px;
  }

  .btn {
    flex: 1 1 100%;
  }
}
</style>
