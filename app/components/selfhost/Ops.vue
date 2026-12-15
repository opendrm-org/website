<script setup lang="ts">
const items = [
  { title: 'Upgrades', body: 'No releases yet. Pull the latest source and rebuild the binary.' },
  {
    title: 'Backups',
    body: 'Back up data/master.key and data/keys.json together. The keys file is useless without the master key.',
  },
  {
    title: 'Monitoring',
    body: 'Every license decision is a JSON line on stdout, with its reason. GET /healthz for liveness. No metrics endpoint.',
  },
  {
    title: 'Scaling',
    body: 'Stream limits and device revocations are kept in memory per process, so run one instance for now.',
  },
]
</script>

<template>
  <ul class="ops boxed" aria-label="Operations">
    <li v-for="item in items" :key="item.title" class="item">
      <h3 class="item-title">{{ item.title }}</h3>
      <p class="item-body">{{ item.body }}</p>
    </li>
  </ul>
</template>

<style scoped>
.ops {
  display: flex;
  margin-bottom: 96px;
  border: 1px solid var(--color-rule);
}

.item {
  display: flex;
  flex: 1 1 0%;
  flex-direction: column;
  gap: 8px;
  min-width: 0;
  padding: 28px;
}

.item + .item {
  border-left: 1px solid var(--color-rule);
}

.item-title {
  color: var(--color-ink);
  font-size: 17px;
  font-weight: 700;
  line-height: 22px;
}

.item-body {
  color: var(--color-ink-muted);
  font-size: 14px;
  line-height: 21px;
}

@media (max-width: 960px) {
  .ops {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
  }

  .item:nth-child(odd) {
    border-left: 0;
  }

  .item:nth-child(n + 3) {
    border-top: 1px solid var(--color-rule);
  }
}
</style>
