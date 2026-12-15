<template>
  <section id="disclosure" class="disclosure boxed">
    <div class="copy">
      <h2 class="title">Found a vulnerability?</h2>
      <p class="body">Report it privately through GitHub's private vulnerability reporting on the openDRM repository.</p>
    </div>
    <a :href="SECURITY_REPORT_URL" class="btn">Report a vulnerability</a>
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
