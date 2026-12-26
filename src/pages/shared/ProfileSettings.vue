<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import AppIcon from '@/components/AppIcon.vue'
import DashboardLayout from '@/components/layout/DashboardLayout.vue'

const props = defineProps<{
  role: 'student' | 'teacher' | 'admin'
}>()

const profile = reactive({
  student: { name: 'Sophea Kim', email: 'sophea.kim@example.edu', phone: '+855 12 345 678', major: 'Information Technology' },
  teacher: { name: 'Sok Dara', email: 'sok.dara@example.edu', phone: '+855 12 765 432', major: 'Information Technology' },
  admin: { name: 'UniDoc Admin', email: 'admin@example.edu', phone: '+855 10 123 456', major: 'School administration' },
}[props.role])

const saved = ref(false)
const emailUpdates = ref(true)
const roleDescription = computed(() => ({
  student: 'Student account',
  teacher: 'Teacher account',
  admin: 'Administrator account',
})[props.role])

function saveProfile() {
  saved.value = true
}
</script>

<template>
  <DashboardLayout :role="role">
    <section class="page-heading">
      <div>
        <p class="eyebrow">ACCOUNT</p>
        <h1>Profile & Settings</h1>
        <p>Manage your demo profile information and preferences.</p>
      </div>
    </section>

    <div class="mock-notice">
      <AppIcon name="eye" />
      <span>Changes are held in this page only. They are not saved to a server or shared account.</span>
    </div>

    <section class="profile-layout">
      <aside class="panel profile-summary">
        <span class="profile-summary__avatar">{{ profile.name.split(' ').map((part) => part[0]).join('').slice(0, 2) }}</span>
        <h2>{{ profile.name }}</h2>
        <p>{{ roleDescription }}</p>
        <span class="profile-summary__status"><i></i> Demo profile</span>
        <div class="profile-summary__detail">
          <span>Department / Major</span>
          <strong>{{ profile.major }}</strong>
        </div>
      </aside>

      <form class="panel profile-form" @submit.prevent="saveProfile">
        <div class="profile-form__heading">
          <div>
            <h2>Personal information</h2>
            <p>Edit the fields below, then preview the local changes.</p>
          </div>
          <AppIcon name="settings" />
        </div>
        <label class="form-field">
          <span>Full name</span>
          <input v-model="profile.name" required maxlength="80" @input="saved = false" />
        </label>
        <label class="form-field">
          <span>Email address</span>
          <input v-model="profile.email" type="email" required @input="saved = false" />
        </label>
        <label class="form-field">
          <span>Phone number</span>
          <input v-model="profile.phone" type="tel" />
        </label>
        <label class="form-field">
          <span>Department / Major</span>
          <input v-model="profile.major" />
        </label>
        <label class="toggle-field">
          <span>
            <strong>Email updates</strong>
            <small>Show the preference in this local demo</small>
          </span>
          <input v-model="emailUpdates" type="checkbox" />
        </label>
        <div v-if="saved" class="form-message form-message--success" role="status">
          Demo profile updated locally. This change is not persistent.
        </div>
        <div class="form-actions">
          <button class="primary-button" type="submit">Save demo changes</button>
        </div>
      </form>
    </section>
  </DashboardLayout>
</template>
