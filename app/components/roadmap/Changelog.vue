<script setup lang="ts">
type Kind = 'added' | 'changed' | 'fixed'

interface Release {
  version: string
  /** ISO date when the release has one; otherwise `dateLabel` is shown as-is. */
  date?: string
  dateLabel: string
  entries: { kind: Kind; text: string }[]
}

const releases: Release[] = [
  {
    version: 'v0.3.0',
    date: '2026-11-24',
    dateLabel: '24 Nov 2026',
    entries: [
      { kind: 'added', text: 'PlayReady license endpoint with SL3000/SL2000 rules' },
      { kind: 'added', text: 'GCP KMS and Azure Key Vault master keys' },
      { kind: 'changed', text: 'Setup wizard now tests each DRM with a real device before go-live' },
      { kind: 'fixed', text: 'Concurrency leases released on player close in Safari' },
    ],
  },
  {
    version: 'v0.2.0',
    dateLabel: 'Release date TBD',
    entries: [
      { kind: 'added', text: 'Widevine and FairPlay license endpoints' },
      { kind: 'added', text: 'Web console and CMAF packager' },
    ],
  },
]
</script>

<template>
  <section id="changelog" class="roadmap-changelog section">
    <h2 class="title">Changelog</h2>
    <ol class="releases">
      <li v-for="release in releases" :key="release.version" class="release">
        <div class="meta">
          <h3 class="version">{{ release.version }}</h3>
          <time v-if="release.date" :datetime="release.date" class="date">{{ release.dateLabel }}</time>
          <span v-else class="date">{{ release.dateLabel }}</span>
        </div>
        <ul class="entries">
          <li v-for="entry in release.entries" :key="entry.text" class="entry">
            <span class="badge" :class="entry.kind">{{ entry.kind }}</span>
            <span class="text">{{ entry.text }}</span>
          </li>
        </ul>
      </li>
    </ol>
  </section>
</template>

<style scoped>
.roadmap-changelog {
  display: flex;
  flex-direction: column;
  padding-bottom: 96px;
}

.title {
  padding-bottom: 24px;
  color: var(--color-ink);
  font-family: var(--font-display);
  font-size: 44px;
  font-weight: 700;
  line-height: 54px;
}

.release {
  display: flex;
  gap: 48px;
  padding-block: 32px;
  border-top: 1px solid var(--color-rule);
}

.release:first-child {
  border-top: 2px solid var(--color-ink);
}

.meta {
  display: flex;
  flex-direction: column;
  flex-shrink: 0;
  gap: 6px;
  width: 200px;
}

.version {
  color: var(--color-ink);
  font-family: var(--font-display);
  font-size: 32px;
  font-weight: 700;
  line-height: 40px;
}

.date {
  color: var(--color-ink-muted);
  font-family: var(--font-mono);
  font-size: 13px;
  line-height: 16px;
}

.entries {
  display: flex;
  flex: 1 1 0%;
  flex-direction: column;
  gap: 10px;
  min-width: 0;
}

.entry {
  display: flex;
  gap: 12px;
}

.badge {
  flex-shrink: 0;
  align-self: start;
  width: 76px;
  padding-block: 3px;
  border-radius: 2px;
  font-size: 12px;
  font-weight: 700;
  line-height: 16px;
  text-align: center;
  text-transform: uppercase;
}

.badge.added {
  background: var(--color-granted);
  color: #FFFFFF;
}

.badge.changed {
  background: var(--color-signal);
  color: var(--color-ink);
}

.badge.fixed {
  background: var(--color-ink);
  color: #FFFFFF;
}

.text {
  color: var(--color-ink);
  font-size: 15px;
  line-height: 18px;
}

@media (max-width: 960px) {
  .release {
    flex-direction: column;
    gap: 20px;
  }

  .meta {
    width: auto;
  }
}
</style>
