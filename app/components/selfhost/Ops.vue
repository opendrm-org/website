<script setup lang="ts">
const items = [
  { title: 'Upgrades', body: 'Migrations run on start. The console tells you when a new version is out.' },
  { title: 'Backups', body: 'Back up the database. Keys are useless without your master key.' },
  { title: 'Monitoring', body: 'Prometheus metrics, OpenTelemetry traces and JSON logs.' },
  { title: 'High availability', body: 'Stateless servers behind a load balancer, shared Postgres.' },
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
