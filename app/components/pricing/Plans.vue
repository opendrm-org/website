<script setup lang="ts">
// The two ways to use openDRM under its LICENSE (BSL 1.1). The LICENSE file is binding; this is a summary.
const plans = [
  {
    tier: 'SELF-HOSTED',
    price: 'Free',
    per: null,
    desc: 'Production use by a single organization (one legal entity and the affiliates it controls). BSL 1.1 Additional Use Grant.',
    features: [
      'For video your organization owns or is licensed to distribute',
      'You do not host, operate or manage it for any third party',
      'You serve one tenant per deployment',
      'You do not offer it, or a product whose value derives substantially from it, as a hosted, managed, embedded or white-labelled service',
      "A contractor may run it for a client, in the client's own infrastructure, serving only that client",
      'Each version becomes Apache-2.0 four years after its first public release',
    ],
    cta: 'How to self-host',
    to: '/self-hosting',
    featured: true,
  },
  {
    tier: 'COMMERCIAL LICENSE',
    price: 'By agreement',
    per: null,
    desc: 'From the Licensor, Shipscale Software Solutions Private Limited.',
    features: [
      'Needed for any production use beyond the grant',
      'For example: hosting or operating openDRM for third parties',
      'Serving more than one tenant from one deployment',
      'Offering it as a hosted or managed service',
      'No published terms or contact address yet',
    ],
    cta: 'Ask on GitHub issues',
    to: GITHUB_ISSUES,
    featured: false,
  },
]
</script>

<template>
  <section class="pricing-plans section" aria-label="License options">
    <ul class="plan-list">
      <li v-for="plan in plans" :key="plan.tier" class="plan" :class="{ featured: plan.featured }">
        <div class="plan-head">
          <h2 class="tier">{{ plan.tier }}</h2>
          <p class="price">
            {{ plan.price }}<span v-if="plan.per" class="per">{{ plan.per }}</span>
          </p>
          <p class="desc">{{ plan.desc }}</p>
        </div>
        <ul class="features">
          <li v-for="f in plan.features" :key="f">{{ f }}</li>
        </ul>
        <NuxtLink :to="plan.to" class="plan-cta">{{ plan.cta }}</NuxtLink>
      </li>
    </ul>
  </section>
</template>

<style scoped>
.pricing-plans {
  padding-bottom: 24px;
}

.plan-list {
  display: flex;
}

.plan {
  display: flex;
  flex: 1 1 0%;
  flex-direction: column;
  gap: 20px;
  min-width: 0;
  padding: 28px 24px;
  border: 1px solid var(--color-rule);
}

.plan + .plan {
  border-left: 0;
}

.plan.featured {
  padding-top: 23px;
  border-top: 6px solid var(--color-signal);
  background: #FFFBE6;
}

.plan-head {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.tier {
  color: var(--color-ink-muted);
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.06em;
  line-height: 16px;
}

.price {
  flex-shrink: 0;
  min-height: 48px;
  color: var(--color-ink);
  font-family: var(--font-display);
  font-size: 48px;
  font-weight: 700;
  letter-spacing: -0.02em;
  line-height: 48px;
}

.per {
  color: var(--color-ink-muted);
  font-family: var(--font-sans);
  font-size: 16px;
  font-weight: 500;
  letter-spacing: 0;
}

.desc {
  flex-shrink: 0;
  min-height: 40px;
  color: var(--color-ink-muted);
  font-size: 14px;
  line-height: 20px;
}

.features {
  display: flex;
  flex-grow: 1;
  flex-direction: column;
  gap: 10px;
  padding-top: 18px;
  border-top: 1px solid var(--color-rule);
  color: var(--color-ink);
  font-size: 14px;
  line-height: 20px;
}

.plan-cta {
  display: flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  min-height: 48px;
  border: 2px solid var(--color-ink);
  border-radius: 2px;
  color: var(--color-ink);
  font-size: 15px;
  font-weight: 700;
  line-height: 20px;
}

.featured .plan-cta {
  background: var(--color-ink);
  color: #FFFFFF;
}

@media (max-width: 1100px) {
  .plan-list {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
  }

  .plan + .plan {
    border-left: 1px solid var(--color-rule);
  }
}

@media (max-width: 640px) {
  .plan-list {
    grid-template-columns: 1fr;
  }
}
</style>
