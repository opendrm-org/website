<template>
  <section class="pro-hero section">
    <p class="eyebrow">openDRM Pro</p>
    <h1 class="title">Upload a master. Get protected streams everywhere.</h1>
    <p class="lead">
      Ingest, transcode, package, protect, deliver, play and measure, as one pipeline in your cloud or ours. Built on the
      openDRM license server, and never priced per play, per license or per viewer.
    </p>
  </section>
</template>

<style scoped>
.pro-hero {
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding-top: 96px;
  padding-bottom: 56px;
}

.title {
  max-width: 1060px;
  color: var(--color-ink);
  font-family: var(--font-display);
  font-size: 80px;
  font-weight: 700;
  letter-spacing: -0.02em;
  line-height: 78px;
}

.lead {
  max-width: 640px;
  color: var(--color-ink-muted);
  font-size: 18px;
  line-height: 28px;
}

@media (max-width: 960px) {
  .title {
    font-size: 56px;
    line-height: 56px;
  }
}
</style>
