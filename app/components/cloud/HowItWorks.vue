<script setup lang="ts">
const steps = [
  {
    title: 'Pick a plan and a region',
    body: 'Sign up, name your organization and choose where your instance runs.',
    code: 'plan: starter · region: your pick',
  },
  {
    title: 'Launch',
    body: 'Your instance comes up on its own hostname, with its own keys, policies and token secret.',
    code: 'https://acme.cloud.open-drm.com',
  },
  {
    title: 'Sign tokens, play',
    body: "Your backend signs playback tokens with the instance's secret, exactly as with a self-hosted server. Players ask your instance for licenses.",
    code: 'playback_token(secret=s, user=u, title="ip-c3")',
  },
]
</script>

<template>
  <section class="how section">
    <div class="intro">
      <div class="heading">
        <p class="eyebrow">How it will work</p>
        <h2 class="h-section title">From sign-up to first license in one sitting.</h2>
      </div>
      <p class="aside">
        Nothing to build or deploy. The license API, tokens and policies are the ones in the docs, so you can start on a
        self-hosted server and move later.
      </p>
    </div>
    <ol class="steps">
      <li v-for="(step, i) in steps" :key="step.title" class="step">
        <span class="num">{{ i + 1 }}</span>
        <h3 class="step-title">{{ step.title }}</h3>
        <p class="step-body">{{ step.body }}</p>
        <code class="code-chip">{{ step.code }}</code>
      </li>
    </ol>
  </section>
</template>

<style scoped>
.how {
  display: flex;
  flex-direction: column;
  gap: 40px;
  padding-top: 96px;
  padding-bottom: 88px;
}

.intro {
  display: flex;
  align-items: end;
  justify-content: space-between;
  gap: 40px;
}

.heading {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.title {
  max-width: 640px;
}

.aside {
  flex-shrink: 0;
  width: 400px;
  color: var(--color-ink);
  font-size: 16px;
  line-height: 25px;
}

.steps {
  display: flex;
  border-top: 2px solid var(--color-ink);
}

.step {
  display: flex;
  flex: 1 1 0%;
  flex-direction: column;
  gap: 14px;
  padding: 28px 32px 0;
  border-left: 1px solid var(--color-rule);
}

.step:first-child {
  padding-left: 0;
  border-left: 0;
}

.step:last-child {
  padding-right: 0;
}

.num {
  color: var(--color-signal);
  font-family: var(--font-display);
  font-size: 64px;
  font-weight: 800;
  line-height: 60px;
}

.step-title {
  color: var(--color-ink);
  font-size: 22px;
  font-weight: 600;
  line-height: 28px;
}

.step-body {
  color: var(--color-ink-muted);
  font-size: 15px;
  line-height: 23px;
}

.code-chip {
  align-self: stretch;
  overflow-wrap: anywhere;
}

@media (max-width: 960px) {
  .intro,
  .steps {
    flex-direction: column;
    align-items: stretch;
  }

  .aside {
    width: auto;
  }

  .step,
  .step:first-child {
    padding: 28px 0 0;
    border-left: 0;
  }
}
</style>
