<template>
  <header class="customers-hero section">
    <p class="eyebrow">Case studies</p>
    <h1 class="customers-hero-title">Teams who stopped paying the toll.</h1>
  </header>
</template>

<style scoped>
.customers-hero {
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding-top: 88px;
  padding-bottom: 56px;
}

.customers-hero-title {
  max-width: 1000px;
  color: var(--color-ink);
  font-family: var(--font-display);
  font-size: 80px;
  font-weight: 700;
  letter-spacing: -0.02em;
  line-height: 78px;
}

@media (max-width: 640px) {
  .customers-hero-title {
    font-size: 56px;
    line-height: 56px;
  }
}
</style>
