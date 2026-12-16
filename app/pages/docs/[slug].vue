<script setup lang="ts">
import { findDoc, headingsOf, neighbours } from '~/data/docs'

definePageMeta({ layout: 'docs' })

const route = useRoute()
const slug = computed(() => String(route.params.slug))
const page = computed(() => findDoc(slug.value))

if (!page.value) {
  throw createError({ statusCode: 404, statusMessage: 'Page not found', fatal: true })
}

const headings = computed(() => headingsOf(page.value!.html))
const pager = computed(() => neighbours(slug.value))
const editUrl = computed(() => `https://github.com/opendrm-org/website/blob/main/app/data/docs/${page.value!.file}`)

useHead(() => ({
  title: page.value!.title,
  meta: [{ name: 'description', content: page.value!.description }],
}))
</script>

<template>
  <div class="docs-body">
    <DocsSidebar />
    <main class="article">
      <p class="crumb">{{ page!.group }} / {{ page!.title }}</p>
      <DocsProse :html="page!.html" />
      <DocsPager :prev="pager.prev" :next="pager.next" />
    </main>
    <DocsToc :headings="headings" :edit-url="editUrl" />
  </div>
</template>

<style scoped>
.docs-body {
  display: flex;
}

.article {
  flex: 1 1 0%;
  min-width: 0;
  padding: 40px 56px 80px;
}

@media (max-width: 860px) {
  .docs-body {
    flex-direction: column;
  }

  .article {
    padding: 28px 20px 56px;
  }
}

.crumb {
  margin-bottom: 20px;
  color: var(--color-ink-muted);
  font-family: var(--font-sans);
  font-size: 13px;
  line-height: 16px;
}
</style>
