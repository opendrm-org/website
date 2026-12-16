<script setup lang="ts">
// "On this page": the article's h2s, with the one being read in bold, and an edit link.
const props = defineProps<{ headings: { id: string; text: string }[]; editUrl: string }>()

const activeId = ref(props.headings[0]?.id)

function update() {
  let current = props.headings[0]?.id
  for (const h of props.headings) {
    const el = document.getElementById(h.id)
    if (el && el.getBoundingClientRect().top < 140) current = h.id
  }
  activeId.value = current
}

onMounted(() => {
  update()
  window.addEventListener('scroll', update, { passive: true })
})
onBeforeUnmount(() => window.removeEventListener('scroll', update))
watch(
  () => props.headings,
  () => nextTick(update),
)
</script>

<template>
  <aside class="docs-toc" aria-label="On this page">
    <template v-if="headings.length">
      <p class="label">On this page</p>
      <a
        v-for="h in headings"
        :key="h.id"
        :href="`#${h.id}`"
        class="entry"
        :class="{ active: h.id === activeId }"
      >
        {{ h.text }}
      </a>
    </template>
    <div class="edit" :class="{ alone: !headings.length }">
      <a :href="editUrl" target="_blank" rel="noopener">Edit this page on GitHub</a>
    </div>
  </aside>
</template>

<style scoped>
.docs-toc {
  position: sticky;
  top: 0;
  align-self: flex-start;
  display: flex;
  flex-direction: column;
  flex-shrink: 0;
  gap: 10px;
  width: 220px;
  padding: 40px 24px;
}

.label {
  color: var(--color-ink-muted);
  font-family: var(--font-sans);
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.06em;
  line-height: 16px;
  text-transform: uppercase;
}

.entry,
.edit a {
  color: var(--color-ink-muted);
  font-family: var(--font-sans);
  font-size: 13px;
  line-height: 16px;
  text-decoration: none;
}

.entry:hover,
.edit a:hover {
  color: var(--color-ink);
}

.entry.active {
  color: var(--color-ink);
  font-weight: 600;
}

.edit {
  padding-top: 14px;
  border-top: 1px solid var(--color-rule);
}

@media (max-width: 1200px) {
  .docs-toc {
    display: none;
  }
}

.edit.alone {
  padding-top: 0;
  border-top: 0;
}
</style>
