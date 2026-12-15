<template>
  <section class="calc-hero section">
    <p class="eyebrow">Cost calculator</p>
    <h1 class="headline">How much is the toll costing you?</h1>
    <p class="lead">Enter the numbers from your own invoice and your own server bill. The defaults are examples, not any vendor's price.</p>
  </section>
</template>

<style scoped>
.calc-hero {
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding-top: 96px;
  padding-bottom: 56px;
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
  max-width: 760px;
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
