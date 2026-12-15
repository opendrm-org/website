<script setup lang="ts">
const modules: { label: string; title: string; body: string; endpoints?: string[]; reasons?: string[] }[] = [
  {
    label: '01 · License server',
    title: 'Answers every DRM in under 50 ms.',
    body: 'One endpoint per DRM system, all behind the same policy check. Stateless, so you add servers behind a load balancer when traffic grows.',
    endpoints: [
      '/v1/license/widevine',
      '/v1/license/fairplay',
      '/v1/license/playready',
      '/v1/license/clearkey',
      '/v1/hls-key/{kid}',
    ],
  },
  {
    label: '02 · Key store',
    title: 'Envelope encryption, your master key.',
    body: 'Every content key is sealed with AES-256-GCM under a master key held in AWS KMS, GCP KMS, Azure Key Vault, HashiCorp Vault or a local file. Rotate the master key without re-encrypting video.',
  },
  {
    label: '03 · Packager',
    title: 'One encrypted copy for every screen.',
    body: 'Converts HLS or MP4 to CMAF with cbcs encryption and writes HLS and DASH manifests. Already on MediaConvert? Point its SPEKE v2 setting at openDRM instead.',
  },
  {
    label: '04 · Policy engine',
    title: 'Rules you can read out loud.',
    body: '"Premium plan, 2 streams, 1080p only on hardware DRM, India and Nepal." Each denial names its reason, so support can answer viewers in one line.',
    reasons: ['not_entitled', 'geo_blocked', 'security_level', 'concurrency', 'device_revoked'],
  },
  {
    label: '05 · Sessions',
    title: 'Stop password sharing politely.',
    body: 'Short leases track active streams per account. Revoke a lost phone, sign out every device, or cap streams per plan.',
  },
  {
    label: '06 · Console & API',
    title: 'A console for ops. An API for everything.',
    body: 'Everything in the console is an API call too. SDKs for Python, Node and Go sign tokens in one line. Webhooks fire on denials and revocations.',
  },
]
</script>

<template>
  <section class="modules section" aria-label="Modules">
    <ul class="list">
      <li v-for="m in modules" :key="m.label" class="module">
        <div class="head">
          <p class="label">{{ m.label }}</p>
          <h2 class="title">{{ m.title }}</h2>
        </div>
        <div class="detail">
          <p class="body">{{ m.body }}</p>
          <ul v-if="m.endpoints" class="chips">
            <li v-for="e in m.endpoints" :key="e" class="chip">{{ e }}</li>
          </ul>
          <ul v-if="m.reasons" class="chips">
            <li v-for="r in m.reasons" :key="r" class="chip reason">{{ r }}</li>
          </ul>
        </div>
      </li>
    </ul>
  </section>
</template>

<style scoped>
.modules {
  padding-bottom: 96px;
}

.list {
  display: flex;
  flex-direction: column;
  border-bottom: 1px solid var(--color-rule);
}

.module {
  display: flex;
  gap: 56px;
  padding-block: 48px;
  border-top: 1px solid var(--color-rule);
}

.module:first-child {
  border-top: 2px solid var(--color-ink);
}

.head {
  display: flex;
  flex-direction: column;
  flex-shrink: 0;
  gap: 10px;
  width: 360px;
}

.label {
  color: var(--color-ink-muted);
  font-family: var(--font-mono);
  font-size: 13px;
  line-height: 16px;
}

.title {
  color: var(--color-ink);
  font-family: var(--font-display);
  font-size: 36px;
  font-weight: 700;
  line-height: 38px;
}

.detail {
  display: flex;
  flex: 1 1 0%;
  flex-direction: column;
  gap: 12px;
}

.body {
  color: var(--color-ink);
  font-size: 16px;
  line-height: 25px;
}

.chips {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.chip {
  padding: 5px 10px;
  background: var(--color-panel);
  color: var(--color-ink);
  font-family: var(--font-mono);
  font-size: 12px;
  line-height: 16px;
}

.chip.reason {
  border: 1px solid var(--color-denied);
  background: none;
  color: var(--color-denied);
}

@media (max-width: 960px) {
  .module {
    flex-direction: column;
    gap: 20px;
  }

  .head {
    width: auto;
  }
}
</style>
