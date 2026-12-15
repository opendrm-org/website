<script setup lang="ts">
import { customers, industryFilters, industryLabels, storyPrompts, STORY_SUBMIT_TO } from '~/data/customers'

const industry = ref('all')

const shown = computed(() =>
  industry.value === 'all' ? customers : customers.filter((c) => c.industry === industry.value),
)
</script>

<template>
  <section class="customers-stories" aria-labelledby="customers-stories-title">
    <div class="customers-filters section">
      <h2 id="customers-stories-title" class="customers-filters-title">All stories</h2>
      <div class="customers-chips" role="group" aria-label="Filter stories by industry">
        <button
          v-for="f in industryFilters"
          :key="f.value"
          type="button"
          class="customers-chip"
          :class="{ active: industry === f.value }"
          :aria-pressed="industry === f.value"
          @click="industry = f.value"
        >
          {{ f.label }}
        </button>
      </div>
    </div>

    <ul class="customers-grid section">
      <li v-for="c in shown" :key="c.slug" class="customers-card">
        <article class="customers-card-inner">
          <p class="customers-card-meta">{{ industryLabels[c.industry] }} · {{ c.country }}</p>
          <h3 class="customers-card-name">{{ c.name }}</h3>
          <p class="customers-card-body">{{ c.summary }}</p>
          <NuxtLink :to="c.to" class="customers-card-link" :aria-label="`Read the ${c.name} story`">Read →</NuxtLink>
        </article>
      </li>
      <li v-for="(p, i) in storyPrompts" :key="i" class="customers-card prompt">
        <h3 class="customers-card-name">Your story here</h3>
        <p class="customers-card-body">{{ p.body }}</p>
        <NuxtLink :to="STORY_SUBMIT_TO" class="customers-card-link">Share your story →</NuxtLink>
      </li>
    </ul>
  </section>
</template>

<style scoped>
.customers-filters {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  padding-top: 64px;
  padding-bottom: 24px;
}

.customers-filters-title {
  color: var(--color-ink);
  font-family: var(--font-display);
  font-size: 36px;
  font-weight: 700;
  line-height: 44px;
}

.customers-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.customers-chip {
  flex-shrink: 0;
  padding: 8px 14px;
  border: 1px solid var(--color-rule);
  border-radius: 999px;
  color: var(--color-ink);
  font-size: 14px;
  font-weight: 600;
  line-height: 18px;
}

.customers-chip.active {
  border-color: var(--color-ink);
  background: var(--color-ink);
  color: #FFFFFF;
  font-weight: 700;
}

.customers-grid {
  display: flex;
  gap: 24px;
  padding-bottom: 64px;
}

.customers-card {
  display: flex;
  /* Stay a third wide when a filter leaves fewer cards. */
  flex: 0 1 calc((100% - 48px) / 3);
  flex-direction: column;
  min-width: 0;
  border: 2px solid var(--color-ink);
  border-radius: 2px;
}

.customers-card-inner,
.customers-card.prompt {
  display: flex;
  flex-direction: column;
  gap: 14px;
  padding: 28px;
}

.customers-card.prompt {
  align-items: start;
  justify-content: center;
  border: 2px dashed var(--color-rule);
}

.customers-card-meta {
  color: var(--color-ink-muted);
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.06em;
  line-height: 16px;
  text-transform: uppercase;
}

.customers-card-name {
  color: var(--color-ink);
  font-family: var(--font-display);
  font-size: 30px;
  font-weight: 700;
  line-height: 36px;
}

.prompt .customers-card-name {
  color: var(--color-ink-muted);
}

.customers-card-body {
  color: var(--color-ink-muted);
  font-size: 15px;
  line-height: 23px;
}

.customers-card-link {
  align-self: start;
  color: var(--color-ink);
  font-size: 15px;
  font-weight: 600;
  line-height: 18px;
  text-decoration: underline 1px;
  text-underline-position: from-font;
}

@media (max-width: 960px) {
  .customers-filters {
    flex-direction: column;
    align-items: flex-start;
  }

  .customers-grid {
    flex-direction: column;
  }

  .customers-card {
    flex: none;
  }
}
</style>
