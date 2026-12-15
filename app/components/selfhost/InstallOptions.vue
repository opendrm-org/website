<script setup lang="ts">
const options = [
  {
    name: 'Docker',
    body: 'One container with SQLite. Best for trying it out and small libraries.',
    code: `docker run \\\n  ${DOCKER_IMAGE}`,
  },
  {
    name: 'Docker Compose',
    body: 'openDRM plus Postgres on one VM. Good for most production setups.',
    code: 'docker compose up -d',
  },
  {
    name: 'Kubernetes',
    body: 'Helm chart with autoscaling, pod disruption budgets and probes.',
    code: 'helm install opendrm opendrm/opendrm',
  },
  {
    name: 'Binary',
    body: 'A single static Go binary for Linux, macOS and Windows. Use systemd.',
    code: 'opendrm serve',
  },
]

const selected = ref(options[0]!.name)
</script>

<template>
  <section class="install section">
    <h2 class="title">Pick how you run it</h2>
    <div class="options">
      <button
        v-for="o in options"
        :key="o.name"
        type="button"
        class="option"
        :class="{ on: selected === o.name }"
        :aria-pressed="selected === o.name"
        @click="selected = o.name"
      >
        <span class="name">{{ o.name }}</span>
        <span class="body">{{ o.body }}</span>
        <code class="code" :class="{ multi: o.code.includes('\n') }">{{ o.code }}</code>
      </button>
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

.option:hover {
  border-color: var(--color-ink);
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

.code.multi {
  line-height: 18px;
  white-space: pre;
}

@media (max-width: 1100px) {
  .options {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 640px) {
  .options {
    grid-template-columns: 1fr;
  }
}
</style>
