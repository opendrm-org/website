<script setup lang="ts">
// Boxes in the request path, left to right. `link` is the label on the connector that follows the box.
const nodes = [
  { title: 'Your app backend', body: 'Knows who paid. Signs a playback token.', width: 220, link: 'token' },
  {
    title: 'Player',
    body: 'Any ClearKey (EME) or HLS AES-128 player that sends the token. Fetches video from your CDN.',
    width: 220,
    link: 'license request',
  },
  {
    title: 'openDRM',
    body: 'token → key & title → token age → claims → device → country → security level → streams',
    width: 300,
    link: 'wrap / unwrap',
    core: true,
  },
  {
    title: 'Master key file',
    body: 'data/master.key on your server. Content keys are stored wrapped under it.',
    width: 200,
  },
]
</script>

<template>
  <section class="architecture section">
    <h2 class="title">Where openDRM sits</h2>
    <ol class="flow">
      <template v-for="node in nodes" :key="node.title">
        <li class="node" :class="{ core: node.core }" :style="{ '--w': `${node.width}px` }">
          <h3 class="node-title">{{ node.title }}</h3>
          <p class="node-body">{{ node.body }}</p>
        </li>
        <li v-if="node.link" class="link" aria-hidden="true">
          <span class="link-label">{{ node.link }}</span>
          <span class="line" />
        </li>
      </template>
    </ol>
  </section>
</template>

<style scoped>
.architecture {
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

.flow {
  display: flex;
  align-items: center;
}

.node {
  display: flex;
  flex-direction: column;
  flex-shrink: 0;
  width: var(--w);
  gap: 6px;
  padding: 20px;
  border: 2px solid var(--color-ink);
  border-radius: 2px;
}

.node.core {
  gap: 10px;
  background: var(--color-signal);
}

.node-title {
  color: var(--color-ink);
  font-size: 16px;
  font-weight: 700;
  line-height: 20px;
}

.node-body {
  color: var(--color-ink-muted);
  font-size: 13px;
  line-height: 19px;
}

.core .node-body {
  color: var(--color-ink);
  font-family: var(--font-mono);
  font-size: 12px;
  line-height: 20px;
}

.link {
  display: flex;
  flex: 1 1 0%;
  flex-direction: column;
  align-items: center;
  gap: 4px;
}

.link-label {
  color: var(--color-ink-muted);
  font-family: var(--font-mono);
  font-size: 12px;
  line-height: 16px;
}

.line {
  width: 100%;
  height: 2px;
  flex-shrink: 0;
  background: var(--color-ink);
}

@media (max-width: 1100px) {
  .flow {
    flex-direction: column;
    align-items: stretch;
  }

  .node {
    width: auto;
  }

  .link {
    flex-direction: row;
    gap: 12px;
    padding-left: 24px;
  }

  .line {
    order: -1;
    width: 2px;
    height: 32px;
  }
}
</style>
