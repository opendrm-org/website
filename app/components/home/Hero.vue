<script setup lang="ts">
// The build line from the product README's "Try it".
const command = 'go build -o bin/opendrm ./cmd/opendrm'
const { copied, copy } = useCopy()

// A real exchange with POST /v1/license/clearkey. The KID and key are sample values.
const kid = '95nDCInx2uGkiHUf2Zae-Q'
const exchange: { kind: 'cmd' | 'cont' | 'out'; text: string }[] = [
  { kind: 'cmd', text: 'TOKEN=$(bin/opendrm token -user user_1 -title ip-c3 -claim plan=paid)' },
  { kind: 'cmd', text: 'curl -s -X POST localhost:8080/v1/license/clearkey \\' },
  { kind: 'cont', text: '    -H "Authorization: Bearer $TOKEN" \\' },
  { kind: 'cont', text: `    -d '{"kids":["${kid}"],"type":"temporary"}'` },
  { kind: 'out', text: `{"keys":[{"kty":"oct","kid":"${kid}",` },
  { kind: 'out', text: '  "k":"AAAAAAAAAAAAAAAAAAAAAA"}],"type":"temporary"}' },
]

// The same request, refused. Each denial comes back with its reason.
const rows = [
  { name: 'token without plan=paid', reason: 'not_entitled' },
  { name: 'token older than max_token_age', reason: 'token_expired' },
  { name: 'country in blocked_countries', reason: 'geo_blocked' },
  { name: 'one stream over max_streams', reason: 'concurrency' },
]
</script>

<template>
  <section class="hero section">
    <div class="copy">
      <NuxtLink to="/roadmap" class="pill">
        <span class="pill-tag">Phase 1</span>
        <span class="pill-text">ClearKey and HLS AES-128 work today · See the roadmap</span>
      </NuxtLink>
      <h1 class="headline">DRM without<br />the toll.</h1>
      <p class="lead">
        Self-hosted DRM licensing for video.<br />
        Your servers, your keys, no <span class="nowrap">per-viewer</span> fees.
      </p>
      <div class="ctas">
        <NuxtLink to="/self-hosting" class="btn-deploy">Run it yourself</NuxtLink>
        <button type="button" class="cmd" :aria-label="copied ? 'Copied' : 'Copy build command'" @click="copy(command)">
          <span class="prompt">$</span>
          <span class="cmd-text">{{ command }}</span>
          <svg v-if="!copied" width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
            <rect x="5" y="5" width="9" height="9" rx="1" fill="none" stroke="#9AA0A8" stroke-width="1.5" />
            <path d="M11 3V2H2v9h1" fill="none" stroke="#9AA0A8" stroke-width="1.5" />
          </svg>
          <svg v-else width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
            <path d="M3 8.5l3 3 7-7" fill="none" stroke="var(--color-signal)" stroke-width="1.5" />
          </svg>
        </button>
      </div>
      <p class="facts">
        <span>Source-available</span>
        <span class="sep">/</span>
        <span>Self-hosted</span>
        <span class="sep">/</span>
        <span>No vendor holds your keys</span>
      </p>
    </div>

    <div class="demo" aria-hidden="true">
      <div class="chrome">
        <span class="dot" /><span class="dot" /><span class="dot" />
        <span class="url">terminal</span>
      </div>
      <div class="body">
        <div class="head">
          <span class="title">One license request</span>
          <span class="range">sample values</span>
        </div>
        <pre class="exchange"><span v-for="(line, i) in exchange" :key="i" class="line" :class="`line-${line.kind}`"><span v-if="line.kind === 'cmd'" class="ps">$ </span>{{ line.text }}</span></pre>
        <div class="rows">
          <div v-for="row in rows" :key="row.reason" class="row">
            <span class="row-name">{{ row.name }}</span>
            <span class="badge denied">{{ row.reason }}</span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero {
  display: flex;
  align-items: center;
  gap: 56px;
  padding-top: 72px;
  padding-bottom: 88px;
  background: var(--color-ink);
}

.copy {
  display: flex;
  flex: 1 1 0%;
  flex-direction: column;
  gap: 28px;
  min-width: 0;
}

.pill {
  display: flex;
  align-items: center;
  align-self: start;
  gap: 10px;
  padding: 5px 12px 5px 6px;
  border: 1px solid var(--color-dark-border);
  border-radius: 999px;
}

.pill:hover {
  border-color: var(--color-dark-muted);
}

.pill-tag {
  flex-shrink: 0;
  white-space: nowrap;
  padding: 2px 8px;
  border-radius: 999px;
  background: var(--color-signal);
  color: var(--color-ink);
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.06em;
  line-height: 14px;
  text-transform: uppercase;
}

.pill-text {
  color: #FFFFFF;
  font-size: 14px;
  line-height: 18px;
}

.headline {
  color: #FFFFFF;
  font-family: var(--font-display);
  font-size: 112px;
  font-weight: 700;
  letter-spacing: -0.03em;
  line-height: 100px;
}

.lead {
  max-width: 600px;
  color: #C9CDD3;
  font-size: 20px;
  line-height: 30px;
}

.ctas {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
}

.btn-deploy {
  display: flex;
  align-items: center;
  height: 52px;
  padding-inline: 22px;
  border-radius: 2px;
  background: var(--color-signal);
  color: var(--color-ink);
  font-size: 16px;
  font-weight: 700;
  line-height: 20px;
}

.cmd {
  display: flex;
  align-items: center;
  gap: 10px;
  height: 52px;
  padding-inline: 18px;
  border: 1px solid var(--color-dark-border);
  border-radius: 2px;
  background: #1A1E25;
  font-family: var(--font-mono);
  font-size: 14px;
  line-height: 18px;
}

.cmd svg {
  flex-shrink: 0;
}

.cmd:hover {
  border-color: var(--color-dark-muted);
}

.prompt {
  color: var(--color-signal);
}

.cmd-text {
  color: #FFFFFF;
}

.facts {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 22px;
  padding-top: 8px;
  color: var(--color-dark-muted);
  font-family: var(--font-mono);
  font-size: 13px;
  line-height: 16px;
}

.sep {
  color: var(--color-dark-border);
}

/* Terminal preview */
.demo {
  display: flex;
  flex-direction: column;
  flex-shrink: 0;
  width: 560px;
  min-width: 0;
  overflow: clip;
  border: 1px solid var(--color-dark-border);
  border-radius: 6px;
  background: #FFFFFF;
}

.chrome {
  display: flex;
  flex-shrink: 0;
  align-items: center;
  gap: 6px;
  height: 32px;
  padding-inline: 12px;
  background: #E6E7E4;
}

.dot {
  width: 9px;
  height: 9px;
  flex-shrink: 0;
  border-radius: 999px;
  background: #C8CAC6;
}

.url {
  padding-left: 10px;
  color: var(--color-ink-muted);
  font-family: var(--font-mono);
  font-size: 11px;
  line-height: 14px;
}

.body {
  display: flex;
  flex-direction: column;
  gap: 14px;
  padding: 20px;
}

.head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
}

.title {
  color: var(--color-ink);
  font-family: var(--font-display);
  font-size: 26px;
  font-weight: 700;
  line-height: 32px;
}

.range {
  color: var(--color-ink-muted);
  font-family: var(--font-mono);
  font-size: 11px;
  line-height: 14px;
}

.exchange {
  margin: 0;
  padding: 12px 14px;
  overflow-x: auto;
  border-top: 2px solid var(--color-ink);
  background: var(--color-panel);
  color: var(--color-ink);
  font-family: var(--font-mono);
  font-size: 11px;
  line-height: 18px;
  white-space: pre;
}

.line {
  display: block;
}

.ps {
  color: var(--color-ink-muted);
}

.line-out {
  color: var(--color-granted);
  font-weight: 600;
}

.rows {
  display: flex;
  flex-direction: column;
  border-top: 1px solid var(--color-ink);
}

.row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding-block: 9px;
  border-bottom: 1px solid var(--color-rule);
}

.row:last-child {
  border-bottom: 0;
}

.row-name {
  color: var(--color-ink);
  font-family: var(--font-mono);
  font-size: 12px;
  line-height: 16px;
}

.badge {
  padding: 2px 7px;
  border-radius: 2px;
  color: #FFFFFF;
  font-family: var(--font-mono);
  font-size: 10px;
  font-weight: 700;
  line-height: 12px;
}

.badge.denied {
  background: var(--color-denied);
}

@media (max-width: 1200px) {
  .hero {
    flex-direction: column;
    align-items: stretch;
  }

  .demo {
    width: 100%;
    max-width: 560px;
  }
}

@media (max-width: 640px) {
  .hero {
    gap: 40px;
    padding-top: 48px;
    padding-bottom: 56px;
  }

  .copy {
    gap: 24px;
  }

  .headline {
    font-size: 64px;
    line-height: 60px;
  }

  .lead {
    font-size: 18px;
    line-height: 27px;
  }

  .lead br {
    display: none;
  }

  .cmd {
    height: auto;
    min-height: 52px;
    padding-block: 10px;
    text-align: left;
  }

  .facts {
    flex-direction: column;
    align-items: flex-start;
    gap: 8px;
    padding-top: 0;
  }

  .sep {
    display: none;
  }

  .body {
    padding: 16px;
  }

  .row {
    flex-wrap: wrap;
    gap: 4px 12px;
  }
}

@media (max-width: 380px) {
  .headline {
    font-size: 56px;
    line-height: 54px;
  }
}

.nowrap {
  white-space: nowrap;
}
</style>
