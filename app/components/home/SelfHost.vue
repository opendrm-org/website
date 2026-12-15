<script setup lang="ts">
type Tab = 'docker' | 'helm' | 'compose'

const active = ref<Tab>('docker')
const tabs: Tab[] = ['docker', 'helm', 'compose']

// Pills mirror the terminal tabs; "Binary" has no tab and goes to the install page.
const pills: { label: string; tab?: Tab }[] = [
  { label: 'Docker', tab: 'docker' },
  { label: 'Helm chart', tab: 'helm' },
  { label: 'Docker Compose', tab: 'compose' },
  { label: 'Binary' },
]
</script>

<template>
  <section class="selfhost section">
    <div class="copy">
      <p class="eyebrow">Self-host</p>
      <h2 class="h-section">One container. Your cloud.</h2>
      <p class="lead">
        A single Go binary with the console built in. Runs on a $20 VM, scales to millions of plays behind a load
        balancer.
      </p>
      <div class="pills">
        <template v-for="pill in pills" :key="pill.label">
          <button
            v-if="pill.tab"
            type="button"
            class="pill"
            :class="{ on: active === pill.tab }"
            :aria-pressed="active === pill.tab"
            @click="active = pill.tab"
          >
            {{ pill.label }}
          </button>
          <NuxtLink v-else to="/self-hosting" class="pill">{{ pill.label }}</NuxtLink>
        </template>
      </div>
    </div>

    <div class="terminal">
      <div class="tabs" role="tablist" aria-label="Install method">
        <button
          v-for="tab in tabs"
          :key="tab"
          type="button"
          role="tab"
          class="tab"
          :class="{ on: active === tab }"
          :aria-selected="active === tab"
          @click="active = tab"
        >
          {{ tab }}
        </button>
      </div>
      <pre v-if="active === 'docker'" class="screen"><span class="y">$</span> docker run -d --name opendrm -p 8080:8080 \
    -v opendrm:/data ghcr.io/opendrm-org/opendrm

<span class="m">  ✔ opendrm 0.3.0 listening on :8080</span>
<span class="m">  ✔ open http://localhost:8080 to finish setup</span>
<span class="m">  ✔ bootstrap code: </span><span class="y">7QX4-K9PM</span></pre>
      <pre v-else-if="active === 'helm'" class="screen"><span class="y">$</span> helm install opendrm opendrm/opendrm</pre>
      <pre v-else class="screen"><span class="y">$</span> docker compose up -d</pre>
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
