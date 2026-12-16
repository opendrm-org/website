<script setup lang="ts">
// "open" wordmark with the padlock ring in place of the "o", and the yellow DRM plate.
// tone "light" is the docs header version: ink text and ring, bordered plate, slightly smaller.
withDefaults(defineProps<{ tone?: "dark" | "light" }>(), { tone: "dark" })
</script>

<template>
  <span class="logo" :class="tone" aria-label="openDRM">
    <span class="open">
      <span class="open-text" aria-hidden="true"><span class="ghost">o</span>pen</span>
      <svg class="ring" width="9.9" height="16.4" viewBox="0 0 64 106" aria-hidden="true">
        <path
          d="M55 23.6A24.5 24.5 0 0 1 56.5 32V74A24.5 24.5 0 0 1 7.5 74V32A24.5 24.5 0 0 1 38.3 8.3"
          fill="none"
          :stroke="tone === 'light' ? 'var(--color-ink)' : 'var(--color-signal)'"
          stroke-width="15"
        />
        <circle cx="32" cy="44" r="8.5" :fill="tone === 'light' ? 'var(--color-ink)' : 'var(--color-signal)'" />
        <path d="M28 48h8l3.5 20h-15z" :fill="tone === 'light' ? 'var(--color-ink)' : 'var(--color-signal)'" />
      </svg>
    </span>
    <span class="plate" aria-hidden="true">DRM</span>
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

/* Docs header (Paper "docs.open-drm.com"): 28px wordmark, ink ring, plate with a 2px ink border. */
.light {
  gap: 6px;
}

.light .open-text {
  color: var(--color-ink);
  font-size: 28px;
  line-height: 28px;
}

.light .ring {
  width: 9px;
  height: 15px;
  left: 1.3px;
  top: 10.6px;
}

.light .plate {
  padding-inline: 5px;
  border: 2px solid var(--color-ink);
  font-size: 21px;
  line-height: 23px;
}
</style>
