<script setup lang="ts">
import AppIcon from '@/components/AppIcon.vue'
</script>

<template>
  <div class="public-shell">
    <header class="public-header">
      <RouterLink to="/" class="public-brand">
        <span class="brand-mark">U</span>
        <span><strong>UniDoc</strong><small>School Portal</small></span>
      </RouterLink>
      <nav class="public-nav" aria-label="Public navigation">
        <RouterLink to="/" class="public-nav__link">Home</RouterLink>
        <RouterLink to="/public/documents" class="public-nav__link">Public Documents</RouterLink>
      </nav>
      <div class="public-header__actions"><RouterLink to="/register" class="public-nav__link">Register</RouterLink><RouterLink to="/login" class="public-login-link">Log in <AppIcon name="chevron" /></RouterLink></div>
    </header>

    <main class="public-main">
      <slot />
    </main>

    <footer class="public-footer">
      <div><strong>UniDoc</strong><span>School document sharing portal</span></div>
      <span>Frontend demo · Sample content only</span>
    </footer>
  </div>
</template>
