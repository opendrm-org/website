<script setup lang="ts">
// `required: false` items are optional (open circle instead of a tick).
const needs = [
  { title: 'A server or cluster', body: '1 vCPU and 1 GB RAM is enough to start.', required: true },
  {
    title: 'A domain with HTTPS',
    body: "Browsers only allow DRM license requests over HTTPS. Built-in Let's Encrypt.",
    required: true,
  },
  { title: 'A database', body: 'SQLite for one server, Postgres when you run more than one.', required: true },
  { title: 'A KMS (recommended)', body: 'AWS, GCP, Azure or Vault. A local master key file works too.', required: false },
  {
    title: 'DRM credentials (when ready)',
    body: 'From Google, Apple and Microsoft. The console walks you through each.',
    required: false,
  },
]

const steps = [
  'Open the console and enter the bootstrap code from the logs',
  'Create the admin account and turn on two-factor',
  'Choose where the master key lives',
  'Connect your storage and CDN',
  'Connect Widevine, FairPlay and PlayReady, then play a test title',
]
</script>

<template>
  <section class="requirements section">
    <div class="col">
      <h2 class="title">What you need</h2>
      <ul class="list">
        <li v-for="n in needs" :key="n.title" class="need">
          <span class="mark" :class="{ optional: !n.required }" aria-hidden="true">{{ n.required ? '✔' : '○' }}</span>
          <div class="need-text">
            <h3 class="need-title">{{ n.title }}</h3>
            <p class="need-body">{{ n.body }}</p>
          </div>
        </li>
      </ul>
    </div>
    <div class="col">
      <h2 class="title">After install</h2>
      <ol class="list">
        <li v-for="(step, i) in steps" :key="step" class="step">
          <span class="num">{{ i + 1 }}</span>
          <span class="step-text">{{ step }}</span>
        </li>
      </ol>
    </div>
  </section>
</template>

<style scoped>
.requirements {
  display: flex;
  gap: 56px;
  padding-bottom: 80px;
}

.col {
  display: flex;
  flex: 1 1 0%;
  flex-direction: column;
  gap: 18px;
  min-width: 0;
}

.title {
  color: var(--color-ink);
  font-family: var(--font-display);
  font-size: 36px;
  font-weight: 700;
  line-height: 44px;
}

.list {
  display: flex;
  flex-direction: column;
  border-top: 2px solid var(--color-ink);
}

.need,
.step {
  display: flex;
  gap: 16px;
  padding-block: 16px;
  border-bottom: 1px solid var(--color-rule);
}

.need:last-child,
.step:last-child {
  border-bottom: 0;
}

.mark {
  flex-shrink: 0;
  width: 28px;
  color: var(--color-granted);
  font-size: 16px;
  font-weight: 700;
  line-height: 20px;
}

.mark.optional {
  color: var(--color-ink-muted);
}

.need-text {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.need-title {
  color: var(--color-ink);
  font-size: 16px;
  font-weight: 600;
  line-height: 20px;
}

.need-body {
  color: var(--color-ink-muted);
  font-size: 14px;
  line-height: 18px;
}

.step {
  align-items: center;
}

.num {
  display: flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border-radius: 2px;
  background: var(--color-ink);
  color: var(--color-signal);
  font-family: var(--font-display);
  font-size: 18px;
  font-weight: 700;
  line-height: 22px;
}

.step-text {
  color: var(--color-ink);
  font-size: 16px;
  line-height: 20px;
}

@media (max-width: 960px) {
  .requirements {
    flex-direction: column;
  }
}
</style>
