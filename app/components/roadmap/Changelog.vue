<script setup lang="ts">
// Releases. There are no tagged releases yet; the server reports VERSION (cmd/opendrm/main.go).
const version = VERSION
const repoUrl = GITHUB_REPO
const architectureUrl = ARCHITECTURE_URL
</script>

<template>
  <section id="changelog" class="roadmap-changelog section">
    <h2 class="title">Releases</h2>
    <ol class="releases">
      <li class="release">
        <div class="meta">
          <h3 class="version">{{ version }}</h3>
          <span class="date">Unreleased</span>
        </div>
        <div class="entries">
          <p class="text">
            There are no tagged releases yet, and no prebuilt binaries. The current development version is
            {{ version }}: phase 1, the license server. Build it from source.
          </p>
          <p class="links">
            <a :href="repoUrl" class="link" target="_blank" rel="noopener">Source on GitHub →</a>
            <a :href="architectureUrl" class="link" target="_blank" rel="noopener">Architecture and phases →</a>
          </p>
        </div>
      </li>
    </ol>
  </section>
</template>

<style scoped>
.roadmap-changelog {
  display: flex;
  flex-direction: column;
  padding-bottom: 96px;
}

.title {
  padding-bottom: 24px;
  color: var(--color-ink);
  font-family: var(--font-display);
  font-size: 44px;
  font-weight: 700;
  line-height: 54px;
}

.release {
  display: flex;
  gap: 48px;
  padding-block: 32px;
  border-top: 1px solid var(--color-rule);
}

.release:first-child {
  border-top: 2px solid var(--color-ink);
}

.meta {
  display: flex;
  flex-direction: column;
  flex-shrink: 0;
  gap: 6px;
  width: 200px;
}

.version {
  color: var(--color-ink);
  font-family: var(--font-display);
  font-size: 32px;
  font-weight: 700;
  line-height: 40px;
}

.date {
  color: var(--color-ink-muted);
  font-family: var(--font-mono);
  font-size: 13px;
  line-height: 16px;
}

.entries {
  display: flex;
  flex: 1 1 0%;
  flex-direction: column;
  gap: 14px;
  min-width: 0;
}

.text {
  color: var(--color-ink);
  font-size: 15px;
  line-height: 22px;
}

.links {
  display: flex;
  flex-wrap: wrap;
  gap: 24px;
}

.link {
  color: var(--color-ink);
  font-size: 15px;
  font-weight: 600;
  line-height: 18px;
  text-decoration: underline 1px;
  text-underline-position: from-font;
}

@media (max-width: 960px) {
  .release {
    flex-direction: column;
    gap: 20px;
  }

  .meta {
    width: auto;
  }
}
</style>
