<template>
  <aside class="compare-note boxed" aria-labelledby="compare-note-title">
    <h2 id="compare-note-title" class="note-title">When a hosted vendor is the better choice</h2>
    <p class="note-body">
      If you have no one to run a server, need a 24/7 support contract on day one, or your studio contracts name a
      specific certified vendor, a hosted service is simpler. openDRM is for teams who would rather own the stack.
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
