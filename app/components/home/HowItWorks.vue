<script setup lang="ts">
const steps = [
  {
    title: 'Encrypt once',
    body: 'Point openDRM at your existing HLS or MP4. It writes CMAF files that every DRM system can play, keys stored in your KMS.',
    code: 'opendrm package s3://videos/course-3/',
  },
  {
    title: 'Sign a token',
    body: 'Your backend already knows who paid. It signs a 60-second playback token with our SDK and hands it to the player.',
    code: 'playback_token(user, "course-3")',
  },
  {
    title: 'Play anywhere',
    body: 'Browsers, Android, iPhone, smart TVs. openDRM checks your policy and answers in Widevine, FairPlay or PlayReady.',
    code: 'POST /v1/license/widevine → 200',
  },
]
</script>

<template>
  <section id="how-it-works" class="how section">
    <div class="intro">
      <div class="heading">
        <p class="eyebrow">How it works</p>
        <h2 class="h-section title">Three steps from open URL to protected stream.</h2>
      </div>
      <p class="aside">
        No change to how you transcode or where you store files. openDRM sits beside your app and answers the license
        requests.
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
