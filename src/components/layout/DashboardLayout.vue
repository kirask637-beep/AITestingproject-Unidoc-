<script setup lang="ts">
import { ref } from 'vue'
import AppHeader from '@/components/layout/AppHeader.vue'
import AppSidebar from '@/components/layout/AppSidebar.vue'
import type { DashboardRole } from '@/types'

withDefaults(
  defineProps<{
    role?: DashboardRole
  }>(),
  {
    role: 'student',
  },
)

const sidebarOpen = ref(false)
</script>

<template>
  <div class="dashboard-shell">
    <button
      v-if="sidebarOpen"
      class="sidebar-overlay"
      type="button"
      aria-label="Close navigation"
      @click="sidebarOpen = false"
    ></button>

    <AppSidebar :open="sidebarOpen" :role="role" @close="sidebarOpen = false" />

    <div class="dashboard-main">
      <AppHeader :role="role" @open-menu="sidebarOpen = true" />
      <main class="dashboard-content">
        <slot />
      </main>
    </div>
  </div>
</template>
