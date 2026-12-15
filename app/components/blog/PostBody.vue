<script setup lang="ts">
import type { BlogPost } from '~/data/blog'

const props = defineProps<{ post: BlogPost }>()

// "On this page": highlight the section currently in view.
const activeId = ref(props.post.toc?.find((t) => t.id)?.id)
let observer: IntersectionObserver | undefined

onMounted(() => {
  const ids = (props.post.toc ?? []).flatMap((t) => (t.id ? [t.id] : []))
  const targets = ids.map((id) => document.getElementById(id)).filter((el): el is HTMLElement => !!el)
  if (!targets.length) return
  observer = new IntersectionObserver(
    (entries) => {
      const visible = entries.filter((e) => e.isIntersecting)
      if (visible.length) activeId.value = visible[0]!.target.id
    },
    { rootMargin: '0px 0px -70% 0px' },
  )
  targets.forEach((el) => observer!.observe(el))
})

onBeforeUnmount(() => observer?.disconnect())
</script>

<template>
  <div class="post-body section">
    <nav v-if="post.toc" class="post-toc" aria-labelledby="post-toc-title">
      <p id="post-toc-title" class="post-toc-title">On this page</p>
      <ul class="post-toc-list">
        <li v-for="item in post.toc" :key="item.label">
          <a
            v-if="item.id"
            :href="`#${item.id}`"
            class="post-toc-item"
            :class="{ active: activeId === item.id }"
            :aria-current="activeId === item.id ? 'location' : undefined"
          >{{ item.label }}</a>
          <!-- TODO: not in design — section has no body copy, so no anchor target. -->
          <span v-else class="post-toc-item">{{ item.label }}</span>
        </li>
      </ul>
    </nav>
    <div v-else class="post-toc empty" aria-hidden="true" />

    <div class="post-content">
      <template v-if="post.body">
        <template v-for="(block, i) in post.body" :key="i">
          <h2 v-if="block.type === 'heading'" :id="block.id" class="post-h2">{{ block.text }}</h2>
          <p v-else-if="block.type === 'paragraph'" class="post-p">{{ block.text }}</p>
          <blockquote v-else-if="block.type === 'quote'" class="post-quote">
            <p>{{ block.text }}</p>
          </blockquote>
          <div v-else-if="block.type === 'code'" class="post-code">
            <code>
              <span class="post-code-line comment">{{ block.comment }}</span>
              <span v-for="row in block.rows" :key="row.key" class="post-code-line">{{ row.key.padEnd(22) }}<span :class="row.tone">{{ row.value }}</span></span>
            </code>
          </div>
        </template>
      </template>
      <!-- No designed body for this post: show its excerpt only. -->
      <p v-else class="post-p">{{ post.excerpt }}</p>
    </div>

    <div class="post-spacer" aria-hidden="true" />
  </div>
</template>

<style scoped>
.post-body {
  display: flex;
  justify-content: center;
  gap: 64px;
  padding-top: 64px;
  padding-bottom: 80px;
}

.post-toc {
  display: flex;
  flex-direction: column;
  flex-shrink: 0;
  gap: 10px;
  width: 200px;
}

.post-toc-title {
  color: var(--color-ink-muted);
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.06em;
  line-height: 16px;
  text-transform: uppercase;
}

.post-toc-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.post-toc-item {
  display: block;
  padding-left: 12px;
  color: var(--color-ink-muted);
  font-size: 14px;
  line-height: 18px;
}

a.post-toc-item:hover {
  color: var(--color-ink);
}

.post-toc-item.active {
  padding-left: 10px;
  border-left: 2px solid var(--color-signal);
  color: var(--color-ink);
  font-weight: 600;
}

.post-content {
  display: flex;
  flex-direction: column;
  flex-shrink: 0;
  gap: 22px;
  width: 720px;
}

.post-spacer {
  flex-shrink: 0;
  width: 200px;
}

.post-h2 {
  color: var(--color-ink);
  font-family: var(--font-display);
  font-size: 36px;
  font-weight: 700;
  line-height: 44px;
  scroll-margin-top: 96px;
}

.post-p {
  color: var(--color-ink);
  font-size: 18px;
  line-height: 30px;
}

.post-quote {
  padding: 20px 24px;
  border-left: 6px solid var(--color-signal);
  background: var(--color-panel);
  color: var(--color-ink);
  font-family: var(--font-display);
  font-size: 26px;
  font-weight: 700;
  line-height: 32px;
}

.post-code {
  padding: 20px 24px;
  border-radius: 4px;
  background: var(--color-ink);
  overflow-x: auto;
}

.post-code code {
  display: block;
  color: #FFFFFF;
  font-family: var(--font-mono);
  font-size: 14px;
  line-height: 24px;
}

.post-code-line {
  display: block;
  white-space: pre;
  overflow-wrap: normal;
}

.post-code-line.comment {
  color: var(--color-dark-muted);
}

.granted {
  color: #3DD68C;
}

.signal {
  color: var(--color-signal);
}

@media (max-width: 1280px) {
  .post-spacer {
    display: none;
  }
}

@media (max-width: 1100px) {
  .post-body {
    flex-direction: column;
    gap: 40px;
  }

  .post-toc {
    width: auto;
  }

  .post-toc.empty {
    display: none;
  }

  .post-content {
    flex-shrink: 1;
    width: auto;
    max-width: 720px;
  }
}
</style>
