<script setup lang="ts">
useHead({ title: 'FAQ & community' })

const query = ref('')
</script>

<template>
  <div>
    <FaqHero v-model="query" />
    <FaqBody v-model:query="query" />
    <FaqCommunity />
  </div>
</template>
