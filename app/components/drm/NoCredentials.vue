<template>
  <aside class="no-creds boxed">
    <div class="copy">
      <h2 class="title">Waiting on approvals? Start with ClearKey and HLS-AES today.</h2>
      <p class="body">
        ClearKey covers Chrome, Firefox, Edge and Android; HLS AES-128 covers Safari and iOS. Both use the same tokens,
        policies and stream limits. They are software-only protection: they stop casual downloading and link sharing, not
        a determined attacker.
      </p>
    </div>
    <NuxtLink to="/self-hosting" class="btn">Start without credentials</NuxtLink>
  </aside>
</template>

<style scoped>
.no-creds {
  display: flex;
  align-items: center;
  gap: 48px;
  padding: 36px 40px;
  border-left: 6px solid var(--color-signal);
  background: var(--color-panel);
}

.copy {
  display: flex;
  flex: 1 1 0%;
  flex-direction: column;
  gap: 8px;
}

.title {
  color: var(--color-ink);
  font-size: 20px;
  font-weight: 700;
  line-height: 24px;
}

.body {
  color: var(--color-ink-muted);
  font-size: 15px;
  line-height: 23px;
}

.btn {
  display: flex;
  flex-shrink: 0;
  align-items: center;
  height: 44px;
  padding-inline: 18px;
  border: 2px solid var(--color-ink);
  border-radius: 2px;
  color: var(--color-ink);
  font-size: 15px;
  font-weight: 700;
  line-height: 18px;
}

.btn:hover {
  background: var(--color-ink);
  color: #FFFFFF;
}

@media (max-width: 960px) {
  .no-creds {
    flex-direction: column;
    align-items: flex-start;
    gap: 24px;
    padding: 28px 24px;
  }
}
</style>
