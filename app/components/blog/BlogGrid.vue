<script setup lang="ts">
import type { BlogPost } from '~/data/blog'

const props = defineProps<{ posts: BlogPost[] }>()

// Rows of three, with a rule between rows as in the design.
const rows = computed(() => {
  const out: BlogPost[][] = []
  for (let i = 0; i < props.posts.length; i += 3) out.push(props.posts.slice(i, i + 3))
  return out
})
</script>

<template>
  <section class="blog-grid section" aria-label="All posts">
    <div v-for="(row, i) in rows" :key="i" class="blog-grid-row">
      <BlogCard v-for="post in row" :key="post.slug" :post="post" />
      <!-- Keep card widths at a third when a row is short. -->
      <div v-for="n in 3 - row.length" :key="`pad-${n}`" class="blog-grid-pad" aria-hidden="true" />
    </div>
  </section>
</template>

<style scoped>
.blog-grid {
  display: flex;
  flex-direction: column;
  padding-bottom: 96px;
}

.blog-grid-row {
  display: flex;
  gap: 40px;
  padding-block: 48px;
}

.blog-grid-row + .blog-grid-row {
  border-top: 1px solid var(--color-rule);
}

.blog-grid-pad {
  flex: 1 1 0%;
}

@media (max-width: 960px) {
  .blog-grid-row {
    flex-direction: column;
  }

  .blog-grid-pad {
    display: none;
  }
}
</style>
