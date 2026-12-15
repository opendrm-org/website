<script setup lang="ts">
type Status = 'ships' | 'building' | 'planned'

const legend: { status: Status; label: string }[] = [
  { status: 'ships', label: 'Ships today' },
  { status: 'building', label: 'Building' },
  { status: 'planned', label: 'Planned' },
]

const statusLabel = Object.fromEntries(legend.map((l) => [l.status, l.label])) as Record<Status, string>

const stages: { title: string; body: string; status: Status }[] = [
  {
    title: 'Ingest',
    body: 'Pull masters from S3, GCS, a URL or an upload. Checksums and a media report for every file.',
    status: 'planned',
  },
  {
    title: 'Transcode',
    body: 'H.264, HEVC and AV1 ladders on CPU or GPU workers. Per-title ladders so you store less.',
    status: 'planned',
  },
  {
    title: 'Package',
    body: 'One CMAF set for HLS and DASH, encrypted cbcs. SPEKE v2 for MediaConvert users.',
    status: 'building',
  },
  {
    title: 'Protect',
    body: 'The openDRM license server: keys, policies, streams at once, device limits. Free to self-host.',
    status: 'ships',
  },
  {
    title: 'Deliver',
    body: 'Your CDN, with signed URLs. Bunny, CloudFront, Cloudflare and Akamai out of the box.',
    status: 'planned',
  },
  {
    title: 'Play',
    body: 'Player SDKs for web, Android, iOS and Flutter, set up for your license URL already.',
    status: 'building',
  },
  {
    title: 'Measure',
    body: 'Start time, rebuffering and errors per title and device, joined with license denials.',
    status: 'planned',
  },
]
</script>

<template>
  <section id="pipeline" class="pro-pipeline section">
    <div class="head">
      <h2 class="title">The pipeline</h2>
      <ul class="legend" aria-label="Legend">
        <li v-for="item in legend" :key="item.status" class="legend-item">
          <span class="swatch" :class="item.status" aria-hidden="true" />
          <span class="legend-label">{{ item.label }}</span>
        </li>
      </ul>
    </div>
    <!-- The design has no separate modules section: the pipeline stages are the modules (nav: /pro#modules). -->
    <ol id="modules" class="stages">
      <li v-for="(stage, i) in stages" :key="stage.title" class="stage" :class="stage.status">
        <span class="num">{{ String(i + 1).padStart(2, '0') }}</span>
        <h3 class="stage-title">
          {{ stage.title }}<span class="visually-hidden">, {{ statusLabel[stage.status] }}</span>
        </h3>
        <p class="stage-body">{{ stage.body }}</p>
      </li>
    </ol>
  </section>
</template>

<style scoped>
.pro-pipeline {
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding-top: 8px;
  padding-bottom: 72px;
}

.head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 24px;
}

.title {
  color: var(--color-ink);
  font-family: var(--font-display);
  font-size: 28px;
  font-weight: 700;
  line-height: 30px;
}

.legend {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
}

.legend-item {
  display: flex;
  align-items: center;
  gap: 6px;
}

.swatch {
  flex-shrink: 0;
  width: 10px;
  height: 10px;
}

.swatch.ships {
  background: var(--color-granted);
}

.swatch.building {
  background: var(--color-signal);
}

.swatch.planned {
  background: var(--color-ink);
}

.legend-label {
  flex-shrink: 0;
  color: var(--color-ink);
  font-size: 13px;
  line-height: 16px;
  white-space: nowrap;
}

.stages {
  display: grid;
  grid-template-columns: repeat(7, minmax(0, 1fr));
  border: 2px solid var(--color-ink);
}

.stage {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 20px 18px 22px;
  border-top: 6px solid var(--color-ink);
  border-right: 1px solid var(--color-rule);
}

.stage:last-child {
  border-right: 0;
}

.stage.building {
  border-top-color: var(--color-signal);
}

.stage.ships {
  border-top-color: var(--color-granted);
  background: var(--color-signal-soft);
}

.num {
  color: var(--color-ink-muted);
  font-family: var(--font-mono);
  font-size: 12px;
  line-height: 16px;
}

.stage-title {
  color: var(--color-ink);
  font-family: var(--font-display);
  font-size: 26px;
  font-weight: 700;
  line-height: 28px;
  overflow-wrap: normal;
}

.stage-body {
  color: var(--color-ink);
  font-size: 14px;
  line-height: 21px;
}

@media (max-width: 1100px) {
  .stages {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
}

@media (max-width: 640px) {
  .head {
    flex-direction: column;
  }

  .stages {
    grid-template-columns: minmax(0, 1fr);
  }

  .stage {
    border-right: 0;
  }
}
</style>
