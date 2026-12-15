<script setup lang="ts">
const command = `docker run ${DOCKER_IMAGE}`
const { copied, copy } = useCopy()

const rows = [
  { name: 'widevine', status: 'Live', tone: 'granted' },
  { name: 'fairplay', status: 'Live', tone: 'granted' },
  { name: 'playready', status: 'Testing', tone: 'signal' },
  { name: '14:02 · user_8812 · 3rd device', status: 'Denied', tone: 'denied' },
]
</script>

<template>
  <section class="hero section">
    <div class="copy">
      <NuxtLink to="/roadmap#changelog" class="pill">
        <span class="pill-tag">New</span>
        <span class="pill-text">PlayReady support lands in v0.3 · Read the changelog</span>
      </NuxtLink>
      <h1 class="headline">DRM without<br />the toll.</h1>
      <p class="lead">
        The source-available license server, key store and packager for Widevine, FairPlay and PlayReady. Run it on
        your own servers. Pay nobody per device, per license or per viewer.
      </p>
      <div class="ctas">
        <NuxtLink to="/self-hosting" class="btn-deploy">Deploy in 5 minutes</NuxtLink>
        <button type="button" class="cmd" :aria-label="copied ? 'Copied' : 'Copy docker command'" @click="copy(command)">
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
        <span>Your keys never leave you</span>
      </p>
    </div>

    <div class="console" aria-hidden="true">
      <div class="chrome">
        <span class="dot" /><span class="dot" /><span class="dot" />
        <span class="url">drm.yourdomain.com</span>
      </div>
      <div class="body">
        <div class="head">
          <span class="title">Overview</span>
          <span class="range">last 24 h</span>
        </div>
        <div class="stats">
          <div class="stat">
            <span class="stat-label">Licenses</span>
            <span class="stat-value">48,213</span>
          </div>
          <div class="stat ruled">
            <span class="stat-label">Streams</span>
            <span class="stat-value">3,412</span>
          </div>
          <div class="stat highlight">
            <span class="stat-label">Per license</span>
            <span class="stat-value">₹0</span>
          </div>
        </div>
        <div class="rows">
          <div v-for="row in rows" :key="row.name" class="row">
            <span class="row-name">{{ row.name }}</span>
            <span class="badge" :class="row.tone">{{ row.status }}</span>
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

/* Console preview */
.console {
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

.stats {
  display: flex;
  border-top: 2px solid var(--color-ink);
}

.stat {
  display: flex;
  flex: 1 1 0%;
  flex-direction: column;
  gap: 2px;
  padding: 10px 10px 10px 0;
}

.stat.ruled {
  padding: 10px;
  border-left: 1px solid var(--color-rule);
}

.stat.highlight {
  padding: 10px;
  background: var(--color-signal);
}

.stat-label {
  color: var(--color-ink-muted);
  font-size: 10px;
  font-weight: 600;
  letter-spacing: 0.06em;
  line-height: 12px;
  text-transform: uppercase;
}

.stat-value {
  color: var(--color-ink);
  font-family: var(--font-display);
  font-size: 28px;
  font-weight: 700;
  line-height: 34px;
}

.highlight .stat-label {
  color: var(--color-ink);
  font-weight: 700;
}

.highlight .stat-value {
  font-weight: 800;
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
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.06em;
  line-height: 12px;
  text-transform: uppercase;
}

.badge.granted {
  background: var(--color-granted);
}

.badge.signal {
  background: var(--color-signal);
  color: var(--color-ink);
}

.badge.denied {
  background: var(--color-denied);
}

@media (max-width: 1200px) {
  .hero {
    flex-direction: column;
    align-items: stretch;
  }

  .console {
    width: 100%;
    max-width: 560px;
  }
}

@media (max-width: 640px) {
  .headline {
    font-size: 72px;
    line-height: 68px;
  }
}
</style>
