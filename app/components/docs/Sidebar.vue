<script setup lang="ts">
import { docNav } from '~/data/docs'

const route = useRoute()
const current = computed(() => route.path.replace(/\/$/, '') || '/docs')
</script>

<template>
  <nav class="docs-sidebar" aria-label="Documentation">
    <div v-for="group in docNav" :key="group.label" class="group">
      <p class="group-label">{{ group.label }}</p>
      <NuxtLink
        v-for="item in group.items"
        :key="item.to"
        :to="item.to"
        class="item"
        :class="{ active: current === item.to }"
        :aria-current="current === item.to ? 'page' : undefined"
      >
        {{ item.title }}
      </NuxtLink>
    </div>
  </nav>
</template>

<style scoped>
.docs-sidebar {
  position: sticky;
  top: 0;
  align-self: flex-start;
  display: flex;
  flex-direction: column;
  flex-shrink: 0;
  gap: 22px;
  width: 280px;
  min-height: calc(100vh - 64px);
  padding: 28px 24px 28px 32px;
  border-right: 1px solid var(--color-rule);
}

.group {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 8px;
}

.group-label {
  color: var(--color-ink-muted);
  font-family: var(--font-sans);
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.06em;
  line-height: 16px;
  text-transform: uppercase;
}

.item {
  color: var(--color-ink);
  font-family: var(--font-sans);
  font-size: 14px;
  line-height: 18px;
  text-decoration: none;
}

.item:hover {
  text-decoration: underline;
  text-decoration-color: var(--color-signal);
  text-decoration-thickness: 2px;
  text-underline-offset: 3px;
}

.item.active {
  margin-left: -10px;
  padding: 6px 10px;
  border-radius: 2px;
  background: var(--color-signal);
  font-weight: 700;
}

.item.active:hover {
  text-decoration: none;
}
</style>
