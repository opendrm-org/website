<script setup lang="ts">
import { happyThoughtsStory as story } from '~/data/customers'

useHead({ title: 'Case study: Happy Thoughts' })
</script>

<template>
  <div>
    <article>
      <CustomersStoryHero :title="story.title" :tags="story.tags" :stats="story.stats" />
      <CustomersStoryBody
        :facts="story.facts"
        :problem="story.problem"
        :plan="story.plan"
        :quote="story.quote"
        :quote-note="story.quoteNote"
      />
    </article>
    <FinalCta />
  </div>
</template>
