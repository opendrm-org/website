<script setup lang="ts">
const route = useRoute()
const items = mainNav

// Below 1280px the links live in a menu opened from the bar (nine links need about 1250px).
const open = ref(false)
watch(
  () => route.fullPath,
  () => (open.value = false),
)

function isActive(to: string) {
  if (/^https?:/.test(to) || to.includes('#') || to === '/') return false
  return route.path === to || route.path.startsWith(`${to}/`)
}
</script>

<template>
  <header class="nav section">
    <div class="left">
      <NuxtLink to="/" class="brand">
        <SiteLogo />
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
      <button
        type="button"
        class="menu-btn"
        :aria-expanded="open"
        aria-controls="mobile-menu"
        :aria-label="open ? 'Close menu' : 'Open menu'"
        @click="open = !open"
      >
        <svg v-if="!open" width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
          <path d="M3 5h14M3 10h14M3 15h14" stroke="#FFFFFF" stroke-width="1.75" />
        </svg>
        <svg v-else width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
          <path d="M4.5 4.5l11 11M15.5 4.5l-11 11" stroke="#FFFFFF" stroke-width="1.75" />
        </svg>
      </button>
    </div>

    <nav v-show="open" id="mobile-menu" class="menu" aria-label="Main menu">
      <ul>
        <li v-for="item in items" :key="item.label">
          <NuxtLink :to="item.to" :class="{ active: isActive(item.to) }">{{ item.label }}</NuxtLink>
        </li>
        <li class="menu-github">
          <a :href="GITHUB_REPO" target="_blank" rel="noopener">Star on GitHub ↗</a>
        </li>
      </ul>
    </nav>
  </header>
</template>

<style scoped>
.nav {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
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

.menu-btn {
  display: none;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  flex-shrink: 0;
  border: 1px solid var(--color-dark-border);
  border-radius: 2px;
}

.menu-btn:hover {
  border-color: #FFFFFF;
}

.menu {
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
  z-index: 50;
  padding: 4px var(--gutter) 20px;
  background: var(--color-ink);
  border-bottom: 1px solid var(--color-dark-rule);
}

.menu a {
  display: block;
  padding-block: 13px;
  border-bottom: 1px solid var(--color-dark-rule);
  color: #FFFFFF;
  font-size: 17px;
  font-weight: 500;
  line-height: 22px;
}

.menu a:hover,
.menu a.active {
  color: var(--color-signal);
}

.menu a.active {
  font-weight: 700;
}

.menu-github {
  display: none;
}

@media (min-width: 1281px) {
  .menu {
    display: none !important;
  }
}

@media (max-width: 1280px) {
  .left {
    gap: 0;
  }

  .links {
    display: none;
  }

  .menu-btn {
    display: flex;
  }
}

@media (max-width: 640px) {
  .nav {
    padding-block: 16px;
  }

  .actions {
    gap: 10px;
  }

  .actions .btn-outline {
    display: none;
  }

  .menu-github {
    display: block;
  }
}
</style>
