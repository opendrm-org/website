<script setup lang="ts">
// The README's "Try it" commands, split into steps. Output lines are only the documented ones:
// `opendrm version` prints "opendrm 0.1.0-dev"; GET /healthz returns {"status":"ok"}.
type Step = 'build' | 'configure' | 'run'

const active = ref<Step>('build')
const steps: Step[] = ['build', 'configure', 'run']

const screens: Record<Step, { kind: 'cmd' | 'out'; text: string }[]> = {
  build: [
    { kind: 'cmd', text: 'go build -o bin/opendrm ./cmd/opendrm' },
    { kind: 'cmd', text: 'bin/opendrm version' },
    { kind: 'out', text: `opendrm ${VERSION}` },
  ],
  configure: [
    { kind: 'cmd', text: 'cp opendrm.example.json opendrm.json' },
    { kind: 'cmd', text: 'export OPENDRM_TOKEN_SECRET=$(openssl rand -hex 32)' },
    { kind: 'cmd', text: 'bin/opendrm keys create -title ip-c3 -track sd -policy paid-members' },
  ],
  run: [
    { kind: 'cmd', text: 'bin/opendrm serve' },
    { kind: 'cmd', text: 'curl -s localhost:8080/healthz' },
    { kind: 'out', text: '{"status":"ok"}' },
  ],
}

// Pills mirror the terminal steps; the last one goes to the full guide.
const pills: { label: string; step?: Step }[] = [
  { label: 'Build from source', step: 'build' },
  { label: 'Configure', step: 'configure' },
  { label: 'Run', step: 'run' },
  { label: 'Self-hosting guide' },
]
</script>

<template>
  <section class="selfhost section">
    <div class="copy">
      <p class="eyebrow">Self-host</p>
      <h2 class="h-section">One binary. Your servers.</h2>
      <p class="lead">
        A single Go program: server and CLI. Build it from source, keep keys in a local file, no database. It speaks
        plain HTTP, so run it behind your own TLS proxy or CDN.
      </p>
      <div class="pills">
        <template v-for="pill in pills" :key="pill.label">
          <button
            v-if="pill.step"
            type="button"
            class="pill"
            :class="{ on: active === pill.step }"
            :aria-pressed="active === pill.step"
            @click="active = pill.step"
          >
            {{ pill.label }}
          </button>
          <NuxtLink v-else to="/self-hosting" class="pill">{{ pill.label }}</NuxtLink>
        </template>
      </div>
    </div>

    <div class="terminal">
      <div class="tabs" role="tablist" aria-label="Setup step">
        <button
          v-for="step in steps"
          :key="step"
          type="button"
          role="tab"
          class="tab"
          :class="{ on: active === step }"
          :aria-selected="active === step"
          @click="active = step"
        >
          {{ step }}
        </button>
      </div>
      <pre class="screen"><span v-for="(line, i) in screens[active]" :key="`${active}-${i}`" class="line"><template v-if="line.kind === 'cmd'"><span class="y">$</span> {{ line.text }}</template><span v-else class="m">{{ line.text }}</span></span></pre>
    </div>
  </section>
</template>

<style scoped>
.selfhost {
  display: flex;
  align-items: center;
  gap: 56px;
  padding-block: 96px;
}

.copy {
  display: flex;
  flex-direction: column;
  flex-shrink: 0;
  gap: 18px;
  width: 480px;
}

.lead {
  color: var(--color-ink);
  font-size: 16px;
  line-height: 25px;
}

.pills {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.pill {
  display: inline-block;
  padding: 6px 12px;
  border: 1px solid var(--color-rule);
  border-radius: 999px;
  color: var(--color-ink);
  font-size: 13px;
  font-weight: 600;
  line-height: 16px;
}

.pill:hover,
.pill.on {
  border-color: var(--color-ink);
}

.terminal {
  display: flex;
  flex: 1 1 0%;
  flex-direction: column;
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
  border-top: 2px solid transparent;
  color: var(--color-dark-muted);
  font-family: var(--font-mono);
  font-size: 12px;
  line-height: 16px;
}

/* The design's 10px vertical padding is measured on the active tab, which carries the 2px top border. */
.tab.on {
  border-top-color: var(--color-signal);
  background: var(--color-ink);
  color: #FFFFFF;
}

.tab:not(.on):hover {
  color: #FFFFFF;
}

.screen {
  min-height: 188px;
  padding: 22px 24px;
  overflow-x: auto;
  color: #FFFFFF;
  font-family: var(--font-mono);
  font-size: 14px;
  line-height: 24px;
  white-space: pre;
}

.y {
  color: var(--color-signal);
}

.m {
  color: var(--color-dark-muted);
}

.line {
  display: block;
}

@media (max-width: 1100px) {
  .selfhost {
    flex-direction: column;
    align-items: stretch;
  }

  .copy {
    width: auto;
  }
}
</style>
