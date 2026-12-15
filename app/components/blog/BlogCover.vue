<script setup lang="ts">
import type { BlogCover } from '~/data/blog'

// Drawn post cover. The parent sets the height. `hero` scales the type up for the
// 420px cover on the post page (designed only for "$0.00": 64px → 180/216).
const props = defineProps<{ cover: BlogCover; hero?: boolean }>()

const textStyle = computed(() => {
  const c = props.cover
  if (props.hero && !c.sub) {
    const size = Math.round((c.size * 180) / 64)
    return { color: c.color, fontSize: `${size}px`, lineHeight: `${Math.round(size * 1.2)}px` }
  }
  return { color: c.color, fontSize: `${c.size}px`, lineHeight: `${c.lineHeight}px` }
})
</script>

<template>
  <div class="blog-cover" :class="{ poster: cover.sub }" :style="{ background: cover.background }" aria-hidden="true">
    <span class="blog-cover-text" :class="cover.font" :style="textStyle">{{ cover.text }}</span>
    <span v-if="cover.sub" class="blog-cover-sub">{{ cover.sub }}</span>
  </div>
</template>

<style scoped>
.blog-cover {
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 2px;
  overflow: hidden;
}

.blog-cover.poster {
  flex-direction: column;
  align-items: flex-start;
  justify-content: flex-end;
  padding: 40px;
}

.blog-cover-text {
  overflow-wrap: normal;
  text-align: center;
}

.blog-cover-text.display {
  font-family: var(--font-display);
  font-weight: 800;
}

.blog-cover-text.mono {
  font-family: var(--font-mono);
}

.blog-cover-sub {
  color: #FFFFFF;
  font-family: var(--font-mono);
  font-size: 16px;
  line-height: 20px;
}
</style>
