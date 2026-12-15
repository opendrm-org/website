<script setup lang="ts">
// Private reports go through the repo's GitHub security advisories.
const reportUrl = `${GITHUB_REPO}/security/advisories/new`
</script>

<template>
  <section id="disclosure" class="disclosure boxed">
    <div class="copy">
      <h2 class="title">Found a vulnerability?</h2>
      <p class="body">Report it privately through GitHub security advisories. We reply within 72 hours.</p>
    </div>
    <a :href="reportUrl" class="btn">Report a vulnerability</a>
  </section>
</template>

<style scoped>
.disclosure {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 32px;
  margin-bottom: 96px;
  padding: 36px 40px;
  border: 3px solid var(--color-ink);
}

.copy {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.title {
  color: var(--color-ink);
  font-size: 22px;
  font-weight: 700;
  line-height: 28px;
}

.body {
  color: var(--color-ink-muted);
  font-size: 15px;
  line-height: 18px;
}

.btn {
  display: flex;
  flex-shrink: 0;
  align-items: center;
  height: 48px;
  padding-inline: 20px;
  border-radius: 2px;
  background: var(--color-ink);
  color: #FFFFFF;
  font-size: 15px;
  font-weight: 700;
  line-height: 18px;
  white-space: nowrap;
}

@media (max-width: 960px) {
  .disclosure {
    flex-direction: column;
    align-items: flex-start;
    padding: 28px 24px;
  }
}
</style>
