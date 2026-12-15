<script setup lang="ts">
import { posts } from '~/data/blog'

useHead({ title: 'Blog' })

const featured = computed(() => posts.find((p) => p.featured))
const rest = computed(() => posts.filter((p) => p !== featured.value))
</script>

<template>
  <div>
    <BlogHeader />
    <BlogFeatured v-if="featured" :post="featured" />
    <BlogGrid v-if="rest.length" :posts="rest" />
  </div>
</template>
