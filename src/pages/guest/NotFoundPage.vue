<script setup lang="ts">
import AppIcon from '@/components/AppIcon.vue'
import PublicLayout from '@/components/layout/PublicLayout.vue'
</script>

<template>
  <PublicLayout>
    <section class="public-not-found">
      <span class="classes-empty-state__icon"><AppIcon name="search" /></span>
      <h1>Page not found</h1>
      <p>That page is not part of this UniDoc frontend demo.</p>
      <RouterLink to="/" class="primary-button">Return home</RouterLink>
    </section>
  </PublicLayout>
</template>
