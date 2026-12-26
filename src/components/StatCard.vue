<script setup lang="ts">
defineProps<{
  label: string
  value: string | number
  detail: string
  tone: 'blue' | 'green' | 'purple' | 'orange'
}>()
</script>

<template>
  <article class="stat-card">
    <div class="stat-card__icon" :class="`stat-card__icon--${tone}`">
      <slot name="icon" />
    </div>
    <div>
      <p>{{ label }}</p>
      <strong>{{ value }}</strong>
      <span>{{ detail }}</span>
    </div>
  </article>
</template>
