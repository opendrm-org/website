<script setup lang="ts">
// What the Cloud portal is being built to do. None of it is live yet.
const items = [
  { title: 'Instances', body: 'Launch, suspend, resume and delete. Production on every plan, staging on Growth.' },
  { title: 'Usage', body: 'Licenses granted and denied, and peak streams per day, as a chart or a CSV.' },
  {
    title: 'Token secrets',
    body: 'Shown once at launch. Rotate any time, with a warning first because old tokens stop working at once.',
  },
  { title: 'Regions', body: 'Choose where your instance runs when you launch it. Region list to be announced.' },
  { title: 'Team and roles', body: 'Owners, admins, billing and members. Only owners, admins and billing see invoices.' },
  { title: 'Billing', body: 'One flat monthly invoice. Nothing on it is counted per license, per play or per device.' },
]
</script>

<template>
  <section class="portal section" aria-labelledby="portal-title">
    <div class="intro">
      <h2 id="portal-title" class="h-section">What's in the portal.</h2>
      <p class="aside">Being built now. Not planned for launch: export to self-hosted, single sign-on and two-factor sign-in.</p>
    </div>
    <ul class="list">
      <li v-for="item in items" :key="item.title" class="item">
        <h3 class="item-title">{{ item.title }}</h3>
        <p class="item-body">{{ item.body }}</p>
      </li>
    </ul>
  </section>
</template>

<style scoped>
.portal {
  display: flex;
  flex-direction: column;
  gap: 32px;
  padding-bottom: 88px;
}

.intro {
  display: flex;
  align-items: end;
  justify-content: space-between;
  gap: 40px;
}

.aside {
  flex-shrink: 0;
  width: 400px;
  color: var(--color-ink);
  font-size: 16px;
  line-height: 25px;
}

.list {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  border-top: 1px solid var(--color-rule);
  border-left: 1px solid var(--color-rule);
}

.item {
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-width: 0;
  padding: 28px;
  border-right: 1px solid var(--color-rule);
  border-bottom: 1px solid var(--color-rule);
}

.item-title {
  color: var(--color-ink);
  font-size: 17px;
  font-weight: 700;
  line-height: 22px;
}

.item-body {
  color: var(--color-ink-muted);
  font-size: 14px;
  line-height: 21px;
}

@media (max-width: 960px) {
  .intro {
    flex-direction: column;
    align-items: stretch;
    gap: 16px;
  }

  .aside {
    width: auto;
  }

  .list {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 640px) {
  .list {
    grid-template-columns: 1fr;
  }

  .item {
    padding: 20px;
  }
}
</style>
