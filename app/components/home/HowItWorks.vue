<script setup lang="ts">
const steps = [
  {
    title: 'Create keys',
    body: 'One content key per title and track, each tied to a policy and wrapped with AES-256-GCM under a master key on your server. openDRM does not encrypt the video itself yet: the packager is planned for phase 2.',
    code: 'bin/opendrm keys create -title ip-c3 -track sd -policy paid-members',
  },
  {
    title: 'Sign a token',
    body: 'Your backend already knows who paid. It signs a short-lived HS256 playback token for that user and title, with the Python helper or your own JWT code, and hands it to the player.',
    code: 'playback_token(secret=s, user=u, title="ip-c3", claims={"plan": "paid"})',
  },
  {
    title: 'Player asks for the key',
    body: 'Chrome, Firefox, Edge and Android get a ClearKey license. Safari and iOS fetch an HLS AES-128 key. openDRM checks the policy first and names the reason when it says no.',
    code: 'POST /v1/license/clearkey · GET /v1/hls-key/{kid}',
  },
]
</script>

<template>
  <section id="how-it-works" class="how section">
    <div class="intro">
      <div class="heading">
        <p class="eyebrow">How it works</p>
        <h2 class="h-section title">Three steps from a key to a license.</h2>
      </div>
      <p class="aside">
        openDRM sits beside your app and answers license and key requests. Until the packager lands in phase 2,
        encrypting your video with those keys takes your own code against the key store.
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
