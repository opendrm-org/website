<template>
  <section class="usecases-hero section">
    <p class="eyebrow">Use cases</p>
    <h1 class="headline">Built for anyone who sells video.</h1>
    <p class="lead">
      What phase 1 does for each, today: per-title tokens, required claims, stream limits, blocked countries. Protection
      is software only (ClearKey and HLS AES-128) until Widevine and FairPlay arrive in phase 3.
    </p>
  </section>
</template>

<style scoped>
.usecases-hero {
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding-top: 96px;
  padding-bottom: 64px;
  border-bottom: 1px solid var(--color-rule);
}

.headline {
  max-width: 1000px;
  color: var(--color-ink);
  font-family: var(--font-display);
  font-size: 80px;
  font-weight: 700;
  letter-spacing: -0.02em;
  line-height: 78px;
}

.lead {
  max-width: 720px;
  color: var(--color-ink);
  font-size: 18px;
  line-height: 28px;
}

@media (max-width: 640px) {
  .headline {
    font-size: 52px;
    line-height: 52px;
  }
}
</style>
