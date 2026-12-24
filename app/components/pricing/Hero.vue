<template>
  <section class="pricing-hero section">
    <p class="eyebrow">Pricing</p>
    <h1 class="headline">Free to self-host. No meter on your viewers.</h1>
    <p class="lead">
      openDRM is free in production for a single organization under the Business Source License 1.1. openDRM Cloud,
      where we run it for you, is coming. Use beyond the grant needs an Enterprise license. None of them charge per
      license, per play or per device.
    </p>
  </section>
</template>

<style scoped>
.pricing-hero {
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding-top: 96px;
  padding-bottom: 56px;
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
  color: var(--color-ink-muted);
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
