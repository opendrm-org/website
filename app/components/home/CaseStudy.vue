<template>
  <section class="case boxed" aria-labelledby="home-case-title">
    <div class="story">
      <p class="eyebrow tag">Case study · Happy Thoughts</p>
      <h2 id="home-case-title" class="title">1,284 meditation courses and 3 TB of video, moving off public URLs.</h2>
      <p class="lead">
        A learning platform in India protected its library across web, Android and iPhone without a per-license
        contract.
      </p>
      <NuxtLink to="/customers/happy-thoughts" class="link">Read the story</NuxtLink>
    </div>
    <dl class="stats">
      <div class="stat">
        <dt class="value">3 TB</dt>
        <dd class="label">of HLS video on Bunny Storage</dd>
      </div>
      <div class="stat">
        <dt class="value">1,284</dt>
        <dd class="label">courses on web, Android and iPhone</dd>
      </div>
      <div class="stat">
        <dt class="value signal">₹0</dt>
        <dd class="label">paid per license</dd>
      </div>
    </dl>
  </section>
</template>

<style scoped>
.case {
  display: flex;
  gap: 56px;
  padding: 48px;
  border-radius: 4px;
  background: var(--color-ink);
}

.story {
  display: flex;
  flex: 1 1 0%;
  flex-direction: column;
  gap: 20px;
}

.tag {
  color: var(--color-signal);
}

.title {
  color: #FFFFFF;
  font-family: var(--font-display);
  font-size: 40px;
  font-weight: 700;
  line-height: 44px;
}

.lead {
  color: #C9CDD3;
  font-size: 16px;
  line-height: 25px;
}

.link {
  align-self: start;
  color: var(--color-signal);
  font-size: 15px;
  font-weight: 600;
  line-height: 18px;
  text-decoration: underline 1px;
  text-underline-position: from-font;
}

.stats {
  display: flex;
  flex-direction: column;
  flex-shrink: 0;
  justify-content: center;
  gap: 22px;
  width: 420px;
  padding-left: 40px;
  border-left: 1px solid var(--color-dark-border);
}

.stat {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.value {
  color: #FFFFFF;
  font-family: var(--font-display);
  font-size: 44px;
  font-weight: 700;
  line-height: 54px;
}

.value.signal {
  color: var(--color-signal);
}

.label {
  color: var(--color-dark-muted);
  font-size: 14px;
  line-height: 18px;
}

@media (max-width: 1100px) {
  .case {
    flex-direction: column;
    padding: 32px;
  }

  .stats {
    width: auto;
    padding-left: 0;
    padding-top: 32px;
    border-left: 0;
    border-top: 1px solid var(--color-dark-border);
  }
}
</style>
