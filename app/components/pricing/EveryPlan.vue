<script setup lang="ts">
const points = [
  {
    lead: 'No per-license, per-play or per-device fees.',
    body: 'Self-hosting under the grant carries no license fee, and no plan bills a viewer. Stream limits are a policy you set, not a meter.',
  },
  {
    lead: 'Your DRM credentials.',
    body: 'When Widevine and FairPlay arrive (planned · phase 3), a self-hosted server uses agreements in your name: Google charges no fee for Widevine, and FairPlay comes with the Apple Developer Program at US$99 a year.',
  },
  {
    lead: 'openDRM Cloud is not live yet.',
    body: 'Cloud prices, limits and the launch date are not final and will be published before launch. Stream limits on Cloud are capacity, not a meter: if you outgrow one, you move up a plan.',
  },
  {
    lead: 'The LICENSE file is binding.',
    body: 'This page is a summary. LICENSING.md is still a draft pending legal review.',
  },
]

const licenseUrl = LICENSE_URL
</script>

<template>
  <section class="pricing-every section" aria-labelledby="pricing-every-title">
    <h2 id="pricing-every-title" class="title">Good to know</h2>
    <div class="body">
      <ul class="points">
        <li v-for="p in points" :key="p.lead">
          <strong class="lead">{{ p.lead }}</strong> {{ p.body }}
        </li>
      </ul>
      <p class="note">
        Read the full text: <a :href="licenseUrl" class="note-link" target="_blank" rel="noopener">LICENSE (Business Source License 1.1)</a>.
      </p>
    </div>
  </section>
</template>

<style scoped>
.pricing-every {
  display: flex;
  align-items: start;
  gap: 48px;
  padding-top: 32px;
  padding-bottom: 96px;
}

.title {
  flex-shrink: 0;
  width: 260px;
  color: var(--color-ink);
  font-family: var(--font-display);
  font-size: 28px;
  font-weight: 700;
  line-height: 30px;
}

.body {
  display: flex;
  flex: 1 1 0%;
  flex-direction: column;
  gap: 14px;
}

.points {
  display: flex;
  flex-direction: column;
  gap: 14px;
  color: var(--color-ink);
  font-size: 16px;
  line-height: 24px;
}

.lead {
  font-weight: 700;
}

.note {
  color: var(--color-ink-muted);
  font-size: 14px;
  line-height: 20px;
}

.note-link {
  color: var(--color-ink);
  text-decoration: underline 1px;
  text-underline-position: from-font;
}

@media (max-width: 960px) {
  .pricing-every {
    flex-direction: column;
    gap: 20px;
  }

  .title {
    width: auto;
  }
}
</style>
