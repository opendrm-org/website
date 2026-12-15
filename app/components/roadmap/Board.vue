<script setup lang="ts">
type Stage = 'shipped' | 'building' | 'next' | 'exploring'

interface Card {
  version?: string
  title: string
  /** The current release: 2px ink border and ink version label. */
  latest?: boolean
}

const columns: { stage: Stage; title: string; cards: Card[] }[] = [
  {
    stage: 'shipped',
    title: 'Shipped',
    cards: [
      { version: 'v0.1', title: 'ClearKey, HLS-AES, tokens, policies, sessions' },
      { version: 'v0.2', title: 'Widevine and FairPlay, console, packager' },
      { version: 'v0.3 · latest', title: 'PlayReady, KMS integrations, SPEKE v2', latest: true },
    ],
  },
  {
    stage: 'building',
    title: 'Building now',
    cards: [
      { version: 'v0.4', title: 'Forensic watermarking' },
      { version: 'v0.4', title: 'Smart TV samples: Tizen, webOS' },
      { version: 'v0.4', title: 'Offline downloads with expiry' },
    ],
  },
  {
    stage: 'next',
    title: 'Next',
    cards: [
      { version: 'v0.5', title: 'Live streams with key rotation' },
      { version: 'v0.5', title: 'Multi-tenant mode for agencies' },
    ],
  },
  {
    stage: 'exploring',
    title: 'Exploring',
    cards: [{ title: 'Terraform provider' }, { title: 'Edge license worker' }],
  },
]
</script>

<template>
  <section class="roadmap-board section" aria-label="Roadmap board">
    <div v-for="col in columns" :key="col.stage" class="column">
      <div class="column-head">
        <h2 class="column-title">{{ col.title }}</h2>
        <span class="dot" :class="col.stage" aria-hidden="true" />
      </div>
      <ul class="cards">
        <li
          v-for="card in col.cards"
          :key="card.title"
          class="card"
          :class="{ latest: card.latest, dashed: col.stage === 'exploring' }"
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

.dot.shipped {
  background: var(--color-granted);
}

.dot.building {
  background: var(--color-signal);
}

.dot.next {
  background: var(--color-ink-muted);
}

.dot.exploring {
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
