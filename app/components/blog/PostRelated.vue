<script setup lang="ts">
import type { RelatedLink } from '~/data/blog'

defineProps<{ links: RelatedLink[] }>()
</script>

<template>
  <section class="post-related section" aria-labelledby="post-related-title">
    <h2 id="post-related-title" class="post-related-title">Keep reading</h2>
    <ul class="post-related-list">
      <li v-for="link in links" :key="link.to" class="post-related-item">
        <NuxtLink :to="link.to" class="post-related-link">
          <span class="post-related-eyebrow">{{ link.eyebrow }}</span>
          <h3 class="post-related-name">{{ link.title }}</h3>
        </NuxtLink>
      </li>
    </ul>
  </section>
</template>

<style scoped>
.post-related {
  display: flex;
  flex-direction: column;
  gap: 24px;
  padding-top: 56px;
  padding-bottom: 96px;
  border-top: 1px solid var(--color-rule);
}

.post-related-title {
  color: var(--color-ink);
  font-family: var(--font-display);
  font-size: 32px;
  font-weight: 700;
  line-height: 40px;
}

.post-related-list {
  display: flex;
  gap: 40px;
}

.post-related-item {
  flex: 1 1 0%;
  border-top: 2px solid var(--color-ink);
}

.post-related-link {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding-top: 16px;
}

.post-related-eyebrow {
  color: var(--color-ink-muted);
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.06em;
  line-height: 16px;
  text-transform: uppercase;
}

.post-related-name {
  color: var(--color-ink);
  font-size: 20px;
  font-weight: 700;
  line-height: 24px;
}

.post-related-link:hover .post-related-name {
  text-decoration: underline 1px;
  text-underline-offset: 3px;
}

@media (max-width: 960px) {
  .post-related-list {
    flex-direction: column;
    gap: 24px;
  }
}
</style>
