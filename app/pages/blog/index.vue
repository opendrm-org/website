<script setup lang="ts">
import { posts } from '~/data/blog'

useHead({ title: 'Blog' })

const category = ref('all')

const filtered = computed(() =>
  category.value === 'all' ? posts : posts.filter((p) => p.category === category.value),
)
const featured = computed(() => filtered.value.find((p) => p.featured))
const rest = computed(() => filtered.value.filter((p) => p !== featured.value))
</script>

<template>
  <div>
    <BlogHeader />
    <BlogCategories v-model="category" />
    <BlogFeatured v-if="featured" :post="featured" />
    <BlogGrid v-if="rest.length" :posts="rest" :show-pagination="category === 'all'" />
  </div>
</template>
