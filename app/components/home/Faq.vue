<script setup lang="ts">
import type { FaqItem } from '~/utils/site'

// Answers follow the product's LICENSE, README and docs/getting-drm-credentials.md.
const items: FaqItem[] = [
  {
    q: "Is it really free? What's the catch?",
    a: 'Your own organization can self-host it in production for free under the Business Source License 1.1, with no per-play or per-license fees. Hosting it for others, serving more than one tenant, or offering it as a service needs a commercial license. The other catch: phase 1 is software protection only (ClearKey and HLS AES-128). Widevine and FairPlay are planned for phase 3, and if you self-host, you will apply to Google and Apple for those credentials yourself.',
  },
  {
    q: 'Can DRM with public source code actually be secure?',
    a: 'The secrets are your master key, your token secret and your content keys, not the code. Content keys are wrapped with AES-256-GCM on your server, and every license request needs a token your backend signed. But be clear about phase 1: ClearKey and HLS AES-128 hand the device a key it can read. They stop casual downloading and link sharing, not a determined attacker.',
  },
  {
    q: 'How long do Widevine and FairPlay approvals take?',
    a: "Apple approves only teams that run a streaming service for consumers, and the Account Holder of your Apple Developer account must apply; expect a few days, sometimes longer. Google's Widevine approval can be slow for small companies. Neither is needed to start: phase 1 uses ClearKey and HLS AES-128, which need no agreements.",
  },
  {
    q: 'Do I have to re-encode my library?',
    a: 'openDRM does not encrypt video today, and it cannot import keys from another system. To play content with keys openDRM holds, that content has to be encrypted with those keys, which for now means your own code against the key store. The packager that does this is planned for phase 2.',
  },
  {
    q: 'Can I get paid support?',
    a: 'Not today. There are no support plans. Ask questions and report bugs in GitHub issues on the openDRM repository.',
  },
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
