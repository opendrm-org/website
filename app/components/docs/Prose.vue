<script setup lang="ts">
// Renders a docs HTML body in the Paper article style. Code blocks get a language bar and a
// Copy button; links to other pages on this site navigate without a full reload.
import { withCodeBars } from '~/data/docs'

const props = defineProps<{ html: string }>()
const rendered = computed(() => withCodeBars(props.html))

function onClick(event: MouseEvent) {
  const target = event.target as HTMLElement

  const copyButton = target.closest<HTMLButtonElement>('[data-copy]')
  if (copyButton) {
    const code = copyButton.closest('.code-block')?.querySelector('pre')?.textContent ?? ''
    navigator.clipboard?.writeText(code).then(() => {
      copyButton.textContent = 'Copied'
      setTimeout(() => (copyButton.textContent = 'Copy'), 1600)
    })
    return
  }

  const link = target.closest<HTMLAnchorElement>('a')
  const href = link?.getAttribute('href')
  if (!link || !href?.startsWith('/') || link.target || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return
  event.preventDefault()
  navigateTo(href)
}
</script>

<template>
  <!-- eslint-disable-next-line vue/no-v-html -- trusted HTML from app/data/docs -->
  <div class="docs-prose" @click="onClick" v-html="rendered" />
</template>

<style scoped>
.docs-prose {
  max-width: 828px;
  color: var(--color-ink);
  font-family: var(--font-sans);
  font-size: 16px;
  line-height: 26px;
}

.docs-prose :deep(> * + *) {
  margin-top: 20px;
}

.docs-prose :deep(h1) {
  font-family: var(--font-display);
  font-size: 52px;
  font-weight: 700;
  letter-spacing: -0.02em;
  line-height: 54px;
}

.docs-prose :deep(.lede) {
  color: var(--color-ink-muted);
  font-size: 18px;
  line-height: 28px;
}

.docs-prose :deep(h2) {
  margin-top: 32px;
  font-family: var(--font-display);
  font-size: 30px;
  font-weight: 700;
  line-height: 36px;
  scroll-margin-top: 24px;
}

.docs-prose :deep(h3) {
  margin-top: 28px;
  font-family: var(--font-display);
  font-size: 22px;
  font-weight: 700;
  line-height: 28px;
  scroll-margin-top: 24px;
}

.docs-prose :deep(h2 + *),
.docs-prose :deep(h3 + *) {
  margin-top: 12px;
}

.docs-prose :deep(h2 code),
.docs-prose :deep(h3 code) {
  font-size: 0.8em;
}

.docs-prose :deep(strong) {
  font-weight: 600;
}

.docs-prose :deep(ul),
.docs-prose :deep(ol) {
  padding-left: 1.25em;
}

.docs-prose :deep(ul) {
  list-style: disc;
}

.docs-prose :deep(ol) {
  list-style: decimal;
}

.docs-prose :deep(li + li) {
  margin-top: 6px;
}

.docs-prose :deep(li::marker) {
  color: var(--color-ink-muted);
}

.docs-prose :deep(a) {
  color: var(--color-ink);
  text-decoration: underline;
  text-decoration-color: var(--color-signal);
  text-decoration-thickness: 2px;
  text-underline-offset: 3px;
}

.docs-prose :deep(a:hover) {
  text-decoration-color: var(--color-ink);
}

.docs-prose :deep(a.src) {
  color: var(--color-ink-muted);
  font-family: var(--font-mono);
  font-size: 12px;
  overflow-wrap: anywhere;
}

.docs-prose :deep(a.src:hover) {
  color: var(--color-ink);
}

.docs-prose :deep(code) {
  padding: 0.05em 0.3em;
  border-radius: 2px;
  background: var(--color-panel);
  font-family: var(--font-mono);
  font-size: 0.875em;
  letter-spacing: -0.02em;
  overflow-wrap: anywhere;
}

/* Callout ("Before you start" in the design) */
.docs-prose :deep(.note) {
  padding: 16px 18px;
  border-left: 4px solid var(--color-signal);
  background: #FFFBE6;
  font-size: 14px;
  line-height: 21px;
}

/* Code block: dark panel with a bar for the language and the Copy button */
.docs-prose :deep(.code-block) {
  overflow: clip;
  border-radius: 4px;
  background: var(--color-ink);
}

.docs-prose :deep(.code-bar) {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 8px 16px;
  background: #1E232A;
}

.docs-prose :deep(.code-lang) {
  color: var(--color-dark-muted);
  font-family: var(--font-mono);
  font-size: 12px;
  line-height: 16px;
}

.docs-prose :deep(.code-copy) {
  padding: 0;
  border: 0;
  background: none;
  color: #FFFFFF;
  font-family: var(--font-sans);
  font-size: 12px;
  font-weight: 600;
  line-height: 16px;
  cursor: pointer;
}

.docs-prose :deep(.code-copy:hover) {
  color: var(--color-signal);
}

.docs-prose :deep(pre) {
  margin: 0;
  padding: 18px 20px;
  overflow-x: auto;
  color: #FFFFFF;
  font-family: var(--font-mono);
  font-size: 14px;
  line-height: 24px;
  tab-size: 2;
}

.docs-prose :deep(pre code) {
  padding: 0;
  background: none;
  color: inherit;
  font-size: inherit;
  letter-spacing: normal;
  overflow-wrap: normal;
  white-space: pre;
}

/* Tables */
.docs-prose :deep(.table-wrap) {
  max-width: 100%;
  overflow-x: auto;
  border: 1px solid var(--color-rule);
  border-radius: 4px;
}

.docs-prose :deep(table) {
  width: 100%;
  border-collapse: collapse;
  font-size: 14px;
  line-height: 21px;
}

.docs-prose :deep(th),
.docs-prose :deep(td) {
  min-width: 10em;
  padding: 10px 16px;
  border-bottom: 1px solid var(--color-rule);
  text-align: left;
  vertical-align: top;
}

.docs-prose :deep(tr:last-child > td) {
  border-bottom: 0;
}

.docs-prose :deep(th) {
  border-bottom: 2px solid var(--color-ink);
  background: var(--color-panel);
  color: var(--color-ink-muted);
  font-family: var(--font-mono);
  font-size: 12px;
  font-weight: 500;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  white-space: nowrap;
}

.docs-prose :deep(td:first-child) {
  font-weight: 500;
}

.docs-prose :deep(td code) {
  white-space: normal;
}

/* Phones: narrower cells so most tables fit; any that still don't scroll inside .table-wrap. */
@media (max-width: 640px) {
  .docs-prose :deep(th),
  .docs-prose :deep(td) {
    min-width: 7em;
    padding: 9px 12px;
  }
}
</style>
