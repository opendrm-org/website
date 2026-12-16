<script setup lang="ts">
// Coverage as listed in the product README (not independently tested).
// null = not used on that device ("—"). The hardware column is not built yet.
const rows: { device: string; clearkey: string | null; hls: string | null }[] = [
  { device: 'Chrome, Firefox, Edge', clearkey: 'Software', hls: null },
  { device: 'Android', clearkey: 'Software', hls: null },
  { device: 'Safari, iOS', clearkey: null, hls: 'Software' },
]
const systems = ['clearkey', 'hls'] as const
// Column names, repeated on each cell so phones can show the table as stacked cards.
const labels = { clearkey: 'ClearKey · W3C EME', hls: 'HLS AES-128' } as const
</script>

<template>
  <section class="coverage section">
    <div class="intro">
      <h2 class="h-section title">Where it plays today.</h2>
      <p class="aside">
        Software protection only: the device receives a key it can read. Coverage as listed in the product README, not
        independently tested.
      </p>
    </div>
    <div class="table-wrap">
      <table class="matrix">
        <thead>
          <tr>
            <th scope="col" class="device-col">Device</th>
            <th scope="col">ClearKey · W3C EME</th>
            <th scope="col">HLS AES-128</th>
            <th scope="col">Widevine / FairPlay</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="row in rows" :key="row.device">
            <th scope="row" class="device-col">{{ row.device }}</th>
            <td v-for="s in systems" :key="s" :class="row[s] ? 'yes' : 'no'" :data-label="labels[s]">
              {{ row[s] ? `✔ ${row[s]}` : '—' }}
            </td>
            <td class="no" data-label="Widevine / FairPlay">Planned · phase 3</td>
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

/* Phones: one card per device, each cell labelled with its column name. */
@media (max-width: 640px) {
  .coverage {
    padding-block: 56px;
  }

  .table-wrap {
    overflow-x: visible;
  }

  .matrix,
  .matrix tbody,
  .matrix tr,
  .matrix th,
  .matrix td {
    display: block;
    width: auto;
    min-width: 0;
  }

  .matrix thead {
    display: none;
  }

  .matrix tbody tr {
    padding: 16px 20px;
  }

  .matrix tbody tr + tr {
    border-top: 1px solid var(--color-rule);
  }

  .matrix tbody tr + tr > * {
    border-top: 0;
  }

  .matrix th,
  .matrix td,
  .matrix th:first-child,
  .matrix td:first-child,
  .matrix th:last-child,
  .matrix td:last-child {
    padding: 0;
  }

  .matrix tbody th {
    padding-bottom: 8px;
    font-size: 17px;
    line-height: 22px;
  }

  .matrix td {
    display: flex;
    justify-content: space-between;
    gap: 16px;
    padding-block: 5px;
  }

  .matrix td::before {
    content: attr(data-label);
    color: var(--color-ink-muted);
    font-weight: 400;
  }
}
</style>
