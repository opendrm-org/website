<script setup lang="ts">
import type { BlogCover } from '~/data/blog'

// Drawn post cover. The parent sets the height. `hero` scales the type up for the
// 420px cover on the post page (designed only for "$0.00": 64px → 180/216).
const props = defineProps<{ cover: BlogCover; hero?: boolean }>()

// On narrow screens the type is capped by the cover width (cqi) so the text never clips:
// the cap assumes about 0.5em per character (0.62em for mono) and keeps ~20% margin.
function fitted(px: number, c: BlogCover) {
  const longest = Math.max(...c.text.split("\n").map((l) => l.length), 1)
  const cap = Math.round(80 / (longest * (c.font === "mono" ? 0.62 : 0.5)))
  return `min(${px}px, ${cap}cqi)`
}

const textStyle = computed(() => {
  const c = props.cover
  if (props.hero && !c.sub) {
    const size = Math.round((c.size * 180) / 64)
    return { color: c.color, fontSize: fitted(size, c), lineHeight: "1.2" }
  }
  return { color: c.color, fontSize: fitted(c.size, c), lineHeight: `${c.lineHeight / c.size}` }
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
  container-type: inline-size;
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
