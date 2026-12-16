<script setup lang="ts">
// Docs home (Paper "docs.open-drm.com — Home"): title band, "Start here" cards, link columns,
// then how a request is handled. The design's search box is left out: there is no search index.
import { DOCS_SOURCE_COMMIT, requestFlowHtml } from '~/data/docs'

definePageMeta({ layout: 'docs' })

useHead({
  title: 'Documentation',
  meta: [
    {
      name: 'description',
      content:
        'Documentation for openDRM phase 1: ClearKey and HLS AES-128 license endpoints, tokens, policies and limitations.',
    },
  ],
})

const commitUrl = `${GITHUB_REPO}/tree/${DOCS_SOURCE_COMMIT}`

const cards = [
  {
    eyebrow: 'Start here',
    title: 'Quickstart',
    body: 'Build the server, create a key, mint a token and request a ClearKey license.',
    to: '/docs/quickstart',
  },
  {
    eyebrow: 'POST /v1/license/clearkey',
    title: 'ClearKey license API',
    body: 'Request, response, every denial reason and real examples.',
    to: '/docs/clearkey-license-api',
  },
  {
    eyebrow: 'GET /v1/hls-key/{kid}',
    title: 'HLS key API',
    body: 'Raw AES-128 keys for HLS playlists on Safari and iOS.',
    to: '/docs/hls-key-api',
  },
  {
    eyebrow: 'HS256 · opendrm.json',
    title: 'Tokens and policies',
    body: 'Token claims, policy fields, server configuration and the CLI.',
    to: '/docs/tokens-and-policies',
  },
]

const columns = [
  {
    title: 'Get started',
    links: [
      { label: 'Quickstart', to: '/docs/quickstart' },
      { label: 'Sign tokens from your backend', to: '/docs/quickstart#python' },
      { label: 'Limitations', to: '/docs/limitations' },
    ],
  },
  {
    title: 'API',
    links: [
      { label: 'ClearKey license API', to: '/docs/clearkey-license-api' },
      { label: 'HLS key API', to: '/docs/hls-key-api' },
      { label: 'Errors', to: '/docs/clearkey-license-api#errors' },
      { label: 'Browser access (CORS)', to: '/docs/clearkey-license-api#cors' },
    ],
  },
  {
    title: 'Configure',
    links: [
      { label: 'Playback tokens', to: '/docs/tokens-and-policies#token' },
      { label: 'Policies', to: '/docs/tokens-and-policies#policies' },
      { label: 'Server configuration', to: '/docs/tokens-and-policies#config' },
      { label: 'CLI', to: '/docs/tokens-and-policies#cli' },
    ],
  },
  {
    title: 'Background',
    links: [
      { label: 'Architecture and phases', to: ARCHITECTURE_URL },
      { label: 'Getting DRM credentials', to: CREDENTIALS_GUIDE_URL },
      { label: 'Reporting a vulnerability', to: '/security#disclosure' },
      { label: 'Source on GitHub', to: GITHUB_REPO },
    ],
  },
]
</script>

<template>
  <main>
    <section class="band">
      <h1>openDRM documentation</h1>
      <p class="lede">
        What the code does at commit
        <a :href="commitUrl" target="_blank" rel="noopener">7237255</a>
        of opendrm-org/opendrm (phase 1, version <span class="nowrap">{{ VERSION }}</span>). Where a statement comes from the source, the page links to
        the file and line.
      </p>
    </section>

    <section class="start">
      <p class="label">Start here</p>
      <div class="cards">
        <NuxtLink v-for="(card, i) in cards" :key="card.to" :to="card.to" class="card" :class="{ primary: i === 0 }">
          <span class="card-eyebrow">{{ card.eyebrow }}</span>
          <span class="title">{{ card.title }}</span>
          <span class="body">{{ card.body }}</span>
        </NuxtLink>
      </div>
    </section>

    <section class="columns">
      <div v-for="col in columns" :key="col.title" class="column">
        <h2>{{ col.title }}</h2>
        <NuxtLink
          v-for="link in col.links"
          :key="link.label"
          :to="link.to"
          :target="link.to.startsWith('http') ? '_blank' : undefined"
          class="column-link"
        >
          {{ link.label }}
        </NuxtLink>
      </div>
    </section>

    <section class="flow">
      <DocsProse :html="requestFlowHtml" />
    </section>
  </main>
</template>

<style scoped>
.band {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 18px;
  padding: 80px 80px 56px;
  border-bottom: 1px solid var(--color-rule);
  background: var(--color-panel);
  text-align: center;
}

h1 {
  color: var(--color-ink);
  font-family: var(--font-display);
  font-size: 64px;
  font-weight: 700;
  letter-spacing: -0.02em;
  line-height: 64px;
}

.lede {
  max-width: 720px;
  color: var(--color-ink-muted);
  font-family: var(--font-sans);
  font-size: 18px;
  line-height: 28px;
}

.nowrap {
  white-space: nowrap;
}

.lede a {
  color: var(--color-ink);
  text-decoration: underline;
  text-decoration-color: var(--color-signal);
  text-decoration-thickness: 2px;
  text-underline-offset: 3px;
}

.start {
  display: flex;
  flex-direction: column;
  gap: 24px;
  padding: 56px 80px 32px;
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

.cards {
  display: flex;
  gap: 20px;
}

.card {
  display: flex;
  flex: 1 1 0%;
  flex-direction: column;
  gap: 10px;
  padding: 24px;
  border: 1px solid var(--color-rule);
  border-radius: 2px;
  text-decoration: none;
}

.card:hover {
  border-color: var(--color-ink);
}

.card.primary {
  border: 2px solid var(--color-ink);
  background: var(--color-signal);
}

.card-eyebrow {
  color: var(--color-ink-muted);
  font-family: var(--font-mono);
  font-size: 13px;
  line-height: 16px;
}

.title {
  color: var(--color-ink);
  font-family: var(--font-sans);
  font-size: 19px;
  font-weight: 700;
  line-height: 24px;
}

.body {
  color: var(--color-ink-muted);
  font-family: var(--font-sans);
  font-size: 14px;
  line-height: 21px;
}

.primary .card-eyebrow,
.primary .body {
  color: var(--color-ink);
}

.columns {
  display: flex;
  gap: 40px;
  padding: 32px 80px 64px;
}

.column {
  display: flex;
  flex: 1 1 0%;
  flex-direction: column;
  align-items: flex-start;
  gap: 10px;
  padding-top: 16px;
  border-top: 2px solid var(--color-ink);
}

.column h2 {
  color: var(--color-ink);
  font-family: var(--font-sans);
  font-size: 17px;
  font-weight: 700;
  line-height: 22px;
}

.column-link {
  color: var(--color-ink-muted);
  font-family: var(--font-sans);
  font-size: 14px;
  line-height: 18px;
  text-decoration: none;
}

.column-link:hover {
  color: var(--color-ink);
  text-decoration: underline;
  text-decoration-color: var(--color-signal);
  text-decoration-thickness: 2px;
  text-underline-offset: 3px;
}

.flow {
  padding: 32px 80px 96px;
  border-top: 1px solid var(--color-rule);
}

.flow :deep(.docs-prose) {
  margin-inline: auto;
}

.flow :deep(h2) {
  margin-top: 0;
}

@media (max-width: 1100px) {
  .cards,
  .columns {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 720px) {
  .band {
    padding: 48px 20px 40px;
  }

  h1 {
    font-size: 44px;
    line-height: 46px;
  }

  .lede {
    font-size: 16px;
    line-height: 25px;
  }

  .start {
    padding: 40px 20px 24px;
  }

  .columns {
    gap: 32px;
    padding: 24px 20px 48px;
  }

  .flow {
    padding: 24px 20px 64px;
  }
}

@media (max-width: 560px) {
  .cards,
  .columns {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
