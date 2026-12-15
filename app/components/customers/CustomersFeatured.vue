<script setup lang="ts">
import { industryLabels, type Customer } from '~/data/customers'

defineProps<{ customer: Customer }>()
</script>

<template>
  <article v-if="customer.featured" class="customers-featured boxed" aria-labelledby="customers-featured-title">
    <div class="customers-featured-story">
      <ul class="customers-featured-tags">
        <li class="customers-tag signal">{{ industryLabels[customer.industry] }}</li>
        <li class="customers-tag">{{ customer.country }}</li>
      </ul>
      <h2 id="customers-featured-title" class="customers-featured-name">{{ customer.name }}</h2>
      <p class="customers-featured-lead">{{ customer.featured.lead }}</p>
      <NuxtLink :to="customer.to" class="customers-featured-cta">Read the story</NuxtLink>
    </div>
    <dl class="customers-featured-stats">
      <div v-for="s in customer.featured.stats" :key="s.value" class="customers-featured-stat">
        <dt class="customers-featured-value" :class="{ signal: s.signal }">{{ s.value }}</dt>
        <dd class="customers-featured-label">{{ s.label }}</dd>
      </div>
    </dl>
  </article>
</template>

<style scoped>
.customers-featured {
  display: flex;
  border-radius: 4px;
  background: var(--color-ink);
  overflow: clip;
}

.customers-featured-story {
  display: flex;
  flex: 1 1 0%;
  flex-direction: column;
  gap: 20px;
  padding: 56px;
}

.customers-featured-tags {
  display: flex;
  gap: 8px;
}

.customers-tag {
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

.customers-tag.signal {
  border: 0;
  background: var(--color-signal);
  color: var(--color-ink);
}

.customers-featured-name {
  color: #FFFFFF;
  font-family: var(--font-display);
  font-size: 52px;
  font-weight: 700;
  line-height: 54px;
}

.customers-featured-lead {
  color: #C9CDD3;
  font-size: 18px;
  line-height: 28px;
}

.customers-featured-cta {
  display: flex;
  flex-shrink: 0;
  align-self: start;
  align-items: center;
  height: 48px;
  padding-inline: 20px;
  border-radius: 2px;
  background: var(--color-signal);
  color: var(--color-ink);
  font-size: 15px;
  font-weight: 700;
  line-height: 18px;
}

.customers-featured-stats {
  display: flex;
  flex-direction: column;
  flex-shrink: 0;
  justify-content: center;
  gap: 28px;
  width: 440px;
  padding: 56px;
  border-left: 1px solid var(--color-dark-border);
}

.customers-featured-stat {
  display: flex;
  flex-direction: column;
}

.customers-featured-value {
  color: #FFFFFF;
  font-family: var(--font-display);
  font-size: 52px;
  font-weight: 700;
  line-height: 64px;
}

.customers-featured-value.signal {
  color: var(--color-signal);
}

.customers-featured-label {
  color: var(--color-dark-muted);
  font-size: 14px;
  line-height: 18px;
}

@media (max-width: 1100px) {
  .customers-featured {
    flex-direction: column;
  }

  .customers-featured-story {
    padding: 32px;
  }

  .customers-featured-stats {
    width: auto;
    padding: 32px;
    border-left: 0;
    border-top: 1px solid var(--color-dark-border);
  }
}
</style>
