<script setup lang="ts">
const systems: {
  name: string
  badge: string
  tone: 'granted' | 'signal'
  devices: string
  facts: [string, string][]
}[] = [
  // Credential facts follow docs/getting-drm-credentials.md in the product repo.
  {
    name: 'Widevine',
    badge: 'Planned · phase 3',
    tone: 'signal',
    devices: 'Google · Chrome, Firefox, Edge, Android',
    facts: [
      ['What you get', 'Test, then Production credentials'],
      ['Cost from Google', 'No fee; license agreement required'],
      ['Who applies', 'Your company'],
      ['Approval', 'Can be slow for small companies'],
    ],
  },
  {
    name: 'FairPlay',
    badge: 'Planned · phase 3',
    tone: 'signal',
    devices: 'Apple · Safari on Mac, every browser on iPhone and iPad, iOS apps',
    facts: [
      ['What you need', 'FPS certificate, private key, ASk'],
      ['Cost from Apple', 'In the Developer Program (US$99/yr)'],
      ['Who applies', 'The Account Holder'],
      ['Approval', 'A few days; some take longer'],
    ],
  },
]
</script>

<template>
  <section class="drm-cards section" aria-label="Hardware DRM systems">
    <article v-for="s in systems" :key="s.name" class="card">
      <div class="head">
        <h2 class="name">{{ s.name }}</h2>
        <span class="badge" :class="s.tone">{{ s.badge }}</span>
      </div>
      <p class="devices">{{ s.devices }}</p>
      <dl class="facts">
        <div v-for="[k, v] in s.facts" :key="k" class="fact">
          <dt>{{ k }}</dt>
          <dd>{{ v }}</dd>
        </div>
      </dl>
      <a :href="CREDENTIALS_GUIDE_URL" class="apply">How to apply →</a>
    </article>
  </section>
</template>

<style scoped>
.drm-cards {
  display: flex;
  gap: 24px;
  padding-block: 72px;
}

.card {
  display: flex;
  flex: 1 1 0%;
  flex-direction: column;
  gap: 18px;
  min-width: 0;
  padding: 32px;
  border: 2px solid var(--color-ink);
  border-radius: 2px;
}

.head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.name {
  color: var(--color-ink);
  font-family: var(--font-display);
  font-size: 40px;
  font-weight: 700;
  line-height: 48px;
}

.badge {
  padding: 4px 8px;
  border-radius: 2px;
  font-size: 12px;
  font-weight: 700;
  line-height: 16px;
  white-space: nowrap;
}

.badge.signal {
  background: var(--color-signal);
  color: var(--color-ink);
}

.badge.granted {
  background: var(--color-granted);
  color: #FFFFFF;
}

.devices {
  color: var(--color-ink-muted);
  font-size: 14px;
  line-height: 18px;
}

.facts {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding-top: 14px;
  border-top: 1px solid var(--color-rule);
}

.fact {
  display: flex;
  justify-content: space-between;
  gap: 16px;
  font-size: 14px;
  line-height: 18px;
}

.fact dt {
  color: var(--color-ink-muted);
}

.fact dd {
  color: var(--color-ink);
  font-weight: 600;
  text-align: right;
}

.apply {
  align-self: start;
  color: var(--color-ink);
  font-size: 15px;
  font-weight: 600;
  line-height: 18px;
  text-decoration: underline 1px;
  text-underline-position: from-font;
}

@media (max-width: 1100px) {
  .drm-cards {
    flex-direction: column;
  }
}
</style>
