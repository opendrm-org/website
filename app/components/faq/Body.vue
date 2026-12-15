<script setup lang="ts">
import type { FaqItem } from '~/utils/site'

// Search text from the hero. While it is set, matches from every category are shown.
const query = defineModel<string>('query', { default: '' })

interface Category {
  id: string
  label: string
  items: FaqItem[]
}

// Only "Cost & licensing" is written out in the design. Other categories reuse the
// unanswered questions from the home page FAQ where one fits; the rest are empty.
const categories: Category[] = [
  {
    id: 'cost',
    label: 'Cost & licensing',
    items: [
      {
        q: 'Is openDRM really free?',
        a: 'Yes, for your own organization: free to self-host under the Business Source License, with no usage limits and no per-play fees. Hosting it for others, multiple tenants, SSO and advanced audit need an Enterprise license or openDRM Cloud. Each release becomes Apache-2.0 after four years.',
      },
      {
        q: 'What do Google, Apple and Microsoft charge?',
        a: 'Widevine credentials are free from Google. FairPlay needs an Apple Developer Program membership. PlayReady needs a commercial license from Microsoft.',
      },
      // TODO: not in design (answers for the rows below)
      { q: 'Can I use openDRM in a commercial product?', a: null },
      { q: 'Do I need all three DRMs?', a: null },
      { q: 'What happens if openDRM goes down?', a: null },
      { q: 'Can I move from my current vendor without re-encoding?', a: null },
    ],
  },
  // TODO: not in design (answers; question taken from the home page FAQ)
  { id: 'security', label: 'Security', items: [{ q: 'Can DRM with public source code actually be secure?', a: null }] },
  {
    id: 'credentials',
    label: 'DRM credentials',
    // TODO: not in design (answer; question taken from the home page FAQ)
    items: [{ q: 'How long do Widevine, FairPlay and PlayReady approvals take?', a: null }],
  },
  // TODO: not in design (no questions for this category)
  { id: 'running', label: 'Running it', items: [] },
  // TODO: not in design (no questions for this category)
  { id: 'players', label: 'Players & devices', items: [] },
  // TODO: not in design (answer; question taken from the home page FAQ)
  { id: 'support', label: 'Support', items: [{ q: 'Can I get paid support?', a: null }] },
]

const activeId = ref(categories[0]!.id)

const needle = computed(() => query.value.trim().toLowerCase())

const visibleItems = computed<FaqItem[]>(() => {
  if (!needle.value) return categories.find((c) => c.id === activeId.value)?.items ?? []
  return categories
    .flatMap((c) => c.items)
    .filter((item) => `${item.q} ${item.a ?? ''}`.toLowerCase().includes(needle.value))
})

function select(id: string) {
  activeId.value = id
  query.value = ''
}
</script>

<template>
  <section class="faq-page-body section">
    <nav class="categories" aria-label="FAQ categories">
      <button
        v-for="cat in categories"
        :key="cat.id"
        type="button"
        class="category"
        :class="{ on: !needle && activeId === cat.id }"
        :aria-pressed="!needle && activeId === cat.id"
        @click="select(cat.id)"
      >
        {{ cat.label }}
      </button>
    </nav>
    <!-- Keyed so the accordion's open rows reset whenever the list changes. -->
    <FaqAccordion
      :key="needle ? `q:${needle}` : activeId"
      :items="visibleItems"
      answer-width="760px"
      class="faq-page-list"
    />
  </section>
</template>

<style scoped>
.faq-page-body {
  display: flex;
  align-items: start;
  gap: 64px;
  padding-bottom: 80px;
}

.categories {
  display: flex;
  flex-direction: column;
  flex-shrink: 0;
  gap: 12px;
  width: 240px;
}

.category {
  padding-left: 10px;
  border-left: 3px solid transparent;
  color: var(--color-ink-muted);
  font-size: 15px;
  font-weight: 400;
  line-height: 18px;
}

.category:hover {
  color: var(--color-ink);
}

.category.on {
  border-left-color: var(--color-signal);
  color: var(--color-ink);
  font-weight: 700;
}

.faq-page-list {
  flex: 1 1 0%;
  min-width: 0;
}

@media (max-width: 1100px) {
  .faq-page-body {
    flex-direction: column;
    align-items: stretch;
    gap: 32px;
  }

  .categories {
    flex-direction: row;
    flex-wrap: wrap;
    width: auto;
  }
}
</style>
