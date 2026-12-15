<script setup lang="ts">
// Search text, shared with the FAQ body which filters on it.
const query = defineModel<string>({ default: '' })
</script>

<template>
  <section class="faq-page-hero section">
    <p class="eyebrow">FAQ</p>
    <h1 class="title">Questions, answered straight.</h1>
    <label class="search">
      <span class="visually-hidden">Search questions</span>
      <input v-model="query" type="search" class="search-input" placeholder="Search questions…" />
    </label>
  </section>
</template>

<style scoped>
.faq-page-hero {
  display: flex;
  flex-direction: column;
  gap: 24px;
  padding-top: 96px;
  padding-bottom: 56px;
}

.title {
  color: var(--color-ink);
  font-family: var(--font-display);
  font-size: 80px;
  font-weight: 700;
  letter-spacing: -0.02em;
  line-height: 78px;
}

.search {
  display: flex;
  width: 640px;
  max-width: 100%;
}

.search-input {
  width: 100%;
  height: 52px;
  padding-inline: 18px;
  border: 2px solid var(--color-ink);
  border-radius: 2px;
  appearance: none;
  background: var(--color-ground);
  color: var(--color-ink);
  font-size: 16px;
  line-height: 20px;
}

.search-input::placeholder {
  color: var(--color-ink-muted);
  opacity: 1;
}

.search-input:focus-visible {
  outline-offset: 0;
}

@media (max-width: 960px) {
  .title {
    font-size: 56px;
    line-height: 56px;
  }
}
</style>
