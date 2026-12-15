<script setup lang="ts">
const sdks: { name: string; body: string; install: string; soon?: boolean }[] = [
  { name: 'Web', body: 'Shaka Player, hls.js, Video.js. EME on every modern browser.', install: 'npm i @opendrm/web' },
  { name: 'Android', body: 'ExoPlayer / Media3 with Widevine L1 where the phone has it.', install: 'dev.opendrm:media3' },
  {
    name: 'iOS & tvOS',
    body: 'AVPlayer with AVContentKeySession, offline downloads included.',
    install: 'Swift Package',
  },
  { name: 'React Native', body: 'expo-video and react-native-video config plugins.', install: 'npx expo install' },
  { name: 'Smart TV', body: 'Tizen, webOS and Android TV samples.', install: 'Coming in v0.4', soon: true },
]
</script>

<template>
  <section id="platforms" class="platforms section">
    <h2 class="title">Player SDKs and samples</h2>
    <ul class="list">
      <li v-for="sdk in sdks" :key="sdk.name" class="sdk">
        <h3 class="name">{{ sdk.name }}</h3>
        <p class="body">{{ sdk.body }}</p>
        <p v-if="sdk.soon" class="install soon">{{ sdk.install }}</p>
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
