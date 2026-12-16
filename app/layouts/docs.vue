<template>
  <div class="docs-layout">
    <DocsHeader />
    <slot />
  </div>
</template>

<style scoped>
.docs-layout {
  min-height: 100vh;
  background: var(--color-ground);
}
</style>
