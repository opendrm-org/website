<script setup lang="ts">
interface Channel {
  title: string
  body: string
  link: string
  to: string
  external?: boolean
  variant: 'featured' | 'plain' | 'dark'
}

const channels: Channel[] = [
  {
    title: 'GitHub Discussions',
    body: 'Questions, ideas and show-and-tell. Searchable forever.',
    link: 'Open discussions →',
    to: `${GITHUB_REPO}/discussions`,
    external: true,
    variant: 'featured',
  },
  {
    title: 'Discord',
    body: 'Chat with other operators and the maintainers.',
    link: 'Join the server →',
    // TODO: not in design (no Discord invite URL exists yet)
    to: '#',
    variant: 'plain',
  },
  {
    title: 'Contribute',
    body: 'Good first issues are labelled. Docs fixes are welcome too.',
    link: 'Contributing guide →',
    to: `${GITHUB_REPO}/blob/main/CONTRIBUTING.md`,
    external: true,
    variant: 'plain',
  },
  {
    title: 'Paid support',
    body: 'Setup help, credential applications and an SLA from the maintainers.',
    link: 'See support plans →',
    to: '/pricing',
    variant: 'dark',
  },
]
</script>

<template>
  <section id="community" class="faq-community section">
    <h2 class="title">Still stuck? Ask the community.</h2>
    <ul class="cards">
      <li v-for="c in channels" :key="c.title" class="card" :class="c.variant">
        <h3 class="card-title">{{ c.title }}</h3>
        <p class="card-body">{{ c.body }}</p>
        <a v-if="c.external" :href="c.to" class="card-link" target="_blank" rel="noopener">{{ c.link }}</a>
        <a v-else-if="c.to === '#'" href="#" class="card-link">{{ c.link }}</a>
        <NuxtLink v-else :to="c.to" class="card-link">{{ c.link }}</NuxtLink>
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
