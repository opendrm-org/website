<script setup lang="ts">
const tools = ['AWS MediaConvert', 'Bunny', 'Cloudflare', 'Shaka Player', 'ExoPlayer', 'AVPlayer', 'Kubernetes']
</script>

<template>
  <section class="works section" aria-label="Works with your stack">
    <p class="eyebrow label">Works with your stack</p>
    <ul class="tools">
      <li v-for="tool in tools" :key="tool">{{ tool }}</li>
    </ul>
  </section>
</template>

<style scoped>
.works {
  display: flex;
  align-items: center;
  gap: 40px;
  padding-block: 28px;
  border-bottom: 1px solid var(--color-rule);
}

.label {
  flex-shrink: 0;
}

.tools {
  display: flex;
  flex: 1 1 0%;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px 24px;
}

.tools li {
  color: var(--color-ink-muted);
  font-family: var(--font-display);
  font-size: 22px;
  font-weight: 600;
  line-height: 28px;
  white-space: nowrap;
}

@media (max-width: 960px) {
  .works {
    flex-direction: column;
    align-items: flex-start;
    gap: 16px;
  }
}
</style>
