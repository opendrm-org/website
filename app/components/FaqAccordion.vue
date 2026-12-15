<script setup lang="ts">
// Question list with a 2px ink top rule and −/+ toggles.
import type { FaqItem } from '~/utils/site'

// Rows with `a: null` have no answer copy in the design; they render collapsed and cannot be opened.

const props = withDefaults(defineProps<{ items: FaqItem[]; answerWidth?: string }>(), { answerWidth: '720px' })

// Rows that have an answer start open, as in the design; reset whenever the list changes.
const initiallyOpen = () => new Set(props.items.flatMap((item, i) => (item.a ? [i] : [])))
const open = ref(initiallyOpen())
watch(
  () => props.items,
  () => (open.value = initiallyOpen()),
)

function toggle(i: number) {
  const next = new Set(open.value)
  if (next.has(i)) next.delete(i)
  else next.add(i)
  open.value = next
}

const uid = useId()
</script>

<template>
  <div class="faq">
    <div v-for="(item, i) in items" :key="item.q" class="item">
      <h3 class="q-wrap">
        <button
          v-if="item.a"
          type="button"
          class="q"
          :aria-expanded="open.has(i)"
          :aria-controls="`${uid}-${i}`"
          @click="toggle(i)"
        >
          <span>{{ item.q }}</span>
          <span class="sign" aria-hidden="true">{{ open.has(i) ? '−' : '+' }}</span>
        </button>
        <span v-else class="q">
          <span>{{ item.q }}</span>
          <span class="sign" aria-hidden="true">+</span>
        </span>
      </h3>
      <p v-if="item.a" v-show="open.has(i)" :id="`${uid}-${i}`" class="a" :style="{ maxWidth: answerWidth }">
        {{ item.a }}
      </p>
    </div>
  </div>
</template>

<style scoped>
.faq {
  display: flex;
  flex-direction: column;
  border-top: 2px solid var(--color-ink);
}

.item {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding-block: 22px;
  border-bottom: 1px solid var(--color-rule);
}

.q {
  display: flex;
  justify-content: space-between;
  gap: 24px;
  width: 100%;
  color: var(--color-ink);
  font-size: 19px;
  font-weight: 600;
  line-height: 24px;
}

.sign {
  flex-shrink: 0;
  font-family: var(--font-display);
  font-size: 24px;
  font-weight: 400;
  line-height: 30px;
}

.a {
  color: var(--color-ink-muted);
  font-size: 15px;
  line-height: 23px;
}
</style>
