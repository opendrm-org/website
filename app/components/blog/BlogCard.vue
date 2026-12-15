<script setup lang="ts">
import { categoryLabels, type BlogPost } from '~/data/blog'

defineProps<{ post: BlogPost }>()
</script>

<template>
  <article class="blog-card">
    <NuxtLink :to="`/blog/${post.slug}`" tabindex="-1" aria-hidden="true">
      <BlogCover :cover="post.cover" class="blog-card-cover" />
    </NuxtLink>
    <p class="blog-card-meta">{{ categoryLabels[post.category] }} · {{ post.readMinutes }} min</p>
    <h3 class="blog-card-title">
      <NuxtLink :to="`/blog/${post.slug}`">{{ post.title }}</NuxtLink>
    </h3>
    <p class="blog-card-excerpt">{{ post.excerpt }}</p>
    <time :datetime="post.date" class="blog-card-date">{{ post.dateLabel }}</time>
  </article>
</template>

<style scoped>
.blog-card {
  display: flex;
  flex: 1 1 0%;
  flex-direction: column;
  gap: 14px;
  min-width: 0;
}

.blog-card-cover {
  height: 200px;
}

.blog-card-meta {
  color: var(--color-ink-muted);
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.06em;
  line-height: 16px;
  text-transform: uppercase;
}

.blog-card-title {
  color: var(--color-ink);
  font-size: 22px;
  font-weight: 700;
  line-height: 28px;
}

.blog-card-title a:hover {
  text-decoration: underline 1px;
  text-underline-offset: 3px;
}

.blog-card-excerpt {
  color: var(--color-ink-muted);
  font-size: 15px;
  line-height: 23px;
}

.blog-card-date {
  color: var(--color-ink-muted);
  font-size: 13px;
  line-height: 16px;
}
</style>
