<script setup lang="ts">
const features = [
  { title: 'Multi-DRM license server', body: 'Widevine, FairPlay, PlayReady, ClearKey and HLS-AES from one endpoint.' },
  {
    title: 'Your keys, your KMS',
    body: 'Wrapped by AWS KMS, GCP KMS, Azure Key Vault, Vault or a local key. Export as CPIX any time.',
  },
  {
    title: 'Policies in plain words',
    body: 'Plans, stream limits, devices, countries, HD only on hardware. Test any request before it happens.',
  },
  { title: 'Packager built in', body: 'One CMAF cbcs copy for every device. Or let MediaConvert encrypt through SPEKE.' },
  { title: 'Sessions and devices', body: 'See who is streaming now. Sign out a device or an account in one click.' },
  { title: 'Forensic watermarking', body: 'Trace a leaked copy back to the account. Coming in v0.4.' },
]
</script>

<template>
  <section class="features section">
    <div class="heading">
      <p class="eyebrow">Everything a DRM vendor sells</p>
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
