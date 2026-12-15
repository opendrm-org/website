<script setup lang="ts">
// GitHub issues are the only public channel the project has today.
interface Channel {
  title: string
  body: string
  link: string
  to: string
  variant: 'featured' | 'plain' | 'dark'
}

const channels: Channel[] = [
  {
    title: 'GitHub issues',
    body: 'Questions, bugs and ideas, in public on the openDRM repository.',
    link: 'Open an issue →',
    to: GITHUB_ISSUES,
    variant: 'featured',
  },
  {
    title: 'Read the source',
    body: 'The README walks through building it and requesting a first license. docs/architecture.md explains the rest.',
    link: 'View on GitHub →',
    to: GITHUB_REPO,
    variant: 'plain',
  },
  {
    title: 'DRM credentials',
    body: 'How to apply to Google for Widevine and to Apple for FairPlay, ahead of phase 3.',
    link: 'Credentials guide →',
    to: CREDENTIALS_GUIDE_URL,
    variant: 'plain',
  },
  {
    title: 'Found a vulnerability?',
    body: 'Report it privately through GitHub, not in a public issue.',
    link: 'Report privately →',
    to: SECURITY_REPORT_URL,
    variant: 'dark',
  },
]
</script>

<template>
  <section id="community" class="faq-community section">
    <h2 class="title">Still stuck? Open an issue.</h2>
    <ul class="cards">
      <li v-for="c in channels" :key="c.title" class="card" :class="c.variant">
        <h3 class="card-title">{{ c.title }}</h3>
        <p class="card-body">{{ c.body }}</p>
        <a :href="c.to" class="card-link" target="_blank" rel="noopener">{{ c.link }}</a>
      </li>
    </ul>
  </section>
</template>

<style scoped>
.faq-community {
  display: flex;
  flex-direction: column;
  gap: 28px;
  padding-block: 80px;
  background: var(--color-panel);
}

.title {
  color: var(--color-ink);
  font-family: var(--font-display);
  font-size: 44px;
  font-weight: 700;
  line-height: 54px;
}

.cards {
  display: flex;
  gap: 20px;
}

.card {
  display: flex;
  flex: 1 1 0%;
  flex-direction: column;
  gap: 10px;
  min-width: 0;
  padding: 28px;
  border-radius: 2px;
}

.card.featured {
  border: 2px solid var(--color-ink);
  background: var(--color-ground);
}

.card.plain {
  border: 1px solid var(--color-rule);
  background: var(--color-ground);
}

.card.dark {
  background: var(--color-ink);
}

.card-title {
  color: var(--color-ink);
  font-size: 19px;
  font-weight: 700;
  line-height: 24px;
}

.dark .card-title {
  color: var(--color-signal);
}

.card-body {
  color: var(--color-ink-muted);
  font-size: 15px;
  line-height: 23px;
}

.dark .card-body {
  color: #C9CDD3;
}

.card-link {
  align-self: start;
  color: var(--color-ink);
  font-size: 15px;
  font-weight: 600;
  line-height: 18px;
  text-decoration: underline 1px;
  text-underline-position: from-font;
}

.dark .card-link {
  color: #FFFFFF;
}

@media (max-width: 1100px) {
  .cards {
    flex-wrap: wrap;
  }

  .card {
    flex-basis: calc(50% - 10px);
  }
}

@media (max-width: 640px) {
  .card {
    flex-basis: 100%;
  }
}
</style>
