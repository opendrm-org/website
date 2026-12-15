<script setup lang="ts">
defineProps<{
  prev?: { title: string; to: string }
  next?: { title: string; to: string }
}>()
</script>

<template>
  <nav class="docs-pager" aria-label="Previous and next page">
    <NuxtLink v-if="prev" :to="prev.to" class="side">
      <span class="dir">Previous</span>
      <span class="title">← {{ prev.title }}</span>
    </NuxtLink>
    <span v-else />
    <NuxtLink v-if="next" :to="next.to" class="side end">
      <span class="dir">Next</span>
      <span class="title">{{ next.title }} →</span>
    </NuxtLink>
  </nav>
</template>

<style scoped>
.docs-pager {
  display: flex;
  justify-content: space-between;
  max-width: 828px;
  margin-top: 32px;
  padding-top: 24px;
  border-top: 1px solid var(--color-rule);
}

.side {
  display: flex;
  flex-direction: column;
  gap: 4px;
  text-decoration: none;
}

.side.end {
  align-items: flex-end;
}

.dir {
  color: var(--color-ink-muted);
  font-family: var(--font-sans);
  font-size: 12px;
  line-height: 16px;
}

.title {
  color: var(--color-ink);
  font-family: var(--font-sans);
  font-size: 16px;
  font-weight: 700;
  line-height: 20px;
}

.side:hover .title {
  text-decoration: underline;
  text-decoration-color: var(--color-signal);
  text-decoration-thickness: 2px;
  text-underline-offset: 3px;
}
</style>
