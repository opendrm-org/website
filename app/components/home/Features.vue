<script setup lang="ts">
const features = [
  {
    title: 'License server',
    body: 'ClearKey licenses for Chrome, Firefox, Edge and Android. HLS AES-128 keys for Safari and iOS. Software protection: the device gets a key it can read.',
  },
  {
    title: 'Your keys, on your server',
    body: 'Each content key is wrapped with AES-256-GCM under a master key file that openDRM creates on first use. Back that file up.',
  },
  {
    title: 'Policies in plain words',
    body: 'Required claims, token age, streams at once across devices, blocked countries. Hardware-only keys are withheld. Every denial is named.',
  },
  {
    title: 'Packager',
    body: 'Planned · phase 2: CMAF cbcs output for HLS and DASH. Today openDRM does not encrypt video.',
  },
  {
    title: 'Stream limits',
    body: 'Each license request renews a stream lease, tracked in memory per process, so limits do not hold across several instances. There is no way to sign a device out.',
  },
  {
    title: 'Forensic watermarking',
    body: 'Planned · phase 5, with offline licenses and leak tracing. Not built yet.',
  },
]
</script>

<template>
  <section class="features section">
    <div class="heading">
      <p class="eyebrow">What phase 1 does, and what comes later</p>
      <h2 class="h-section">Without the invoice.</h2>
    </div>
    <ul class="grid">
      <li v-for="f in features" :key="f.title" class="cell">
        <h3 class="cell-title">{{ f.title }}</h3>
        <p class="cell-body">{{ f.body }}</p>
      </li>
    </ul>
  </section>
</template>

<style scoped>
.features {
  display: flex;
  flex-direction: column;
  gap: 40px;
  padding-block: 96px;
}

.heading {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  border-top: 2px solid var(--color-ink);
}

.cell {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 28px 28px 32px;
  border-left: 1px solid var(--color-rule);
}

.cell:nth-child(3n + 1) {
  padding-left: 0;
  border-left: 0;
}

.cell:nth-child(3n) {
  padding-right: 0;
}

/* Rule between the two rows */
.cell:nth-child(-n + 3) {
  border-bottom: 1px solid var(--color-rule);
}

.cell-title {
  color: var(--color-ink);
  font-size: 19px;
  font-weight: 600;
  line-height: 24px;
}

.cell-body {
  color: var(--color-ink-muted);
  font-size: 15px;
  line-height: 23px;
}

@media (max-width: 960px) {
  .grid {
    grid-template-columns: 1fr;
  }

  .cell,
  .cell:nth-child(3n + 1) {
    padding: 24px 0;
    border-left: 0;
    border-bottom: 1px solid var(--color-rule);
  }
}
</style>
