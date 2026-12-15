<script setup lang="ts">
import { categoryLabels, type BlogPost } from '~/data/blog'

defineProps<{ post: BlogPost }>()
</script>

<template>
  <section class="blog-featured section" aria-label="Featured post">
    <article class="blog-featured-article">
      <NuxtLink :to="`/blog/${post.slug}`" class="blog-featured-cover-link" tabindex="-1" aria-hidden="true">
        <BlogCover :cover="post.cover" class="blog-featured-cover" />
      </NuxtLink>
      <div class="blog-featured-text">
        <p class="blog-featured-meta">{{ categoryLabels[post.category] }} · {{ post.readMinutes }} min read</p>
        <h2 class="blog-featured-title">
          <NuxtLink :to="`/blog/${post.slug}`">{{ post.title }}</NuxtLink>
        </h2>
        <p class="blog-featured-excerpt">{{ post.excerpt }}</p>
        <p class="blog-featured-byline">
          {{ post.author }} · <time :datetime="post.date">{{ post.dateLabel }}</time>
        </p>
      </div>
    </article>
  </section>
</template>

<style scoped>
.blog-featured {
  padding-block: 56px;
  border-bottom: 1px solid var(--color-rule);
}

.blog-featured-article {
  display: flex;
  gap: 56px;
}

.blog-featured-cover-link {
  flex-shrink: 0;
  width: 720px;
}

.blog-featured-cover {
  height: 400px;
}

.blog-featured-text {
  display: flex;
  flex: 1 1 0%;
  flex-direction: column;
  justify-content: center;
  gap: 16px;
}

.blog-featured-meta {
  color: var(--color-ink);
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.06em;
  line-height: 16px;
  text-transform: uppercase;
}

.blog-featured-title {
  color: var(--color-ink);
  font-family: var(--font-display);
  font-size: 48px;
  font-weight: 700;
  line-height: 50px;
}

.blog-featured-title a:hover {
  text-decoration: underline 2px;
  text-underline-offset: 4px;
}

.blog-featured-excerpt {
  color: var(--color-ink-muted);
  font-size: 17px;
  line-height: 27px;
}

.blog-featured-byline {
  color: var(--color-ink-muted);
  font-size: 14px;
  line-height: 18px;
}

@media (max-width: 1100px) {
  .blog-featured-article {
    flex-direction: column;
    gap: 32px;
  }

  .blog-featured-cover-link {
    width: 100%;
  }
}

@media (max-width: 640px) {
  .blog-featured-cover {
    height: 280px;
  }
}
</style>
