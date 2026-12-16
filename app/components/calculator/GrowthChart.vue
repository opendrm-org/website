<script setup lang="ts">
// Bar chart of the yearly vendor bill vs openDRM at growing audience sizes. Heights are % of the tallest bar.
defineProps<{
  groups: { label: string; vendor: number; ours: number; vendorPct: number; oursPct: number }[]
}>()

// openDRM's bill is a tiny fraction of the vendor's; keep its bar visible (the design draws it at 4–6%).
const MIN_BAR = 4
const height = (pct: number) => (pct > 0 ? `${Math.min(100, Math.max(MIN_BAR, pct))}%` : '0%')
</script>

<template>
  <section class="calc-growth section" aria-labelledby="calc-growth-title">
    <div class="head">
      <h2 id="calc-growth-title" class="title">As your audience grows</h2>
      <ul class="legend" aria-hidden="true">
        <li class="key"><span class="swatch vendor" />Vendor</li>
        <li class="key"><span class="swatch ours" />openDRM</li>
      </ul>
    </div>

    <ul class="bars">
      <li v-for="(g, i) in groups" :key="i" class="group">
        <span class="visually-hidden">
          {{ g.label }}: vendor {{ formatUsd(g.vendor) }} a year, openDRM {{ formatUsd(g.ours) }} a year
        </span>
        <span class="bar vendor" :style="{ height: height(g.vendorPct) }" aria-hidden="true" />
        <span class="bar ours" :style="{ height: height(g.oursPct) }" aria-hidden="true" />
      </li>
    </ul>

    <div class="labels" aria-hidden="true">
      <span v-for="(g, i) in groups" :key="i" class="label">{{ g.label }}</span>
    </div>
  </section>
</template>

<style scoped>
.calc-growth {
  display: flex;
  flex-direction: column;
  gap: 24px;
  padding-top: 80px;
  padding-bottom: 40px;
}

.head {
  display: flex;
  flex-wrap: wrap;
  align-items: end;
  justify-content: space-between;
  gap: 24px;
}

.title {
  color: var(--color-ink);
  font-family: var(--font-display);
  font-size: 40px;
  font-weight: 700;
  line-height: 48px;
}

.legend {
  display: flex;
  gap: 20px;
}

.key {
  display: flex;
  align-items: center;
  gap: 8px;
  color: var(--color-ink);
  font-size: 13px;
  line-height: 16px;
}

.swatch {
  flex-shrink: 0;
  width: 12px;
  height: 12px;
}

.bars {
  display: flex;
  flex-shrink: 0;
  align-items: end;
  gap: 40px;
  height: 280px;
  border-bottom: 2px solid var(--color-ink);
}

.group {
  display: flex;
  flex: 1 1 0%;
  align-items: end;
  gap: 6px;
  height: 100%;
}

.bar {
  flex: 1 1 0%;
  transition: height 0.2s ease;
}

.vendor {
  background: var(--color-denied);
}

.ours {
  background: var(--color-ink);
}

.labels {
  display: flex;
  gap: 40px;
}

.label {
  flex: 1 1 0%;
  color: var(--color-ink-muted);
  font-family: var(--font-mono);
  font-size: 13px;
  line-height: 16px;
  text-align: center;
}

@media (max-width: 720px) {
  .bars,
  .labels {
    gap: 16px;
  }
}
</style>
