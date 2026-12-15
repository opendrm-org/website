<script setup lang="ts">
const email = ref('')

function subscribe() {
  // TODO: not in design — no newsletter endpoint or confirmation copy exists yet.
}
</script>

<template>
  <header class="blog-header section">
    <div class="blog-header-heading">
      <p class="eyebrow">Blog</p>
      <h1 class="blog-header-title">Notes from the gate.</h1>
    </div>
    <form class="blog-subscribe" @submit.prevent="subscribe">
      <label for="blog-subscribe-email" class="visually-hidden">Email address</label>
      <input
        id="blog-subscribe-email"
        v-model="email"
        type="email"
        name="email"
        autocomplete="email"
        placeholder="your@email.com"
        class="blog-subscribe-input"
        required
      >
      <button type="submit" class="blog-subscribe-button">Subscribe</button>
      <!-- TODO: not in design — no RSS feed URL exists yet. -->
      <a href="#" class="blog-rss">RSS</a>
    </form>
  </header>
</template>

<style scoped>
.blog-header {
  display: flex;
  align-items: end;
  justify-content: space-between;
  gap: 40px;
  padding-top: 88px;
  padding-bottom: 40px;
}

.blog-header-heading {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.blog-header-title {
  color: var(--color-ink);
  font-family: var(--font-display);
  font-size: 80px;
  font-weight: 700;
  letter-spacing: -0.02em;
  line-height: 78px;
}

.blog-subscribe {
  display: flex;
  align-items: center;
  gap: 8px;
}

.blog-subscribe-input {
  flex-shrink: 0;
  width: 300px;
  height: 44px;
  padding-inline: 14px;
  border: 1px solid var(--color-ink);
  border-radius: 2px;
  background: var(--color-ground);
  color: var(--color-ink);
  font-size: 14px;
  line-height: 18px;
}

.blog-subscribe-input::placeholder {
  color: var(--color-ink-muted);
  opacity: 1;
}

.blog-subscribe-button {
  display: flex;
  align-items: center;
  height: 44px;
  padding-inline: 18px;
  border-radius: 2px;
  background: var(--color-ink);
  color: #FFFFFF;
  font-size: 14px;
  font-weight: 700;
  line-height: 18px;
}

.blog-rss {
  display: flex;
  align-items: center;
  height: 44px;
  padding-inline: 14px;
  border: 1px solid var(--color-rule);
  border-radius: 2px;
  color: var(--color-ink);
  font-family: var(--font-mono);
  font-size: 13px;
  line-height: 16px;
}

@media (max-width: 1100px) {
  .blog-header {
    flex-direction: column;
    align-items: flex-start;
  }
}

@media (max-width: 640px) {
  .blog-header-title {
    font-size: 56px;
    line-height: 56px;
  }

  .blog-subscribe {
    flex-wrap: wrap;
  }

  .blog-subscribe-input {
    flex-shrink: 1;
    width: 100%;
  }
}
</style>
