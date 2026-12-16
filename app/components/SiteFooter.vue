<template>
  <footer class="footer section">
    <div class="top">
      <div class="brand">
        <NuxtLink to="/" class="brand-link"><SiteLogo /></NuxtLink>
        <p class="tagline">Self-hosted DRM. No toll per viewer.</p>
      </div>
      <nav class="columns" aria-label="Footer">
        <div v-for="col in footerColumns" :key="col.title" class="column">
          <h2 class="col-title">{{ col.title }}</h2>
          <ul class="col-links">
            <li v-for="link in col.links" :key="link.label">
              <NuxtLink :to="link.to">{{ link.label }}</NuxtLink>
            </li>
          </ul>
        </div>
      </nav>
    </div>
    <div class="bottom">
      <p>© 2026 Shipscale Software Solutions Private Limited · BSL 1.1</p>
      <p>Widevine is a trademark of Google. FairPlay is a trademark of Apple.</p>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  display: flex;
  flex-direction: column;
  gap: 48px;
  padding-top: 64px;
  padding-bottom: 40px;
  background: var(--color-ink);
}

.top {
  display: flex;
  justify-content: space-between;
  gap: 48px;
}

.brand {
  display: flex;
  flex-direction: column;
  flex-shrink: 0;
  gap: 16px;
  width: min(320px, 100%);
}

.brand-link {
  display: flex;
}

.tagline {
  color: var(--color-dark-muted);
  font-size: 14px;
  line-height: 21px;
}

.columns {
  display: flex;
  gap: 72px;
}

.column,
.col-links {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.col-title {
  color: var(--color-dark-muted);
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.06em;
  line-height: 16px;
  text-transform: uppercase;
}

.col-links a {
  display: inline-block;
  color: #FFFFFF;
  font-size: 14px;
  line-height: 18px;
}

.col-links a:hover {
  color: var(--color-signal);
}

.bottom {
  display: flex;
  justify-content: space-between;
  gap: 24px;
  padding-top: 20px;
  border-top: 1px solid var(--color-dark-rule);
  color: var(--color-dark-muted);
  font-family: var(--font-mono);
  font-size: 12px;
  line-height: 16px;
}

@media (max-width: 960px) {
  .top,
  .bottom {
    flex-direction: column;
  }

  .columns {
    flex-wrap: wrap;
    gap: 40px;
  }
}

@media (max-width: 560px) {
  .columns {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 32px 24px;
  }
}
</style>
