<script setup lang="ts">
const points = [
  {
    lead: 'No per-license, per-play or per-device fees.',
    body: 'Stream limits are capacity, not a meter. If you outgrow one, we move you up a plan; we never bill a viewer.',
  },
  {
    lead: 'Your DRM credentials.',
    body: 'Widevine, FairPlay and PlayReady agreements stay in your name. We help you get them.',
  },
  { lead: 'Leave any time.', body: 'Export your keys and move to self-hosted with no re-encoding.' },
]
</script>

<template>
  <section class="pricing-every section" aria-labelledby="pricing-every-title">
    <h2 id="pricing-every-title" class="title">On every plan</h2>
    <div class="body">
      <ul class="points">
        <li v-for="p in points" :key="p.lead">
          <strong class="lead">{{ p.lead }}</strong> {{ p.body }}
        </li>
      </ul>
      <p class="note">Prices in US dollars. Customers in India are billed in rupees with GST. Annual billing saves two months.</p>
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
