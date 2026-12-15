<script setup lang="ts">
const discussionsUrl = `${GITHUB_REPO}/discussions`
</script>

<template>
  <section class="roadmap-hero section">
    <div class="heading">
      <p class="eyebrow">Roadmap</p>
      <h1 class="title">What's shipped. What's next.</h1>
    </div>
    <a :href="discussionsUrl" class="vote" target="_blank" rel="noopener">Vote on GitHub Discussions →</a>
  </section>
</template>

<style scoped>
.roadmap-hero {
  display: flex;
  align-items: end;
  justify-content: space-between;
  gap: 40px;
  padding-top: 96px;
  padding-bottom: 56px;
}

.heading {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.title {
  color: var(--color-ink);
  font-family: var(--font-display);
  font-size: 80px;
  font-weight: 700;
  letter-spacing: -0.02em;
  line-height: 78px;
}

.vote {
  flex-shrink: 0;
  color: var(--color-ink);
  font-size: 15px;
  font-weight: 600;
  line-height: 18px;
  text-decoration: underline 1px;
  text-underline-position: from-font;
}

@media (max-width: 960px) {
  .roadmap-hero {
    flex-direction: column;
    align-items: flex-start;
  }

  .title {
    font-size: 56px;
    line-height: 56px;
  }
}
</style>
