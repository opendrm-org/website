<template>
  <section class="security-hero section">
    <p class="eyebrow tag">Security</p>
    <h1 class="headline">Open code. Closed keys.</h1>
    <p class="lead">
      Public code doesn't weaken DRM: the protection lives in your keys and in who gets them. Phase 1 is software
      protection (ClearKey and HLS AES-128), so a viewer's device can read the key it is given. Hardware DRM, through
      Widevine and FairPlay, is planned for phase 3. Our code is public so you can check exactly how keys are handled.
    </p>
  </section>
</template>

<style scoped>
.security-hero {
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding-top: 96px;
  padding-bottom: 64px;
  background: var(--color-ink);
}

.tag {
  color: var(--color-signal);
}

.headline {
  color: #FFFFFF;
  font-family: var(--font-display);
  font-size: 80px;
  font-weight: 700;
  letter-spacing: -0.02em;
  line-height: 78px;
}

.lead {
  max-width: 720px;
  color: #C9CDD3;
  font-size: 18px;
  line-height: 28px;
}

@media (max-width: 640px) {
  .headline {
    font-size: 56px;
    line-height: 56px;
  }
}
</style>
