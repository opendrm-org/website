<script setup lang="ts">
// The "Try it" commands from the product README.
const commands = [
  'go build -o bin/opendrm ./cmd/opendrm',
  'cp opendrm.example.json opendrm.json',
  'export OPENDRM_TOKEN_SECRET=$(openssl rand -hex 32)',
  '',
  'bin/opendrm keys create -title ip-c3 -track sd -policy paid-members',
  'bin/opendrm serve',
].join('\n')
</script>

<template>
  <section class="selfhost-hero section">
    <div class="copy">
      <p class="eyebrow">Self-hosting</p>
      <h1 class="headline">Build it from source. Run it on your server.</h1>
      <p class="lead">
        No account with us and no phone-home: the server makes no outbound calls and checks no license key. If we
        disappeared tomorrow, your server would keep answering.
      </p>
    </div>
    <figure class="file">
      <figcaption class="tabs"><span class="tab">terminal</span></figcaption>
      <pre class="screen">{{ commands }}</pre>
    </figure>
  </section>
</template>

<style scoped>
.selfhost-hero {
  display: flex;
  align-items: center;
  gap: 56px;
  padding-top: 96px;
  padding-bottom: 72px;
  border-bottom: 1px solid var(--color-rule);
}

.copy {
  display: flex;
  flex: 1 1 0%;
  flex-direction: column;
  gap: 20px;
  min-width: 0;
}

.headline {
  color: var(--color-ink);
  font-family: var(--font-display);
  font-size: 80px;
  font-weight: 700;
  letter-spacing: -0.02em;
  line-height: 78px;
}

.lead {
  color: var(--color-ink);
  font-size: 18px;
  line-height: 28px;
}

.file {
  display: flex;
  flex-direction: column;
  flex-shrink: 0;
  width: 560px;
  min-width: 0;
  overflow: clip;
  border-radius: 4px;
  background: var(--color-ink);
}

.tabs {
  display: flex;
  background: #1E232A;
}

.tab {
  padding: 10px 16px;
  border-top: 2px solid var(--color-signal);
  background: var(--color-ink);
  color: #FFFFFF;
  font-family: var(--font-mono);
  font-size: 12px;
  line-height: 16px;
}

.screen {
  padding: 20px 24px;
  overflow-x: auto;
  color: #FFFFFF;
  font-family: var(--font-mono);
  font-size: 13px;
  line-height: 22px;
  white-space: pre;
}

@media (max-width: 1200px) {
  .selfhost-hero {
    flex-direction: column;
    align-items: stretch;
  }

  .file {
    width: 100%;
    max-width: 560px;
  }
}

@media (max-width: 640px) {
  .headline {
    font-size: 56px;
    line-height: 56px;
  }
}
</style>
