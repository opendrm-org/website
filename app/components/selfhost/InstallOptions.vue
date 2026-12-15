<script setup lang="ts">
// Building from source is the only way to run openDRM today; the second card says what does not exist.
const options: { name: string; body: string; code?: string; available: boolean }[] = [
  {
    name: 'Build from source',
    body: 'Needs Go 1.27.4 or newer (the version in go.mod). You get one binary that is both the server and the CLI.',
    code: 'go build -o bin/opendrm ./cmd/opendrm',
    available: true,
  },
  {
    name: 'Not available yet',
    body: `No Docker image, no prebuilt binaries and no tagged releases. Version ${VERSION} is built from the main branch.`,
    available: false,
  },
]
</script>

<template>
  <section class="install section">
    <h2 class="title">How you run it</h2>
    <div class="options">
      <div v-for="o in options" :key="o.name" class="option" :class="{ on: o.available }">
        <h3 class="name">{{ o.name }}</h3>
        <p class="body">{{ o.body }}</p>
        <code v-if="o.code" class="code">{{ o.code }}</code>
      </div>
    </div>
  </section>
</template>

<style scoped>
.install {
  display: flex;
  flex-direction: column;
  gap: 28px;
  padding-block: 80px;
}

.title {
  color: var(--color-ink);
  font-family: var(--font-display);
  font-size: 44px;
  font-weight: 700;
  line-height: 46px;
}

.options {
  display: flex;
  gap: 16px;
}

.option {
  display: flex;
  flex: 1 1 0%;
  flex-direction: column;
  align-items: flex-start;
  gap: 10px;
  min-width: 0;
  padding: 24px;
  border: 1px solid var(--color-rule);
  border-radius: 2px;
}

.option.on {
  border: 2px solid var(--color-ink);
  background: var(--color-signal);
}

.name {
  color: var(--color-ink);
  font-size: 18px;
  font-weight: 700;
  line-height: 22px;
}

.body {
  color: var(--color-ink-muted);
  font-size: 14px;
  line-height: 21px;
}

.on .body {
  color: var(--color-ink);
}

.code {
  color: var(--color-ink);
  font-family: var(--font-mono);
  font-size: 12px;
  line-height: 16px;
}

@media (max-width: 640px) {
  .options {
    flex-direction: column;
  }
}
</style>
