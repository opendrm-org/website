<script setup lang="ts">
import { categoryLabels, type BlogPost } from '~/data/blog'

defineProps<{ post: BlogPost }>()
</script>

<template>
  <header class="post-header section">
    <div class="post-header-inner">
      <p class="post-header-crumb">
        <NuxtLink to="/blog" class="post-header-back">← Blog</NuxtLink> · {{ categoryLabels[post.category] }}
      </p>
      <h1 class="post-header-title">{{ post.title }}</h1>
      <p v-if="post.lede" class="post-header-lede">{{ post.lede }}</p>
      <div class="post-header-byline">
        <span class="post-header-avatar" aria-hidden="true">{{ post.author.charAt(0) }}</span>
        <div class="post-header-who">
          <span class="post-header-author">{{ post.author }}</span>
          <span class="post-header-meta">
            <time :datetime="post.date">{{ post.dateLabel }}</time> · {{ post.readMinutes }} min read
          </span>
        </div>
      </div>
    </div>
  </header>
</template>

<style scoped>
.post-header {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding-top: 88px;
  padding-bottom: 48px;
}

.post-header-inner {
  display: flex;
  flex-direction: column;
  gap: 20px;
  width: 760px;
  max-width: 100%;
}

.post-header-crumb {
  color: var(--color-ink-muted);
  font-size: 14px;
  font-weight: 600;
  line-height: 18px;
}

.post-header-back:hover {
  color: var(--color-ink);
}

.post-header-title {
  color: var(--color-ink);
  font-family: var(--font-display);
  font-size: 64px;
  font-weight: 700;
  letter-spacing: -0.02em;
  line-height: 64px;
}

.post-header-lede {
  color: var(--color-ink-muted);
  font-size: 20px;
  line-height: 30px;
}

.post-header-byline {
  display: flex;
  align-items: center;
  gap: 12px;
  padding-top: 8px;
}

.post-header-avatar {
  display: flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border-radius: 999px;
  background: var(--color-signal);
  color: var(--color-ink);
  font-family: var(--font-display);
  font-size: 18px;
  font-weight: 800;
  line-height: 22px;
}

.post-header-who {
  display: flex;
  flex-direction: column;
}

.post-header-author {
  color: var(--color-ink);
  font-size: 15px;
  font-weight: 600;
  line-height: 18px;
}

.post-header-meta {
  color: var(--color-ink-muted);
  font-size: 13px;
  line-height: 16px;
}

@media (max-width: 640px) {
  .post-header-title {
    font-size: 44px;
    line-height: 46px;
  }
}
</style>
