<script setup lang="ts">
const reasons = [
  {
    lead: 'Keys are made where they are used.',
    rest: ' The packager asks your own license server for keys, so content keys never pass through a third party.',
  },
  {
    lead: 'Swap any stage.',
    rest: ' Keep MediaConvert, your own encoder or your CDN. Each stage talks to the next through open formats and webhooks.',
  },
  {
    lead: 'Your cloud or ours.',
    rest: ' Run the workers in your AWS or GCP account, or on openDRM Cloud. Same pipeline, same console.',
  },
  {
    lead: 'Priced by what you store and encode,',
    rest: ' never by who watches. A hit title costs you the same as a quiet one.',
  },
]
</script>

<template>
  <section class="pro-why section">
    <h2 class="title">Why one pipeline</h2>
    <ul class="reasons">
      <li v-for="r in reasons" :key="r.lead" class="reason">
        <strong>{{ r.lead }}</strong>{{ r.rest }}
      </li>
    </ul>
  </section>
</template>

<style scoped>
.pro-why {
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

.reasons {
  display: flex;
  flex: 1 1 0%;
  flex-direction: column;
  gap: 14px;
  min-width: 0;
}

.reason {
  color: var(--color-ink);
  font-size: 16px;
  line-height: 24px;
}

.reason strong {
  font-weight: 700;
}

@media (max-width: 960px) {
  .pro-why {
    flex-direction: column;
    gap: 20px;
  }

  .title {
    width: auto;
  }
}
</style>
