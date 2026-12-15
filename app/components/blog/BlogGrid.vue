<script setup lang="ts">
import type { BlogPost } from '~/data/blog'

const props = defineProps<{ posts: BlogPost[]; showPagination?: boolean }>()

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
    <!-- TODO: not in design — only one page of posts exists, so 2, 3 and "Older posts" have no destination. -->
    <nav v-if="showPagination" class="blog-pagination" aria-label="Pagination">
      <span class="blog-page current" aria-current="page">1</span>
      <span class="blog-page">2</span>
      <span class="blog-page">3</span>
      <span class="blog-page older">Older posts →</span>
    </nav>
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

.blog-pagination {
  display: flex;
  justify-content: center;
  gap: 8px;
  padding-top: 16px;
}

.blog-page {
  flex-shrink: 0;
  padding: 8px 14px;
  border: 1px solid var(--color-rule);
  color: var(--color-ink);
  font-family: var(--font-mono);
  font-size: 14px;
  line-height: 18px;
}

.blog-page.current {
  border-color: var(--color-ink);
  background: var(--color-ink);
  color: #FFFFFF;
}

.blog-page.older {
  font-family: var(--font-sans);
  font-weight: 600;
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
