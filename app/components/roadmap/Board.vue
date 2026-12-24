<script setup lang="ts">
// The five phases from docs/architecture.md in the product repo. Phase 1 is built, plus FairPlay and
// the admin API from later phases (Postgres mode); all of it is unreleased.
type Stage = 'built' | 'planned'

interface Card {
  version?: string
  title: string
  /** The current development version: 2px ink border and ink version label. */
  latest?: boolean
}

const columns: { phase: number; stage: Stage; title: string; cards: Card[] }[] = [
  {
    phase: 1,
    stage: 'built',
    title: 'Phase 1 · built',
    cards: [
      { version: `${VERSION} · unreleased`, title: 'License server: ClearKey licenses and HLS AES-128 keys', latest: true },
      { title: 'Key store, keys wrapped by a local master key' },
      { title: 'Playback tokens, policies, stream limits' },
      { title: 'CLI and Python token helper' },
      { title: 'Postgres mode: tenants, admin API, signed webhooks, daily usage' },
      { title: 'FairPlay Streaming licenses, with your own Apple credentials' },
    ],
  },
  {
    phase: 2,
    stage: 'planned',
    title: 'Phase 2 · planned',
    cards: [
      { title: 'Packaging: opendrm package (CMAF cbcs, HLS and DASH)' },
      { title: 'SPEKE v2 endpoint for AWS MediaConvert' },
    ],
  },
  {
    phase: 3,
    stage: 'planned',
    title: 'Phase 3 · planned',
    cards: [
      { title: 'Widevine backend, once Google issues credentials' },
    ],
  },
  {
    phase: 4,
    stage: 'planned',
    title: 'Phase 4 · planned',
    cards: [
      { title: 'Console (Vue)' },
      { title: 'Persistent license log' },
      { title: 'CDN URL signing' },
    ],
  },
  {
    phase: 5,
    stage: 'planned',
    title: 'Phase 5 · planned',
    cards: [{ title: 'Offline licenses' }, { title: 'Forensic watermarking' }, { title: 'Leak tracing' }],
  },
]
</script>

<template>
  <section class="roadmap-board section" aria-label="Roadmap phases">
    <div v-for="col in columns" :key="col.phase" class="column">
      <div class="column-head">
        <h2 class="column-title">{{ col.title }}</h2>
        <span class="dot" :class="col.stage" aria-hidden="true" />
      </div>
      <ul class="cards">
        <li
          v-for="card in col.cards"
          :key="card.title"
          class="card"
          :class="{ latest: card.latest, dashed: col.stage === 'planned' }"
        >
          <span v-if="card.version" class="version">{{ card.version }}</span>
          <h3 class="card-title">{{ card.title }}</h3>
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
.roadmap-board {
  display: flex;
  gap: 20px;
  padding-bottom: 72px;
}

.column {
  display: flex;
  flex: 1 1 0%;
  flex-direction: column;
  gap: 12px;
  min-width: 0;
  padding: 20px;
  background: var(--color-panel);
}

.column-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.column-title {
  color: var(--color-ink);
  font-size: 15px;
  font-weight: 700;
  line-height: 18px;
}

.dot {
  flex-shrink: 0;
  width: 10px;
  height: 10px;
  border-radius: 999px;
}

.dot.built {
  background: var(--color-granted);
}

.dot.planned {
  border: 2px solid var(--color-ink-muted);
}

.cards {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.card {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 14px;
  border: 1px solid var(--color-rule);
  background: var(--color-ground);
}

.card.latest {
  border: 2px solid var(--color-ink);
}

.card.dashed {
  border-style: dashed;
}

.version {
  color: var(--color-ink-muted);
  font-family: var(--font-mono);
  font-size: 12px;
  line-height: 16px;
}

.latest .version {
  color: var(--color-ink);
}

.card-title {
  color: var(--color-ink);
  font-size: 15px;
  font-weight: 600;
  line-height: 18px;
}

@media (max-width: 1100px) {
  .roadmap-board {
    flex-wrap: wrap;
  }

  .column {
    flex-basis: calc(50% - 10px);
  }
}

@media (max-width: 640px) {
  .column {
    flex-basis: 100%;
  }
}
</style>
