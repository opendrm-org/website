<script setup lang="ts">
import { customers } from '~/data/customers'

useHead({ title: 'Case studies' })

const featured = customers.find((c) => c.featured)
</script>

<template>
  <div>
    <CustomersHero />
    <CustomersFeatured v-if="featured" :customer="featured" />
    <CustomersGrid />
    <CustomersSubmit />
  </div>
</template>
