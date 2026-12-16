<script setup lang="ts">
// Docs header (Paper "docs.open-drm.com"): light bar, logo with a "Docs" tag, section links,
// the current version and a way back to the main site. The design's search box and version
// menu are left out: there is no search index and only one version (0.1.0-dev).
const route = useRoute()

const apiPage = computed(() => /^\/docs\/(clearkey-license-api|hls-key-api)/.test(route.path))

const links = computed(() => [
  { label: 'Guides', to: '/docs', active: !apiPage.value },
  { label: 'API', to: '/docs/clearkey-license-api', active: apiPage.value },
  { label: 'CLI', to: '/docs/tokens-and-policies#cli', active: false },
])
</script>

<template>
  <header class="docs-header">
    <div class="left">
      <NuxtLink to="/docs" class="brand" aria-label="openDRM documentation home">
        <SiteLogo tone="light" />
      </NuxtLink>
      <span class="tag">Docs</span>
    </div>

    <nav class="right" aria-label="Documentation sections">
      <NuxtLink
        v-for="link in links"
        :key="link.label"
        :to="link.to"
        class="section-link"
        :class="{ active: link.active }"
        :aria-current="link.active ? 'true' : undefined"
      >
        {{ link.label }}
      </NuxtLink>
      <span class="version" :title="`Documented version: ${VERSION}`">{{ VERSION }}</span>
      <NuxtLink to="/" class="home-link">open-drm.com ↗</NuxtLink>
    </nav>
  </header>
</template>

<style scoped>
.docs-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 64px;
  padding-inline: 32px;
  background: var(--color-ground);
  border-bottom: 1px solid var(--color-rule);
}

.left {
  display: flex;
  align-items: center;
  gap: 14px;
}

.brand {
  display: flex;
  padding-inline: 8px;
}

.tag {
  padding: 3px 8px;
  border: 1px solid var(--color-ink);
  border-radius: 2px;
  color: var(--color-ink);
  font-family: var(--font-sans);
  font-size: 14px;
  font-weight: 600;
  line-height: 18px;
}

.right {
  display: flex;
  align-items: center;
  gap: 24px;
}

.section-link,
.home-link {
  color: var(--color-ink-muted);
  font-family: var(--font-sans);
  font-size: 14px;
  font-weight: 500;
  line-height: 18px;
  text-decoration: none;
}

.section-link:hover,
.home-link:hover {
  color: var(--color-ink);
}

.section-link.active {
  color: var(--color-ink);
  font-weight: 600;
}

@media (max-width: 720px) {
  .docs-header {
    gap: 12px;
    padding-inline: 16px;
  }

  .left {
    gap: 8px;
  }

  .brand {
    padding-inline: 0;
  }

  .right {
    gap: 14px;
  }

  .version,
  .home-link {
    display: none;
  }
}

.version {
  padding: 4px 8px;
  border: 1px solid var(--color-rule);
  color: var(--color-ink);
  font-family: var(--font-mono);
  font-size: 13px;
  line-height: 16px;
}
</style>
