<script setup lang="ts">
import { computed } from 'vue'
import AppIcon from '@/components/AppIcon.vue'
import type { DashboardRole } from '@/types'

const props = defineProps<{
  open: boolean
  role: DashboardRole
}>()

defineEmits<{
  close: []
}>()

const roleNavigation = {
  student: {
    label: 'STUDENT MENU',
    links: [
      { label: 'Dashboard', icon: 'dashboard' as const, path: '/student/dashboard' },
      { label: 'My Classes', icon: 'classes' as const, path: '/student/classes' },
      { label: 'Upload Document', icon: 'upload' as const, path: '/student/upload' },
      { label: 'Documents', icon: 'documents' as const, path: '/student/documents' },
      { label: 'Profile & Settings', icon: 'profile' as const, path: '/student/profile' },
    ],
  },
  teacher: {
    label: 'TEACHER MENU',
    links: [
      { label: 'Dashboard', icon: 'dashboard' as const, path: '/teacher/dashboard' },
      { label: 'My Classes', icon: 'classes' as const, path: '/teacher/classes' },
      { label: 'Class Management', icon: 'academic' as const, path: '/teacher/class-management' },
      { label: 'Upload Document', icon: 'upload' as const, path: '/teacher/upload' },
      { label: 'Assignment Approval', icon: 'check' as const, path: '/teacher/approvals' },
      { label: 'Assignment Management', icon: 'academic' as const, path: '/teacher/assignments' },
      { label: 'Documents', icon: 'documents' as const, path: '/teacher/documents' },
      { label: 'Profile & Settings', icon: 'profile' as const, path: '/teacher/profile' },
    ],
  },
  admin: {
    label: 'ADMIN MENU',
    links: [
      { label: 'Dashboard', icon: 'dashboard' as const, path: '/admin/dashboard' },
      { label: 'User Management', icon: 'users' as const, path: '/admin/users' },
      { label: 'Academic Management', icon: 'academic' as const, path: '/admin/academic' },
      { label: 'Document Management', icon: 'documents' as const, path: '/admin/documents' },
      { label: 'Profile & Settings', icon: 'settings' as const, path: '/admin/profile' },
    ],
  },
}

const navigation = computed(() => roleNavigation[props.role])
</script>

<template>
  <aside class="sidebar" :class="{ 'sidebar--open': open }">
    <div class="sidebar__brand">
      <div class="brand-mark">U</div>
      <div>
        <strong>UniDoc</strong>
        <span>School Portal</span>
      </div>
      <button class="sidebar__close" type="button" aria-label="Close menu" @click="$emit('close')">
        <AppIcon name="menu" />
      </button>
    </div>

    <nav class="sidebar__nav" :aria-label="navigation.label">
      <p class="sidebar__label">{{ navigation.label }}</p>
      <RouterLink
        v-for="link in navigation.links"
        :key="link.path"
        :to="link.path"
        class="sidebar__link"
        @click="$emit('close')"
      >
        <AppIcon :name="link.icon" />
        <span>{{ link.label }}</span>
      </RouterLink>
    </nav>

    <div class="sidebar__footer">
      <a
        class="gmail-link"
        href="https://mail.google.com/"
        target="_blank"
        rel="noopener noreferrer"
      >
        <AppIcon name="mail" />
        <span>Open Gmail</span>
        <AppIcon class="gmail-link__external" name="external" />
      </a>
      <p class="sidebar__demo-label">DEMO WORKSPACE · MOCK DATA</p>
    </div>
  </aside>
</template>
