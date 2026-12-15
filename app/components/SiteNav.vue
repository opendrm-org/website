<script setup lang="ts">
const props = defineProps<{ pro?: boolean }>()

const route = useRoute()
const items = computed(() => (props.pro ? proNav : mainNav))

function isActive(to: string) {
  if (/^https?:/.test(to) || to.includes('#') || to === '/') return false
  return route.path === to || route.path.startsWith(`${to}/`)
}
</script>

<template>
  <header class="nav section">
    <div class="left">
      <NuxtLink :to="pro ? '/pro' : '/'" class="brand">
        <SiteLogo :pro="pro" />
      </NuxtLink>
      <nav aria-label="Main">
        <ul class="links">
          <li v-for="item in items" :key="item.label">
            <NuxtLink :to="item.to" :class="{ active: isActive(item.to) }">{{ item.label }}</NuxtLink>
          </li>
        </ul>
      </nav>
    </div>

    <div class="actions">
      <template v-if="pro">
        <a href="#" class="btn-outline">Sign in</a>
        <NuxtLink to="/pricing" class="btn-signal">Talk to us</NuxtLink>
      </template>
      <template v-else>
        <a :href="GITHUB_REPO" class="btn-outline" target="_blank" rel="noopener">
          <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
            <path
              d="M8 0a8 8 0 0 0-2.53 15.59c.4.07.55-.17.55-.38v-1.33c-2.23.48-2.7-1.07-2.7-1.07-.36-.92-.89-1.17-.89-1.17-.73-.5.06-.49.06-.49.8.06 1.23.83 1.23.83.72 1.22 1.88.87 2.33.66.07-.52.28-.87.5-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.83-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82a7.6 7.6 0 0 1 4 0c1.53-1.03 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.28.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48v2.2c0 .21.15.46.55.38A8 8 0 0 0 8 0z"
              fill="#FFFFFF"
            />
          </svg>
          Star on GitHub
        </a>
        <NuxtLink to="/self-hosting" class="btn-signal">Get started</NuxtLink>
      </template>
    </div>
  </header>
</template>

<style scoped>
.nav {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-block: 22px;
  background: var(--color-ink);
  border-bottom: 1px solid var(--color-dark-rule);
}

.left {
  display: flex;
  align-items: center;
  gap: 48px;
}

.brand {
  display: flex;
}

.links {
  display: flex;
  align-items: center;
  gap: 28px;
}

.links a {
  display: inline-block;
  color: #FFFFFF;
  font-size: 15px;
  font-weight: 500;
  line-height: 18px;
  white-space: nowrap;
}

.links a:hover {
  color: var(--color-signal);
}

.links a.active {
  color: var(--color-signal);
  font-weight: 700;
}

.actions {
  display: flex;
  align-items: center;
  gap: 14px;
}

.btn-outline,
.btn-signal {
  display: flex;
  align-items: center;
  height: 36px;
  border-radius: 2px;
  font-size: 14px;
  line-height: 18px;
  white-space: nowrap;
}

.btn-outline {
  gap: 8px;
  padding-inline: 14px;
  border: 1px solid var(--color-dark-border);
  color: #FFFFFF;
  font-weight: 600;
}

.btn-outline svg {
  flex-shrink: 0;
}

.btn-outline:hover {
  border-color: #FFFFFF;
}

.btn-signal {
  padding-inline: 16px;
  background: var(--color-signal);
  color: var(--color-ink);
  font-weight: 700;
}

@media (max-width: 1100px) {
  .links {
    display: none;
  }
}
</style>
