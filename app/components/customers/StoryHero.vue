<script setup lang="ts">
import type { Stat } from '~/data/customers'

defineProps<{ title: string; tags: string[]; stats: Stat[] }>()
</script>

<template>
  <header class="story-hero section">
    <NuxtLink to="/customers" class="story-hero-back">← Case studies</NuxtLink>
    <ul class="story-hero-tags">
      <li v-for="(tag, i) in tags" :key="tag" class="story-hero-tag" :class="{ signal: i === 0 }">{{ tag }}</li>
    </ul>
    <h1 class="story-hero-title">{{ title }}</h1>
    <dl class="story-hero-stats">
      <div v-for="s in stats" :key="s.label" class="story-hero-stat">
        <dt class="story-hero-value" :class="{ signal: s.signal }">{{ s.value }}</dt>
        <dd class="story-hero-label">{{ s.label }}</dd>
      </div>
    </dl>
  </header>
</template>

<style scoped>
.story-hero {
  display: flex;
  flex-direction: column;
  gap: 24px;
  padding-top: 80px;
  padding-bottom: 56px;
  background: var(--color-ink);
}

.story-hero-back {
  align-self: start;
  color: var(--color-dark-muted);
  font-size: 14px;
  font-weight: 600;
  line-height: 18px;
}

.story-hero-back:hover {
  color: #FFFFFF;
}

.story-hero-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.story-hero-tag {
  flex-shrink: 0;
  padding: 4px 8px;
  border: 1px solid var(--color-dark-border);
  border-radius: 2px;
  color: #C9CDD3;
  font-size: 12px;
  font-weight: 700;
  line-height: 16px;
  text-transform: uppercase;
}

.story-hero-tag.signal {
  border: 0;
  background: var(--color-signal);
  color: var(--color-ink);
}

.story-hero-title {
  max-width: 1100px;
  color: #FFFFFF;
  font-family: var(--font-display);
  font-size: 72px;
  font-weight: 700;
  letter-spacing: -0.02em;
  line-height: 72px;
}

.story-hero-stats {
  display: flex;
  margin-top: 24px;
  border-top: 1px solid var(--color-dark-border);
}

.story-hero-stat {
  display: flex;
  flex: 1 1 0%;
  flex-direction: column;
  gap: 2px;
  padding: 24px 24px 0;
  border-left: 1px solid var(--color-dark-border);
}

.story-hero-stat:first-child {
  padding-left: 0;
  border-left: 0;
}

.story-hero-stat:last-child {
  padding-right: 0;
}

.story-hero-value {
  color: #FFFFFF;
  font-family: var(--font-display);
  font-size: 48px;
  font-weight: 700;
  line-height: 58px;
}

.story-hero-value.signal {
  color: var(--color-signal);
}

.story-hero-label {
  color: var(--color-dark-muted);
  font-size: 14px;
  line-height: 18px;
}

@media (max-width: 960px) {
  .story-hero-title {
    font-size: 48px;
    line-height: 50px;
  }

  .story-hero-stats {
    display: grid;
    grid-template-columns: 1fr 1fr;
  }

  .story-hero-stat,
  .story-hero-stat:first-child,
  .story-hero-stat:last-child {
    padding: 24px 0 0;
    border-left: 0;
  }
}
</style>
