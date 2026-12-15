<script setup lang="ts">
// What a player or backend needs to talk to openDRM today. `soon` rows show plain muted text instead of code.
const sdks: { name: string; body: string; install: string; href?: string; soon?: boolean }[] = [
  {
    name: 'ClearKey players',
    body: 'Any EME player that can send the playback token as an Authorization: Bearer header with its license request.',
    install: 'POST /v1/license/clearkey',
  },
  {
    name: 'HLS AES-128 players',
    body: "Point the EXT-X-KEY URI at openDRM. Players that can't set headers on key requests pass the token as a query parameter.",
    install: 'GET /v1/hls-key/{kid}?token=…',
  },
  {
    name: 'Your backend',
    body: 'Signs the playback token (an HS256 JWT). The Python helper does it in one call; it installs from GitHub, not PyPI.',
    install: 'playback_token(secret, user, title)',
    href: PYTHON_HELPER_URL,
  },
  {
    name: 'Player SDKs',
    body: "None yet: you configure your player's license and key URLs yourself. Browser and device coverage hasn't been tested independently.",
    install: 'Not built',
    soon: true,
  },
]
</script>

<template>
  <section id="platforms" class="platforms section">
    <h2 class="title">Players and tokens</h2>
    <ul class="list">
      <li v-for="sdk in sdks" :key="sdk.name" class="sdk">
        <h3 class="name">{{ sdk.name }}</h3>
        <p class="body">{{ sdk.body }}</p>
        <p v-if="sdk.soon" class="install soon">{{ sdk.install }}</p>
        <a v-else-if="sdk.href" :href="sdk.href" class="install"><code>{{ sdk.install }}</code></a>
        <code v-else class="install">{{ sdk.install }}</code>
      </li>
    </ul>
  </section>
</template>

<style scoped>
.platforms {
  display: flex;
  flex-direction: column;
  gap: 28px;
  padding-top: 88px;
  padding-bottom: 96px;
}

.title {
  color: var(--color-ink);
  font-family: var(--font-display);
  font-size: 44px;
  font-weight: 700;
  line-height: 46px;
}

.list {
  display: flex;
  border-top: 2px solid var(--color-ink);
}

.sdk {
  display: flex;
  flex: 1 1 0%;
  flex-direction: column;
  gap: 8px;
  min-width: 0;
  padding: 24px;
  border-left: 1px solid var(--color-rule);
}

.sdk:first-child {
  padding-left: 0;
  border-left: 0;
}

.sdk:last-child {
  padding-right: 0;
}

.name {
  color: var(--color-ink);
  font-size: 17px;
  font-weight: 700;
  line-height: 22px;
}

.body {
  color: var(--color-ink-muted);
  font-size: 14px;
  line-height: 21px;
}

.install {
  color: var(--color-ink);
  font-family: var(--font-mono);
  font-size: 12px;
  line-height: 16px;
}

a.install {
  text-decoration: underline 1px;
  text-underline-position: from-font;
}

.install.soon {
  color: var(--color-ink-muted);
}

@media (max-width: 960px) {
  .list {
    flex-direction: column;
  }

  .sdk,
  .sdk:first-child {
    padding: 24px 0;
    border-left: 0;
    border-bottom: 1px solid var(--color-rule);
  }
}
</style>
