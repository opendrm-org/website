<script setup lang="ts">
// `required: false` items are optional (open circle instead of a tick).
const needs = [
  {
    title: 'One server with Go',
    body: 'Go 1.27.4 or newer to build. openDRM runs as one process with no database: keys live in data/keys.json, policies in opendrm.json.',
    required: true,
  },
  {
    title: 'HTTPS in front',
    body: 'The server speaks plain HTTP. Browsers only run EME on HTTPS pages, so put a TLS-terminating proxy or CDN in front.',
    required: true,
  },
  {
    title: 'A token secret',
    body: 'OPENDRM_TOKEN_SECRET, at least 32 characters, shared with the backend that signs playback tokens.',
    required: true,
  },
  {
    title: 'A backup of data/master.key',
    body: "Created on first use. Without it, content keys can't be recovered.",
    required: true,
  },
  {
    title: 'A country header (optional)',
    body: 'To block countries, your CDN or proxy sets a header such as CF-IPCountry. Without it, no one is geo-blocked.',
    required: false,
  },
]

// `code` is shown after the text as a command.
const steps: { text: string; code?: string }[] = [
  { text: 'Copy the example config and edit its policies', code: 'cp opendrm.example.json opendrm.json' },
  { text: 'Create a key for each title track', code: 'bin/opendrm keys create -title ip-c3 -track sd -policy paid-members' },
  { text: 'Start the server on :8080; it logs JSON lines to stdout', code: 'bin/opendrm serve' },
  { text: 'Check that it answers {"status":"ok"}', code: 'curl localhost:8080/healthz' },
  { text: 'Mint a test token, then request a ClearKey license with it', code: 'bin/opendrm token -user user_1 -title ip-c3 -claim plan=paid' },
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
        <li v-for="(step, i) in steps" :key="step.text" class="step">
          <span class="num">{{ i + 1 }}</span>
          <span class="step-text">
            {{ step.text }}
            <code v-if="step.code" class="step-code">{{ step.code }}</code>
          </span>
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
  display: flex;
  flex-direction: column;
  gap: 6px;
  min-width: 0;
  color: var(--color-ink);
  font-size: 16px;
  line-height: 20px;
}

.step-code {
  color: var(--color-ink-muted);
  font-family: var(--font-mono);
  font-size: 12px;
  line-height: 16px;
  overflow-wrap: anywhere;
}

@media (max-width: 960px) {
  .requirements {
    flex-direction: column;
  }
}
</style>
