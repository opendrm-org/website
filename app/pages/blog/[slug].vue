<script setup lang="ts">
import { findPost, relatedFor } from '~/data/blog'

const route = useRoute()
const post = computed(() => findPost(String(route.params.slug)))

if (!post.value) {
  throw createError({ statusCode: 404, statusMessage: 'Post not found', fatal: true })
}

useHead({ title: () => post.value?.title ?? '' })

const related = computed(() => (post.value ? relatedFor(post.value) : []))
</script>

<template>
  <div v-if="post">
    <article>
      <BlogPostHeader :post="post" />
      <BlogCover :cover="post.cover" hero class="post-cover boxed" />
      <BlogPostBody :post="post" />
    </article>
    <BlogPostRelated :links="related" />
  </div>
</template>

<style scoped>
.post-cover {
  flex-shrink: 0;
  height: 420px;
}

@media (max-width: 640px) {
  .post-cover {
    height: 280px;
  }
}
</style>
