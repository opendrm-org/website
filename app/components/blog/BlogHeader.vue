<template>
  <header class="blog-header section">
    <div class="blog-header-heading">
      <p class="eyebrow">Blog</p>
      <h1 class="blog-header-title">Notes from the gate.</h1>
    </div>
  </header>
</template>

<style scoped>
.blog-header {
  display: flex;
  align-items: end;
  justify-content: space-between;
  gap: 40px;
  padding-top: 88px;
  padding-bottom: 40px;
  border-bottom: 1px solid var(--color-rule);
}

.blog-header-heading {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.blog-header-title {
  color: var(--color-ink);
  font-family: var(--font-display);
  font-size: 80px;
  font-weight: 700;
  letter-spacing: -0.02em;
  line-height: 78px;
}

@media (max-width: 1100px) {
  .blog-header {
    flex-direction: column;
    align-items: flex-start;
  }
}

@media (max-width: 640px) {
  .blog-header-title {
    font-size: 56px;
    line-height: 56px;
  }
}
</style>
