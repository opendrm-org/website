<script setup lang="ts">
import { plans as allPlans, type PlanKind } from '~/data/plans'

// The LICENSE file is binding; the self-hosted card is a summary of its grant.
const props = defineProps<{ only?: PlanKind }>()
const plans = computed(() => (props.only ? allPlans.filter((p) => p.kind === props.only) : allPlans))
</script>

<template>
  <section class="pricing-plans section" :aria-label="only === 'cloud' ? 'Cloud plans' : 'Plans and licenses'">
    <ul class="plan-list">
      <li v-for="plan in plans" :key="plan.tier" class="plan" :class="{ featured: plan.featured }">
        <div class="plan-head">
          <h2 class="tier">
            {{ plan.tier }}<span v-if="plan.placeholder" class="tag">Coming soon</span>
          </h2>
          <p class="price" :class="{ tba: plan.placeholder }">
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

.tag {
  margin-left: 8px;
  padding: 2px 6px;
  border-radius: 2px;
  background: var(--color-signal);
  color: var(--color-ink);
  font-size: 10px;
  letter-spacing: 0.06em;
  vertical-align: 1px;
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

.price.tba {
  display: flex;
  align-items: end;
  font-size: 28px;
  line-height: 32px;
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

  /* Two columns: share the borders between neighbours. */
  .plan:nth-child(even) {
    border-left: 0;
  }

  .plan:nth-child(n + 3) {
    border-top: 0;
  }
}

@media (max-width: 640px) {
  .plan-list {
    grid-template-columns: 1fr;
  }

  .plan:nth-child(even) {
    border-left: 1px solid var(--color-rule);
  }

  .plan + .plan {
    border-top: 0;
  }
}
</style>
