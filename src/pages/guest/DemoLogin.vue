<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import AppIcon from '@/components/AppIcon.vue'
import PublicLayout from '@/components/layout/PublicLayout.vue'
import type { DashboardRole } from '@/types'

const router = useRouter()
const selectedRole = ref<DashboardRole>('student')

const workspacePaths: Record<DashboardRole, string> = {
  student: '/student/dashboard',
  teacher: '/teacher/dashboard',
  admin: '/admin/dashboard',
}

function openDemoWorkspace() {
  router.push(workspacePaths[selectedRole.value])
}
</script>

<template>
  <PublicLayout>
    <section class="login-page">
      <div class="login-intro">
        <p class="eyebrow">WELCOME TO UNIDOC</p>
        <h1>Choose a workspace to explore</h1>
        <p>This frontend-only demo uses temporary sample data. No account is created and no authentication is performed.</p>
        <div class="login-intro__point"><AppIcon name="check" /><span>Explore role-specific navigation and pages</span></div>
        <div class="login-intro__point"><AppIcon name="check" /><span>Try local form and approval interactions</span></div>
        <div class="login-intro__point"><AppIcon name="check" /><span>Changes do not persist after leaving the page</span></div>
      </div>
      <form class="panel login-card" @submit.prevent="openDemoWorkspace">
        <span class="login-card__icon"><AppIcon name="profile" /></span>
        <p class="eyebrow">DEMO ROLE PREVIEW</p>
        <h2>Open a workspace</h2>
        <label class="form-field"><span>Role</span><select v-model="selectedRole"><option value="student">Student</option><option value="teacher">Teacher</option><option value="admin">Admin</option></select></label>
        <div class="form-message form-message--info">This selection only navigates to demo pages. It does not secure or authenticate access.</div>
        <button class="primary-button login-submit" type="submit">Continue as {{ selectedRole }} <AppIcon name="chevron" /></button>
        <small class="login-local-note">No password needed · No details sent or stored</small>
      </form>
    </section>
  </PublicLayout>
</template>
