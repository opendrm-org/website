<template>
  <section class="compare-hero section">
    <p class="eyebrow">Compare</p>
    <h1 class="headline">Three ways to protect video. Pick with eyes open.</h1>
  </section>
</template>

<style scoped>
.compare-hero {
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

@media (max-width: 640px) {
  .headline {
    font-size: 52px;
    line-height: 52px;
  }
}
</style>
