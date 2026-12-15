<script setup lang="ts">
defineProps<{
  facts: { label: string; value: string; strong?: boolean }[]
  problem: string
  plan: { step: string; text: string }[]
  quote: string
  quoteNote: string
}>()
</script>

<template>
  <div class="story-body section">
    <aside class="story-facts" aria-label="At a glance">
      <dl class="story-facts-list">
        <div v-for="f in facts" :key="f.label" class="story-fact">
          <dt class="story-fact-label">{{ f.label }}</dt>
          <dd class="story-fact-value" :class="{ strong: f.strong }">{{ f.value }}</dd>
        </div>
      </dl>
    </aside>

    <div class="story-content">
      <h2 class="story-h2">The problem</h2>
      <p class="story-p">{{ problem }}</p>
      <h2 class="story-h2">The plan</h2>
      <ol class="story-plan">
        <li v-for="row in plan" :key="row.step" class="story-plan-row">
          <span class="story-plan-step">{{ row.step }}</span>
          <span class="story-plan-text">{{ row.text }}</span>
        </li>
      </ol>
      <figure class="story-quote">
        <blockquote class="story-quote-text">
          <p>{{ quote }}</p>
        </blockquote>
        <figcaption class="story-quote-note">{{ quoteNote }}</figcaption>
      </figure>
    </div>
  </div>
</template>

<style scoped>
.story-body {
  display: flex;
  gap: 80px;
  padding-top: 72px;
  padding-bottom: 80px;
}

.story-facts {
  flex-shrink: 0;
  width: 300px;
}

.story-facts-list {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.story-fact {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding-bottom: 16px;
  border-bottom: 1px solid var(--color-rule);
}

.story-fact:last-child {
  padding-bottom: 0;
  border-bottom: 0;
}

.story-fact-label {
  color: var(--color-ink-muted);
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.06em;
  line-height: 16px;
  text-transform: uppercase;
}

.story-fact-value {
  color: var(--color-ink);
  font-size: 15px;
  line-height: 18px;
}

.story-fact-value.strong {
  font-weight: 600;
}

.story-content {
  display: flex;
  flex: 1 1 0%;
  flex-direction: column;
  gap: 22px;
  max-width: 760px;
}

.story-h2 {
  color: var(--color-ink);
  font-family: var(--font-display);
  font-size: 36px;
  font-weight: 700;
  line-height: 44px;
}

.story-p {
  color: var(--color-ink);
  font-size: 18px;
  line-height: 30px;
}

.story-plan {
  display: flex;
  flex-direction: column;
  border-top: 2px solid var(--color-ink);
}

.story-plan-row {
  display: flex;
  gap: 16px;
  padding-block: 16px;
  border-bottom: 1px solid var(--color-rule);
}

.story-plan-row:last-child {
  border-bottom: 0;
}

.story-plan-step {
  flex-shrink: 0;
  width: 110px;
  color: var(--color-ink-muted);
  font-family: var(--font-mono);
  font-size: 13px;
  line-height: 16px;
}

.story-plan-text {
  color: var(--color-ink);
  font-size: 16px;
  line-height: 24px;
}

.story-quote {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 28px 32px;
  background: var(--color-signal);
}

.story-quote-text {
  color: var(--color-ink);
  font-family: var(--font-display);
  font-size: 30px;
  font-weight: 700;
  line-height: 36px;
}

.story-quote-note {
  color: var(--color-ink);
  font-size: 14px;
  font-weight: 600;
  line-height: 18px;
}

@media (max-width: 1100px) {
  .story-body {
    flex-direction: column;
    gap: 48px;
  }

  .story-facts {
    width: auto;
  }
}
</style>
