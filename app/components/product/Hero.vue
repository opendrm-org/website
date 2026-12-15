<template>
  <section class="product-hero section">
    <p class="eyebrow">Product</p>
    <h1 class="headline">The whole DRM stack, in one binary you own.</h1>
    <p class="lead">
      Packaging, keys, licenses, policy, sessions and logs. Each part works alone, so you can adopt one piece at a time.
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
