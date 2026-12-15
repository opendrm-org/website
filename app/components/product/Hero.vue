<template>
  <section class="product-hero section">
    <p class="eyebrow">Product</p>
    <h1 class="headline">A DRM license server, in one binary you own.</h1>
    <p class="lead">
      A license server, key store, policy engine and stream limits, with every decision logged as a JSON line. Packaging is
      planned for phase 2, Widevine and FairPlay for phase 3.
    </p>
  </section>
</template>

<style scoped>
.product-hero {
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding-top: 96px;
  padding-bottom: 72px;
  border-bottom: 1px solid var(--color-rule);
}

.headline {
  max-width: 980px;
  color: var(--color-ink);
  font-family: var(--font-display);
  font-size: 88px;
  font-weight: 700;
  letter-spacing: -0.02em;
  line-height: 84px;
}

.lead {
  max-width: 760px;
  color: var(--color-ink);
  font-size: 19px;
  line-height: 29px;
}

@media (max-width: 640px) {
  .headline {
    font-size: 56px;
    line-height: 56px;
  }
}
</style>
