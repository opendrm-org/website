<script setup lang="ts">
// null = not supported on that device ("—").
const rows: { device: string; widevine: string | null; fairplay: string | null; playready: string | null }[] = [
  { device: 'Chrome, Firefox', widevine: 'Software (L3)', fairplay: null, playready: null },
  { device: 'Edge on Windows', widevine: 'Software (L3)', fairplay: null, playready: 'Hardware · 4K' },
  { device: 'Safari, iPhone, iPad, Apple TV', widevine: null, fairplay: 'Hardware', playready: null },
  { device: 'Android phones, Android TV', widevine: 'Hardware (L1) on most', fairplay: null, playready: null },
  { device: 'Smart TVs · Samsung, LG, Roku', widevine: 'Most models', fairplay: null, playready: 'Most models' },
  { device: 'Xbox', widevine: null, fairplay: null, playready: 'Hardware' },
]
const systems = ['widevine', 'fairplay', 'playready'] as const
</script>

<template>
  <section class="coverage section">
    <div class="intro">
      <h2 class="h-section title">Every screen your viewers own.</h2>
      <p class="aside">One encrypted copy. openDRM answers in whichever DRM the device speaks.</p>
    </div>
    <div class="table-wrap">
      <table class="matrix">
        <thead>
          <tr>
            <th scope="col" class="device-col">Device</th>
            <th scope="col">Widevine · Google</th>
            <th scope="col">FairPlay · Apple</th>
            <th scope="col">PlayReady · Microsoft</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="row in rows" :key="row.device">
            <th scope="row" class="device-col">{{ row.device }}</th>
            <td v-for="s in systems" :key="s" :class="row[s] ? 'yes' : 'no'">
              {{ row[s] ? `✔ ${row[s]}` : '—' }}
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
</template>

<style scoped>
.coverage {
  display: flex;
  flex-direction: column;
  gap: 32px;
  padding-block: 88px;
  background: var(--color-panel);
}

.intro {
  display: flex;
  align-items: end;
  justify-content: space-between;
  gap: 40px;
}

.title {
  max-width: 700px;
}

.aside {
  flex-shrink: 0;
  width: 400px;
  color: var(--color-ink);
  font-size: 16px;
  line-height: 25px;
}

.table-wrap {
  overflow-x: auto;
  border: 1px solid var(--color-rule);
  border-radius: 2px;
  background: var(--color-ground);
}

.matrix {
  width: 100%;
  min-width: 760px;
  table-layout: fixed;
}

.matrix th,
.matrix td {
  padding: 14px 0;
  text-align: left;
  vertical-align: middle;
}

.matrix th:first-child,
.matrix td:first-child {
  padding-left: 24px;
}

.matrix th:last-child,
.matrix td:last-child {
  padding-right: 24px;
}

/* 24px + 300px device column, then three equal columns (the last also carries the 24px right padding) */
thead th {
  width: calc((100% - 348px) / 3);
}

thead th.device-col {
  width: 324px;
}

thead th:last-child {
  width: calc((100% - 348px) / 3 + 24px);
}

thead th {
  border-bottom: 2px solid var(--color-ink);
  color: var(--color-ink-muted);
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.06em;
  line-height: 16px;
  text-transform: uppercase;
}

tbody tr + tr > * {
  border-top: 1px solid var(--color-rule);
}

tbody th {
  color: var(--color-ink);
  font-size: 15px;
  font-weight: 600;
  line-height: 18px;
}

td {
  font-size: 14px;
  line-height: 18px;
}

td.yes {
  color: var(--color-granted);
  font-weight: 600;
}

td.no {
  color: var(--color-ink-muted);
}

@media (max-width: 960px) {
  .intro {
    flex-direction: column;
    align-items: flex-start;
  }

  .aside {
    width: auto;
  }
}
</style>
