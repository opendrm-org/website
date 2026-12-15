<script setup lang="ts">
// `good: true` = the answer is a strength (bold green). The openDRM column is always bold.
interface Cell {
  text: string
  good?: boolean
}

const columns = [
  { name: 'openDRM', sub: 'Source-available, self-hosted' },
  { name: 'Hosted multi-DRM', sub: 'A SaaS license vendor' },
  { name: 'Build it yourself', sub: 'From the specs, in-house' },
]

const rows: { label: string; cells: [Cell, Cell, Cell] }[] = [
  {
    label: 'Price per license',
    cells: [{ text: 'None', good: true }, { text: 'Per license or per device' }, { text: 'None' }],
  },
  {
    label: 'Time to first protected play',
    cells: [{ text: 'An afternoon, after credentials' }, { text: 'An afternoon' }, { text: 'Months' }],
  },
  {
    label: 'Who holds the content keys',
    cells: [{ text: 'You, in your KMS', good: true }, { text: 'The vendor' }, { text: 'You' }],
  },
  {
    label: 'Viewer data leaves your cloud',
    cells: [{ text: 'Never', good: true }, { text: 'On every license request' }, { text: 'Never' }],
  },
  {
    label: 'Widevine, FairPlay, PlayReady',
    cells: [{ text: 'All three, your credentials' }, { text: 'All three, vendor credentials' }, { text: 'One at a time' }],
  },
  {
    label: 'Policies, sessions, revocation',
    cells: [{ text: 'Built in' }, { text: 'Varies by plan' }, { text: 'You write them' }],
  },
  {
    label: 'Who runs the servers',
    cells: [{ text: 'You' }, { text: 'The vendor', good: true }, { text: 'You' }],
  },
  {
    label: 'Support SLA',
    cells: [{ text: 'Community, or paid plan' }, { text: 'Included', good: true }, { text: 'Your team' }],
  },
  {
    label: 'Leave any time',
    cells: [{ text: 'Export keys as CPIX', good: true }, { text: 'Re-encrypt your library' }, { text: '—' }],
  },
]
</script>

<template>
  <div class="compare-wrap boxed">
    <table class="compare-table">
      <thead>
        <tr>
          <td class="label-col" />
          <th v-for="(col, i) in columns" :key="col.name" scope="col" :class="{ ours: i === 0 }">
            <span class="col-name">{{ col.name }}</span>
            <span class="col-sub">{{ col.sub }}</span>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="row in rows" :key="row.label">
          <th scope="row" class="label-col">{{ row.label }}</th>
          <td
            v-for="(cell, i) in row.cells"
            :key="i"
            :class="{ ours: i === 0, strong: i === 0 || cell.good, good: cell.good }"
          >
            {{ cell.text }}
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<style scoped>
.compare-wrap {
  overflow-x: auto;
  border: 1px solid var(--color-rule);
}

.compare-table {
  width: 100%;
  min-width: 860px;
  table-layout: fixed;
}

/* 300px label column, then three equal columns */
.label-col {
  width: 300px;
}

th,
td {
  padding: 18px 24px;
  text-align: left;
  vertical-align: top;
}

/* Column rules between the vendor and build-it-yourself columns */
tr > :nth-child(n + 3) {
  border-left: 1px solid var(--color-rule);
}

thead th,
thead td {
  padding: 24px;
  border-bottom: 2px solid var(--color-ink);
}

thead th {
  vertical-align: top;
}

thead th.ours {
  background: var(--color-signal);
}

.col-name {
  display: block;
  color: var(--color-ink);
  font-family: var(--font-display);
  font-size: 28px;
  font-weight: 700;
  line-height: 34px;
}

.col-sub {
  display: block;
  margin-top: 4px;
  color: var(--color-ink-muted);
  font-size: 13px;
  font-weight: 400;
  line-height: 16px;
}

.ours .col-sub {
  color: var(--color-ink);
}

tbody tr + tr > * {
  border-top: 1px solid var(--color-rule);
}

tbody th,
tbody td {
  /* Design rows are 56px apart (18 + 18 + 18 + 1px rule, plus a 1px inline-box strut in Paper). */
  padding-bottom: 19px;
  color: var(--color-ink);
  font-size: 15px;
  line-height: 18px;
}

tbody th {
  font-weight: 600;
}

tbody td {
  font-weight: 400;
}

tbody td.ours {
  background: #FFFBE6;
}

tbody td.strong {
  font-weight: 700;
}

tbody td.good {
  color: var(--color-granted);
}
</style>
