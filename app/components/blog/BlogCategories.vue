<script setup lang="ts">
import { blogCategories } from '~/data/blog'

const model = defineModel<string>({ required: true })
</script>

<template>
  <div class="blog-categories section" role="group" aria-label="Filter posts by category">
    <button
      v-for="c in blogCategories"
      :key="c.value"
      type="button"
      class="blog-chip"
      :class="{ active: model === c.value }"
      :aria-pressed="model === c.value"
      @click="model = c.value"
    >
      {{ c.label }}
    </button>
  </div>
</template>

<style scoped>
.blog-categories {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  padding-bottom: 40px;
  border-bottom: 1px solid var(--color-rule);
}

.blog-chip {
  flex-shrink: 0;
  padding: 8px 14px;
  border: 1px solid var(--color-rule);
  border-radius: 999px;
  color: var(--color-ink);
  font-size: 14px;
  font-weight: 600;
  line-height: 18px;
}

.blog-chip.active {
  border-color: var(--color-ink);
  background: var(--color-ink);
  color: #FFFFFF;
  font-weight: 700;
}
</style>
