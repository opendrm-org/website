<script setup lang="ts">
// `highlight` tags are the yellow "coming in" chips.
const cases: {
  title: string
  body: string
  tags: { label: string; highlight?: boolean }[]
  link?: { label: string; to: string }
}[] = [
  {
    title: 'Online courses and e-learning',
    body: 'Stop course rips from showing up on Telegram. Limit each student to their devices, and keep paid lessons off public URLs.',
    tags: [{ label: 'Device limits' }, { label: 'Per-course entitlements' }, { label: 'Offline downloads' }],
    link: { label: "Read Happy Thoughts' story →", to: '/customers/happy-thoughts' },
  },
  {
    title: 'Subscription streaming (OTT)',
    body: 'Plans, stream limits and HD on hardware DRM only, which is what studios ask for in licensing deals.',
    tags: [{ label: 'Concurrent streams' }, { label: 'HDCP rules' }, { label: 'Smart TVs' }],
  },
  {
    title: 'Wellness, fitness and meditation apps',
    body: 'Mobile-first libraries on Expo or native apps, with downloads for offline practice that expire when the subscription does.',
    tags: [{ label: 'expo-video' }, { label: 'Expiring downloads' }],
  },
  {
    title: 'Corporate training and internal video',
    body: 'Keep board recordings and product roadmaps inside the company. Sign in with your SSO, run it inside your VPC.',
    tags: [{ label: 'Private network' }, { label: 'Audit log' }],
  },
  {
    title: 'Pay-per-view and live events',
    body: 'Short rental windows, key rotation during live streams, and one-click cut-off for leaked accounts.',
    tags: [{ label: 'Rental windows' }, { label: 'Live: v0.5', highlight: true }],
  },
]
</script>

<template>
  <section class="usecases-rows section">
    <ol class="case-list">
      <li v-for="(c, i) in cases" :key="c.title" class="case">
        <span class="num" :class="{ first: i === 0 }" aria-hidden="true">{{ String(i + 1).padStart(2, '0') }}</span>
        <div class="case-body">
          <h2 class="case-title">{{ c.title }}</h2>
          <p class="case-text">{{ c.body }}</p>
          <ul class="tags">
            <li v-for="t in c.tags" :key="t.label" class="tag" :class="{ highlight: t.highlight }">{{ t.label }}</li>
          </ul>
        </div>
        <NuxtLink v-if="c.link" :to="c.link.to" class="case-link">{{ c.link.label }}</NuxtLink>
      </li>
    </ol>
  </section>
</template>

<style scoped>
.usecases-rows {
  padding-bottom: 96px;
}

.case {
  display: flex;
  gap: 64px;
  padding-block: 56px;
}

.case + .case {
  border-top: 1px solid var(--color-rule);
}

.num {
  display: flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  width: 120px;
  height: 120px;
  border: 2px solid var(--color-ink);
  border-radius: 2px;
  background: var(--color-ground);
  color: var(--color-ink);
  font-family: var(--font-display);
  font-size: 44px;
  font-weight: 800;
  line-height: 54px;
}

.num.first {
  background: var(--color-signal);
}

.case-body {
  display: flex;
  flex: 1 1 0%;
  flex-direction: column;
  gap: 12px;
  min-width: 0;
}

.case-title {
  color: var(--color-ink);
  font-family: var(--font-display);
  font-size: 40px;
  font-weight: 700;
  line-height: 48px;
}

.case-text {
  max-width: 720px;
  color: var(--color-ink);
  font-size: 16px;
  line-height: 25px;
}

.tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.tag {
  flex-shrink: 0;
  /* 29px tall in the design (Paper adds a 1px inline-box strut below the label). */
  padding: 5px 10px 6px;
  border: 1px solid var(--color-rule);
  color: var(--color-ink);
  font-size: 13px;
  font-weight: 600;
  line-height: 16px;
}

.tag.highlight {
  border-color: var(--color-signal);
  background: var(--color-signal);
}

.case-link {
  flex-shrink: 0;
  align-self: center;
  color: var(--color-ink);
  font-size: 15px;
  font-weight: 600;
  line-height: 18px;
  text-decoration: underline 1px;
  text-underline-position: from-font;
}

@media (max-width: 960px) {
  .case {
    flex-direction: column;
    gap: 24px;
  }

  .case-link {
    align-self: flex-start;
  }
}
</style>
