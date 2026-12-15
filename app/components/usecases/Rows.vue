<script setup lang="ts">
// Only what phase 1 does. `highlight` tags are the yellow "planned" chips (roadmap phase, no dates).
const cases: {
  title: string
  body: string
  tags: { label: string; highlight?: boolean }[]
  link?: { label: string; to: string }
}[] = [
  {
    title: 'Online courses and e-learning',
    body: 'Only enrolled students get the key. Every license request needs a short-lived token your backend signs for that student and course, and a policy can require a claim such as plan=paid and cap how many streams one account plays at once across devices.',
    tags: [{ label: 'Per-course tokens' }, { label: 'Required claims' }, { label: 'Streams at once' }],
  },
  {
    title: 'Subscription streaming (OTT)',
    body: 'Gate titles on a plan claim and limit streams per account. Mark the 1080p key hardware-only and it is never released to ClearKey or HLS AES-128; with no hardware DRM built yet, that means nobody gets it today.',
    tags: [
      { label: 'Plan claims' },
      { label: 'Streams at once' },
      { label: 'Hardware-only keys' },
      { label: 'Widevine / FairPlay: planned · phase 3', highlight: true },
    ],
  },
  {
    title: 'Wellness, fitness and meditation apps',
    body: 'Subscription libraries on phones. openDRM serves ClearKey licenses to Android and HLS AES-128 keys to iOS, each behind a token tied to the subscriber.',
    tags: [{ label: 'Android · ClearKey' }, { label: 'iOS · HLS AES-128' }, { label: 'Short-lived tokens' }],
  },
  {
    title: 'Corporate training and internal video',
    body: 'Keep internal recordings on servers you run, with the content keys stored there too. Require a claim your backend sets, block countries through a header from your CDN, and read every allow or deny as a JSON line on stdout.',
    tags: [{ label: 'Self-hosted' }, { label: 'Required claims' }, { label: 'Blocked countries' }],
  },
  {
    title: 'Pay-per-view and rentals',
    body: 'Your backend signs playback tokens for a title only while the purchase is valid, and a policy rejects tokens older than its max_token_age.',
    tags: [{ label: 'Per-title tokens' }, { label: 'Token age limit' }],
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
