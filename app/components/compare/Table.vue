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
    cells: [{ text: 'None', good: true }, { text: 'Often per license or per device' }, { text: 'None' }],
  },
  {
    label: 'Getting to a protected play',
    cells: [
      { text: 'Build from source; a test license takes a few commands. No packager yet: encrypting video with an openDRM-held key needs your own code' },
      { text: 'Depends on the vendor' },
      { text: 'Depends on your team' },
    ],
  },
  {
    label: 'Who holds the content keys',
    cells: [{ text: 'You, wrapped by a local master key file', good: true }, { text: 'Usually the vendor' }, { text: 'You' }],
  },
  {
    label: 'Where license requests go',
    cells: [{ text: 'Your server', good: true }, { text: "The vendor's servers" }, { text: 'Your server' }],
  },
  {
    label: 'DRM systems',
    cells: [
      { text: 'ClearKey and HLS AES-128 today (software only). Widevine and FairPlay planned · phase 3' },
      { text: 'Varies by vendor' },
      { text: 'Whatever you implement' },
    ],
  },
  {
    label: 'Policies and stream limits',
    cells: [
      { text: 'Built in: required claims, token age, streams at once, blocked countries. No device revocation yet' },
      { text: 'Varies by vendor' },
      { text: 'You write them' },
    ],
  },
  {
    label: 'Who runs the servers',
    cells: [{ text: 'You' }, { text: 'The vendor', good: true }, { text: 'You' }],
  },
  {
    label: 'Support',
    cells: [{ text: 'GitHub issues. No paid support or SLA' }, { text: 'Depends on the contract' }, { text: 'Your team' }],
  },
  {
    label: 'Taking your keys elsewhere',
    cells: [{ text: 'No key export yet' }, { text: 'Depends on the vendor' }, { text: 'Your keys, your format' }],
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
            :data-label="columns[i]!.name"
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

/* Phones: one card per question, each answer labelled with its column name. */
@media (max-width: 760px) {
  .compare-wrap {
    overflow-x: visible;
  }

  .compare-table,
  .compare-table tbody,
  .compare-table tr,
  .compare-table th,
  .compare-table td {
    display: block;
    width: auto;
    min-width: 0;
  }

  .compare-table thead {
    display: none;
  }

  tr > :nth-child(n + 3) {
    border-left: 0;
  }

  tbody tr + tr > * {
    border-top: 0;
  }

  tbody tr + tr {
    border-top: 2px solid var(--color-ink);
  }

  tbody th {
    padding: 16px 16px 10px;
    font-size: 17px;
    line-height: 22px;
  }

  tbody td {
    padding: 10px 16px;
    border-top: 1px solid var(--color-rule);
    line-height: 20px;
  }

  tbody td::before {
    content: attr(data-label);
    display: block;
    margin-bottom: 2px;
    color: var(--color-ink-muted);
    font-size: 13px;
    font-weight: 600;
    line-height: 16px;
  }

  tbody td.ours::before {
    color: var(--color-ink);
  }
}
</style>
