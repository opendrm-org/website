<template>
  <section class="usecases-hero section">
    <p class="eyebrow">Use cases</p>
    <h1 class="headline">Built for anyone who sells video.</h1>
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

@media (max-width: 640px) {
  .headline {
    font-size: 52px;
    line-height: 52px;
  }
}
</style>
