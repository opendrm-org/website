<script setup lang="ts">
// TODO: not in design: no trial-signup or contact destination exists yet, so those buttons point at '#'.
const TRIAL_URL = '#'
const CONTACT_URL = '#'

const plans = [
  {
    tier: 'SELF-HOSTED',
    price: 'Free',
    per: null,
    desc: 'For one organization, on your own servers. BSL 1.1.',
    features: [
      'Every DRM system, packaging and policies',
      'Console with 2FA and passkeys',
      '30-day audit log',
      'Community support on GitHub',
    ],
    cta: 'Deploy in 5 minutes',
    to: '/self-hosting',
    featured: false,
  },
  {
    tier: 'CLOUD · STARTER',
    price: '$99',
    per: ' /month',
    desc: 'We run it for you. One production instance.',
    features: [
      'Everything in Self-hosted',
      'Up to 2,000 streams at once',
      '3 team members, 1 region',
      'Daily backups, 99.9% uptime',
    ],
    cta: 'Start a 14-day trial',
    to: TRIAL_URL,
    featured: false,
  },
  {
    tier: 'CLOUD · GROWTH',
    price: '$399',
    per: ' /month',
    desc: 'Production and staging, with SSO for your team.',
    features: [
      'Everything in Starter',
      'Up to 20,000 streams at once',
      '10 team members, SSO, 1-year audit log',
      '99.95% uptime, reply in 1 business day',
    ],
    cta: 'Start a 14-day trial',
    to: TRIAL_URL,
    featured: true,
  },
  {
    tier: 'ENTERPRISE',
    price: 'Annual',
    per: null,
    desc: 'Self-hosted or a dedicated cloud, for platforms and studios.',
    features: [
      'Everything in Growth',
      'Multiple tenants and environments',
      'Custom roles, SCIM, SIEM export',
      'SLA, named engineer, early security notices',
    ],
    cta: 'Talk to us',
    to: CONTACT_URL,
    featured: false,
  },
]
</script>

<template>
  <section class="pricing-plans section" aria-label="Plans">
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
  height: 48px;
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
  height: 48px;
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
