<script setup lang="ts">
const principles = [
  {
    title: 'Keys sealed at rest',
    body: "AES-256-GCM envelope encryption. The key ID is bound in, so a sealed key can't be swapped for another.",
  },
  { title: 'Master key in your KMS', body: 'openDRM asks the KMS to unwrap. The master key never sits on disk.' },
  { title: 'Short-lived tokens', body: 'Playback tokens expire in seconds and are bound to one title and one user.' },
  { title: 'Hardware where it counts', body: 'Require Widevine L1, FairPlay or PlayReady SL3000 for HD and 4K.' },
  { title: 'Every admin action logged', body: 'Audit log for key exports, policy edits, revocations and sign-ins.' },
  { title: 'Signed releases', body: 'Container images signed with Sigstore, with an SBOM for every release.' },
]
</script>

<template>
  <section class="principles section" aria-label="Security principles">
    <ol class="grid">
      <li v-for="(p, i) in principles" :key="p.title" class="cell">
        <span class="num">{{ String(i + 1).padStart(2, '0') }}</span>
        <h2 class="cell-title">{{ p.title }}</h2>
        <p class="cell-body">{{ p.body }}</p>
      </li>
    </ol>
  </section>
</template>

<style scoped>
.principles {
  padding-top: 80px;
  padding-bottom: 40px;
}

/* Flex rows in the design: the middle cell has padding on both sides, so it is 28px wider than the outer two. */
.grid {
  display: grid;
  grid-template-columns: calc((100% - 112px) / 3 + 28px) calc((100% - 112px) / 3 + 56px) 1fr;
  border-top: 2px solid var(--color-ink);
}

.cell {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 28px 28px 32px;
  border-left: 1px solid var(--color-rule);
}

.cell:nth-child(3n + 1) {
  padding-left: 0;
  border-left: 0;
}

.cell:nth-child(3n) {
  padding-right: 0;
}

.cell:nth-child(n + 4) {
  border-top: 1px solid var(--color-rule);
}

.num {
  color: var(--color-ink-muted);
  font-family: var(--font-mono);
  font-size: 13px;
  line-height: 16px;
}

.cell-title {
  color: var(--color-ink);
  font-size: 19px;
  font-weight: 700;
  line-height: 24px;
}

.cell-body {
  color: var(--color-ink-muted);
  font-size: 15px;
  line-height: 23px;
}

@media (max-width: 960px) {
  .grid {
    grid-template-columns: 1fr;
  }

  .cell,
  .cell:nth-child(3n + 1),
  .cell:nth-child(3n) {
    padding: 24px 0;
    border-left: 0;
  }

  .cell + .cell {
    border-top: 1px solid var(--color-rule);
  }
}
</style>
