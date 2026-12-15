<script setup lang="ts">
// `planned` marks a module that is not built yet; its value is the roadmap phase label.
const modules: {
  label: string
  title: string
  body: string
  planned?: string
  endpoints?: string[]
  reasons?: string[]
}[] = [
  {
    label: '01 · License server',
    title: 'Two endpoints, one policy check.',
    body: 'ClearKey licenses (W3C EME) for Chrome, Firefox, Edge and Android, and HLS AES-128 key delivery for Safari and iOS, both behind the same checks. Both are software protection: the device receives a key it can read. Widevine and FairPlay endpoints are planned for phase 3, once credentials from Google and Apple arrive.',
    endpoints: ['POST /v1/license/clearkey', 'GET /v1/hls-key/{kid}', 'GET /healthz'],
  },
  {
    label: '02 · Key store',
    title: 'Envelope encryption, your master key.',
    body: "Every content key is sealed with AES-256-GCM under a master key file on your server (data/master.key, created with 0600 permissions on first use). The key ID is bound in, so a sealed key can't be moved to another ID. Sealed keys live in one JSON file, and keys list never prints a key. Back up the master key: without it, content keys can't be recovered.",
  },
  {
    label: '03 · Packager',
    title: 'One encrypted copy for every screen.',
    planned: 'Planned · phase 2',
    body: 'Not built yet: openDRM does not encrypt video today. Phase 2 adds opendrm package (CMAF with cbcs encryption, HLS and DASH manifests) and a SPEKE v2 endpoint for AWS MediaConvert. Until then, encrypting content with a key openDRM holds needs your own code against the key store.',
  },
  {
    label: '04 · Policy engine',
    title: 'Rules you can read out loud.',
    body: '"Paid plan only, tokens under two minutes old, two streams at once, not in blocked countries." Each policy in opendrm.json sets required claims, a maximum token age, a stream limit and blocked countries (read from a header your CDN sets). Keys created with -hardware are never released to ClearKey or HLS AES-128, so for now nobody receives them. Each denial returns its reason and a message written for viewers.',
    reasons: [
      'invalid_token',
      'token_expired',
      'not_entitled',
      'device_revoked',
      'geo_blocked',
      'security_level',
      'concurrency',
      'unknown_key',
    ],
  },
  {
    label: '05 · Sessions',
    title: 'Stop password sharing politely.',
    body: 'Each granted license starts or renews a lease for that account and device (the device claim in the token), 600 seconds by default. A stream limit caps how many devices one account holds leases on at once. Leases are kept in memory, so limits apply per running instance. Revoked devices are checked on every request, but nothing can revoke a device yet.',
  },
  {
    label: '06 · Console & API',
    title: 'A console for ops, an API for admins.',
    planned: 'Planned · phase 4',
    body: 'Not built yet: phase 4 adds a Vue console, an admin API and a persistent license log. Today you work through the CLI (serve, keys create, keys list, token) and opendrm.json. To sign playback tokens in your backend, the Python helper opendrm-python has playback_token(); it installs from GitHub and is not on PyPI. It is the only SDK so far.',
  },
]
</script>

<template>
  <section class="modules section" aria-label="Modules">
    <ul class="list">
      <li v-for="m in modules" :key="m.label" class="module">
        <div class="head">
          <p class="label">{{ m.label }}</p>
          <p v-if="m.planned" class="planned">{{ m.planned }}</p>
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

/* Same look as the status badges on the DRM support cards. */
.planned {
  align-self: start;
  padding: 4px 8px;
  border-radius: 2px;
  background: var(--color-signal);
  color: var(--color-ink);
  font-size: 12px;
  font-weight: 700;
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
