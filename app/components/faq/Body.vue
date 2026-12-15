<script setup lang="ts">
import type { FaqItem } from '~/utils/site'

// Search text from the hero. While it is set, matches from every category are shown.
const query = defineModel<string>('query', { default: '' })

interface Category {
  id: string
  label: string
  items: FaqItem[]
}

// Every answer follows the product's LICENSE, README and docs (phase 1, version 0.1.0-dev).
// Answers are plain text: FaqAccordion does not render links.
const categories: Category[] = [
  {
    id: 'cost',
    label: 'Cost & licensing',
    items: [
      {
        q: 'Is openDRM really free?',
        a: 'Yes, for your own organization: the Business Source License 1.1 lets a single organization run it in production for video it owns or is licensed to distribute, with no per-play or per-license fees. Hosting it for others, serving more than one tenant, or offering it as a service needs a commercial license from the licensor, Shipscale Software Solutions Private Limited. Each version becomes Apache-2.0 four years after its first public release. The LICENSE file in the repository is the binding text.',
      },
      {
        q: 'What do Google and Apple charge?',
        a: 'Widevine has no fee, but your company signs a license agreement with Google. FairPlay is included in the Apple Developer Program (US$99/yr), and the Account Holder of that account applies. openDRM does not use either yet: Widevine and FairPlay backends are planned for phase 3.',
      },
      {
        q: 'Can I use openDRM in a commercial product?',
        a: 'You can run it in production for your own organization, for video you own or are licensed to distribute. Without a commercial license you may not host or operate it for a third party, serve more than one tenant from one deployment, or offer it, or a product that gets its value substantially from it, as a hosted, managed, embedded or white-labelled service. A contractor may run it for a client on infrastructure that client controls, serving only that client.',
      },
      {
        q: 'Can I move from my current vendor without re-encoding?',
        a: 'Not today. openDRM cannot import keys from another system, and it does not encrypt video yet. Content has to be encrypted with keys openDRM holds, which for now means your own code against the key store. The packager is planned for phase 2.',
      },
    ],
  },
  {
    id: 'security',
    label: 'Security',
    items: [
      {
        q: 'Can DRM with public source code actually be secure?',
        a: 'The secrets are your master key, your token secret and your content keys, not the code. But phase 1 is software protection: ClearKey and HLS AES-128 hand the device a key it can read. That stops casual downloading and link sharing, not a determined attacker. Hardware protection arrives with Widevine and FairPlay, planned for phase 3.',
      },
      {
        q: 'Where are my content keys stored?',
        a: 'In one JSON file on your server (data/keys.json). Each content key is wrapped with AES-256-GCM under a master key file (data/master.key) that openDRM creates on first use with 0600 permissions. Back that file up: without it, content keys cannot be recovered. The keys list command never prints keys.',
      },
      {
        q: 'How do playback tokens work?',
        a: 'Your backend signs an HS256 JWT with a shared secret of at least 32 characters, set in OPENDRM_TOKEN_SECRET. It must carry sub, title, iat and exp; device and your own claims are optional. Only HS256 is accepted. The player sends it as an Authorization: Bearer header, or as a token query parameter for HLS.',
      },
      {
        q: 'How do I report a vulnerability?',
        a: 'Privately, through GitHub private vulnerability reporting on the openDRM repository. Please do not open a public issue for it.',
      },
    ],
  },
  {
    id: 'credentials',
    label: 'DRM credentials',
    items: [
      {
        q: 'Do I need Widevine or FairPlay credentials to start?',
        a: 'No. Phase 1 serves ClearKey licenses and HLS AES-128 keys, which need no agreements with Google or Apple. You will need your own credentials once the Widevine and FairPlay backends arrive in phase 3. The openDRM project never holds credentials for you: each operator applies for its own.',
      },
      {
        q: 'How long do Widevine and FairPlay approvals take?',
        a: "Apple approves only teams that run a streaming service for consumers, and only the Account Holder of your Apple Developer account can apply; expect a few days, sometimes longer. Google issues Widevine credentials for a test environment first, then production, and approval can be slow for small companies. The credentials guide in the openDRM repository walks through both.",
      },
    ],
  },
  {
    id: 'running',
    label: 'Running it',
    items: [
      {
        q: 'What do I need to run it?',
        a: 'Go, to build it from source with go build -o bin/opendrm ./cmd/opendrm. Then an opendrm.json config (copy opendrm.example.json) and a token secret in OPENDRM_TOKEN_SECRET. It is a single program, server and CLI, with keys in a local file and no database.',
      },
      {
        q: 'Is there a prebuilt binary or container image?',
        a: 'No. There are no tagged releases and no prebuilt binaries or images; build from source. The current version is 0.1.0-dev.',
      },
      {
        q: 'Does it handle TLS?',
        a: 'No. It serves plain HTTP (port 8080 by default), so run it behind a proxy or CDN that terminates TLS.',
      },
      {
        q: 'Can I run more than one instance?',
        a: 'You can, but stream limits will not hold across them: active streams are tracked as leases in memory, per process.',
      },
    ],
  },
  {
    id: 'players',
    label: 'Players & devices',
    items: [
      {
        q: 'Which browsers and devices work today?',
        a: 'ClearKey covers Chrome, Firefox, Edge and Android. HLS AES-128 covers Safari and iOS. That is the coverage listed in the product README; it has not been independently tested. Both are software protection.',
      },
      {
        q: 'Why does my 1080p track not play?',
        a: 'Keys created with -hardware are never released to ClearKey or HLS AES-128. No hardware DRM system exists in openDRM yet, so nobody receives those keys today. For ClearKey the license leaves them out, so the player sticks to the tracks it has keys for. Widevine and FairPlay are planned for phase 3.',
      },
      {
        q: 'What does a refused request look like?',
        a: 'Every denial returns its reason: invalid_token, token_expired, not_entitled, device_revoked, geo_blocked, security_level, concurrency or unknown_key. Each decision is also logged as a JSON line to stdout.',
      },
    ],
  },
  {
    id: 'support',
    label: 'Support',
    items: [
      {
        q: 'Can I get paid support?',
        a: 'Not today. There are no support plans. Ask questions and report bugs in GitHub issues on the openDRM repository.',
      },
    ],
  },
]

const activeId = ref(categories[0]!.id)

const needle = computed(() => query.value.trim().toLowerCase())

const visibleItems = computed<FaqItem[]>(() => {
  if (!needle.value) return categories.find((c) => c.id === activeId.value)?.items ?? []
  return categories
    .flatMap((c) => c.items)
    .filter((item) => `${item.q} ${item.a ?? ''}`.toLowerCase().includes(needle.value))
})

function select(id: string) {
  activeId.value = id
  query.value = ''
}
</script>

<template>
  <section class="faq-page-body section">
    <nav class="categories" aria-label="FAQ categories">
      <button
        v-for="cat in categories"
        :key="cat.id"
        type="button"
        class="category"
        :class="{ on: !needle && activeId === cat.id }"
        :aria-pressed="!needle && activeId === cat.id"
        @click="select(cat.id)"
      >
        {{ cat.label }}
      </button>
    </nav>
    <!-- Keyed so the accordion's open rows reset whenever the list changes. -->
    <FaqAccordion
      :key="needle ? `q:${needle}` : activeId"
      :items="visibleItems"
      answer-width="760px"
      class="faq-page-list"
    />
  </section>
</template>

<style scoped>
.faq-page-body {
  display: flex;
  align-items: start;
  gap: 64px;
  padding-bottom: 80px;
}

.categories {
  display: flex;
  flex-direction: column;
  flex-shrink: 0;
  gap: 12px;
  width: 240px;
}

.category {
  padding-left: 10px;
  border-left: 3px solid transparent;
  color: var(--color-ink-muted);
  font-size: 15px;
  font-weight: 400;
  line-height: 18px;
}

.category:hover {
  color: var(--color-ink);
}

.category.on {
  border-left-color: var(--color-signal);
  color: var(--color-ink);
  font-weight: 700;
}

.faq-page-list {
  flex: 1 1 0%;
  min-width: 0;
}

@media (max-width: 1100px) {
  .faq-page-body {
    flex-direction: column;
    align-items: stretch;
    gap: 32px;
  }

  .categories {
    flex-direction: row;
    flex-wrap: wrap;
    width: auto;
  }
}
</style>
