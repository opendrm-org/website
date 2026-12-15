<script setup lang="ts">
// "open" wordmark with the padlock ring in place of the "o", the yellow DRM plate,
// and an optional outlined PRO tag (pro.open-drm.com).
defineProps<{ pro?: boolean }>()
</script>

<template>
  <span class="logo" aria-label="openDRM">
    <span class="open">
      <span class="open-text" aria-hidden="true"><span class="ghost">o</span>pen</span>
      <svg class="ring" width="9.9" height="16.4" viewBox="0 0 64 106" aria-hidden="true">
        <path
          d="M55 23.6A24.5 24.5 0 0 1 56.5 32V74A24.5 24.5 0 0 1 7.5 74V32A24.5 24.5 0 0 1 38.3 8.3"
          fill="none"
          stroke="var(--color-signal)"
          stroke-width="15"
        />
        <circle cx="32" cy="44" r="8.5" fill="var(--color-signal)" />
        <path d="M28 48h8l3.5 20h-15z" fill="var(--color-signal)" />
      </svg>
    </span>
    <span class="plate" aria-hidden="true">DRM</span>
    <span v-if="pro" class="pro" aria-hidden="true">PRO</span>
  </span>
</template>

<style scoped>
.logo {
  display: inline-flex;
  align-items: center;
  gap: 7px;
}

.open {
  position: relative;
  display: flex;
}

.open-text {
  color: #FFFFFF;
  font-family: var(--font-display);
  font-size: 31px;
  line-height: 31px;
}

.ghost {
  color: transparent;
}

.ring {
  position: absolute;
  left: 1.4px;
  top: 11.8px;
}

.plate {
  display: flex;
  align-items: center;
  padding-inline: 6px;
  border-radius: 3px;
  background: var(--color-signal);
  color: var(--color-ink);
  font-family: var(--font-display);
  font-size: 24px;
  font-weight: 800;
  letter-spacing: 0.01em;
  line-height: 28px;
}

.pro {
  padding: 3px 7px;
  border: 1.5px solid #FFFFFF;
  border-radius: 2px;
  color: #FFFFFF;
  font-family: var(--font-sans);
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.1em;
  line-height: 14px;
}
</style>
