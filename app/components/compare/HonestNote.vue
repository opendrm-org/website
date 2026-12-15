<template>
  <aside class="compare-note boxed" aria-labelledby="compare-note-title">
    <h2 id="compare-note-title" class="note-title">When a hosted vendor is the better choice</h2>
    <p class="note-body">
      If you need Widevine or FairPlay today, or your content contracts require hardware-backed DRM, openDRM can't
      do that yet: it issues software keys only (ClearKey and HLS AES-128), and Widevine and FairPlay are planned for
      phase 3. A hosted service is also simpler if you have no one to run a server or you need a support contract.
      openDRM is for teams who would rather own the stack, and for content where software protection is enough.
    </p>
  </aside>
</template>

<style scoped>
.compare-note {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-top: 56px;
  margin-bottom: 96px;
  padding: 36px 40px;
  border-left: 6px solid var(--color-ink);
  background: var(--color-panel);
}

.note-title {
  color: var(--color-ink);
  font-size: 20px;
  font-weight: 700;
  line-height: 24px;
}

.note-body {
  color: var(--color-ink-muted);
  font-size: 15px;
  line-height: 23px;
}
</style>
