<script setup lang="ts">
import type { FaqItem } from '~/utils/site'

// TODO: the design only has copy for the first answer.
const items: FaqItem[] = [
  {
    q: "Is it really free? What's the catch?",
    a: 'Free for your own organization to self-host, with no per-play fees and no license key. Google, Apple and Microsoft issue DRM credentials to content owners; Widevine and FairPlay are free, PlayReady needs a commercial server license from Microsoft. Hosting openDRM for others, multiple tenants, SSO and advanced audit need an Enterprise license or openDRM Cloud.',
  },
  { q: 'Can DRM with public source code actually be secure?', a: null },
  { q: 'How long do Widevine, FairPlay and PlayReady approvals take?', a: null },
  { q: 'Do I have to re-encode my library?', a: null },
  { q: 'Can I get paid support?', a: null },
]
</script>

<template>
  <section class="home-faq section">
    <div class="side">
      <h2 class="h-section">Questions, answered straight.</h2>
      <NuxtLink to="/faq" class="all">All questions</NuxtLink>
    </div>
    <FaqAccordion :items="items" class="list" />
  </section>
</template>

<style scoped>
.home-faq {
  display: flex;
  gap: 64px;
  padding-block: 96px;
}

.side {
  display: flex;
  flex-direction: column;
  flex-shrink: 0;
  gap: 12px;
  width: 380px;
}

.all {
  align-self: start;
  color: var(--color-ink);
  font-size: 15px;
  font-weight: 600;
  line-height: 18px;
  text-decoration: underline 1px;
  text-underline-position: from-font;
}

.list {
  flex: 1 1 0%;
  min-width: 0;
}

@media (max-width: 1100px) {
  .home-faq {
    flex-direction: column;
    gap: 32px;
  }

  .side {
    width: auto;
  }
}
</style>
