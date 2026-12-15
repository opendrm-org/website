<script setup lang="ts">
// `stopped: false` = not blocked by DRM (muted, no tick).
const threats = [
  { threat: 'Downloading files from the CDN', by: 'Encryption', stopped: true },
  { threat: 'Sharing a login with 20 friends', by: 'Stream limits', stopped: true },
  { threat: 'Browser extensions that rip video', by: 'Hardware DRM', stopped: true },
  { threat: 'Screen recording on phones', by: 'OS blocks it', stopped: true },
  { threat: 'Camera pointed at a screen', by: 'Watermark traces it', stopped: false },
]
</script>

<template>
  <section class="threats section">
    <div class="intro">
      <h2 class="title">What DRM can and can't stop</h2>
      <p class="aside">No DRM stops someone pointing a camera at a screen. Here's an honest view.</p>
    </div>
    <div class="table-wrap">
      <table class="table">
        <thead>
          <tr>
            <th scope="col">Threat</th>
            <th scope="col" class="by-col">Stopped by</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="t in threats" :key="t.threat">
            <th scope="row">{{ t.threat }}</th>
            <td :class="t.stopped ? 'yes' : 'no'">{{ t.stopped ? `✔ ${t.by}` : t.by }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
</template>

<style scoped>
.threats {
  display: flex;
  gap: 56px;
  padding-top: 56px;
  padding-bottom: 80px;
}

.intro {
  display: flex;
  flex-direction: column;
  flex-shrink: 0;
  gap: 12px;
  width: 380px;
}

.title {
  color: var(--color-ink);
  font-family: var(--font-display);
  font-size: 44px;
  font-weight: 700;
  line-height: 46px;
}

.aside {
  color: var(--color-ink-muted);
  font-size: 15px;
  line-height: 23px;
}

.table-wrap {
  flex: 1 1 0%;
  align-self: start;
  min-width: 0;
  overflow-x: auto;
  border: 1px solid var(--color-rule);
}

.table {
  width: 100%;
  min-width: 480px;
  table-layout: fixed;
}

.table th,
.table td {
  padding: 14px 0;
  text-align: left;
  vertical-align: top;
}

.table th:first-child {
  padding-left: 20px;
}

.table td,
.table .by-col {
  padding-right: 20px;
}

/* 160px column + 20px right padding */
.by-col {
  width: 180px;
}

thead th {
  border-bottom: 2px solid var(--color-ink);
  color: var(--color-ink-muted);
  font-size: 12px;
  font-weight: 700;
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
  font-weight: 400;
  line-height: 18px;
}

td {
  font-size: 14px;
  font-weight: 700;
  line-height: 18px;
}

td.yes {
  color: var(--color-granted);
}

td.no {
  color: var(--color-ink-muted);
}

@media (max-width: 1100px) {
  .threats {
    flex-direction: column;
    gap: 32px;
  }

  .intro {
    width: auto;
    max-width: 380px;
  }

  .table-wrap {
    align-self: stretch;
  }
}
</style>
