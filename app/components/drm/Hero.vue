<template>
  <section class="drm-hero section">
    <div class="heading">
      <p class="eyebrow">DRM support</p>
      <h1 class="headline">Two gatekeepers. Start before they answer.</h1>
    </div>
    <p class="lead">
      Google and Apple run the DRM built into their devices, and each streaming service applies for its own credentials.
      openDRM's Widevine and FairPlay backends are planned for phase 3. Today it serves ClearKey and HLS AES-128, which
      need no agreement with anyone.
    </p>
  </section>
</template>

<style scoped>
.drm-hero {
  display: flex;
  align-items: end;
  justify-content: space-between;
  padding-top: 96px;
  padding-bottom: 64px;
  border-bottom: 1px solid var(--color-rule);
}

.heading {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.headline {
  max-width: 860px;
  color: var(--color-ink);
  font-family: var(--font-display);
  font-size: 88px;
  font-weight: 700;
  letter-spacing: -0.02em;
  line-height: 84px;
}

.lead {
  flex-shrink: 0;
  width: 420px;
  color: var(--color-ink);
  font-size: 17px;
  line-height: 26px;
}

@media (max-width: 1100px) {
  .drm-hero {
    flex-direction: column;
    align-items: flex-start;
    gap: 32px;
  }

  .lead {
    width: auto;
    max-width: 420px;
  }
}

@media (max-width: 640px) {
  .headline {
    font-size: 56px;
    line-height: 56px;
  }
}
</style>
