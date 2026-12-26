<script setup lang="ts">
import { computed, ref } from 'vue'
import AppIcon from '@/components/AppIcon.vue'
import DashboardLayout from '@/components/layout/DashboardLayout.vue'
import { mockUsers } from '@/data/mockData'
import type { MockUser } from '@/data/mockData'

const users = ref<MockUser[]>(mockUsers.map((user) => ({ ...user })))
const searchQuery = ref('')
const roleFilter = ref('All roles')
const showAddForm = ref(false)
const formError = ref('')
const newUser = ref({
  name: '',
  email: '',
  role: 'Student' as MockUser['role'],
  major: 'Information Technology',
  generation: 'Generation 5',
  className: 'IT-G5-Y1',
})

const filteredUsers = computed(() => {
  const query = searchQuery.value.trim().toLowerCase()
  return users.value.filter((user) => {
    const matchesSearch = !query || `${user.name} ${user.email} ${user.major} ${user.className}`.toLowerCase().includes(query)
    const matchesRole = roleFilter.value === 'All roles' || user.role === roleFilter.value
    return matchesSearch && matchesRole
  })
})

function addUser() {
  formError.value = ''
  const name = newUser.value.name.trim()
  const email = newUser.value.email.trim()
  if (!name || !email) {
    formError.value = 'Enter a name and valid email to add a demo user.'
    return
  }

  users.value.unshift({
    id: Math.max(0, ...users.value.map((user) => user.id)) + 1,
    name,
    email,
    role: newUser.value.role,
    major: newUser.value.major,
    generation: newUser.value.generation,
    className: newUser.value.role === 'Student' ? newUser.value.className : '—',
    status: 'Active',
  })
  newUser.value.name = ''
  newUser.value.email = ''
  showAddForm.value = false
}

function toggleUserStatus(user: MockUser) {
  users.value = users.value.map((item) =>
    item.id === user.id
      ? { ...item, status: item.status === 'Active' ? 'Inactive' : 'Active' }
      : item,
  )
}
</script>

<template>
  <DashboardLayout role="admin">
    <section class="page-heading">
      <div>
        <p class="eyebrow">ADMINISTRATION</p>
        <h1>User Management</h1>
        <p>Search the sample directory and add or update demo accounts.</p>
      </div>
      <button class="primary-button" type="button" @click="showAddForm = !showAddForm">
        <AppIcon :name="showAddForm ? 'close' : 'plus'" />
        {{ showAddForm ? 'Close form' : 'Add user' }}
      </button>
    </section>

    <div class="mock-notice"><AppIcon name="eye" /><span>User updates are local to this browser page and are not saved to a real directory.</span></div>

    <form v-if="showAddForm" class="panel add-user-form" @submit.prevent="addUser">
      <div class="add-user-form__heading"><h2>New demo user</h2><span>Local-only record</span></div>
      <label class="form-field"><span>Full name</span><input v-model="newUser.name" required maxlength="80" /></label>
      <label class="form-field"><span>Email</span><input v-model="newUser.email" type="email" required /></label>
      <label class="form-field"><span>Role</span><select v-model="newUser.role"><option>Student</option><option>Teacher</option><option>Admin</option></select></label>
      <label class="form-field"><span>Major / Department</span><input v-model="newUser.major" /></label>
      <label class="form-field"><span>Generation</span><input v-model="newUser.generation" /></label>
      <label v-if="newUser.role === 'Student'" class="form-field"><span>Class</span><input v-model="newUser.className" /></label>
      <div v-if="formError" class="field-error form-error-wide" role="alert">{{ formError }}</div>
      <div class="form-actions"><button class="primary-button" type="submit">Add to demo directory</button></div>
    </form>

    <section class="panel page-table-panel">
      <div class="list-toolbar">
        <label class="class-search"><AppIcon name="search" /><input v-model="searchQuery" type="search" placeholder="Search users, email, or class" aria-label="Search users" /></label>
        <label class="filter-select"><AppIcon name="filter" /><select v-model="roleFilter" aria-label="Filter by role"><option>All roles</option><option>Student</option><option>Teacher</option><option>Admin</option></select></label>
        <span class="toolbar-count">{{ filteredUsers.length }} users</span>
      </div>
      <div class="document-table-wrap">
        <table class="document-table admin-table">
          <thead><tr><th>User</th><th>Role</th><th>Major / Department</th><th>Class</th><th>Status</th><th>Action</th></tr></thead>
          <tbody>
            <tr v-for="user in filteredUsers" :key="user.id">
              <td><div class="user-cell"><span class="user-cell__avatar">{{ user.name.split(' ').map((part) => part[0]).join('').slice(0, 2) }}</span><span><strong>{{ user.name }}</strong><small>{{ user.email }}</small></span></div></td>
              <td><span class="role-pill" :class="`role-pill--${user.role.toLowerCase()}`">{{ user.role }}</span></td>
              <td>{{ user.major }}</td>
              <td>{{ user.className }}</td>
              <td><span class="user-status" :class="`user-status--${user.status.toLowerCase()}`"><i></i>{{ user.status }}</span></td>
              <td><button class="subtle-button" type="button" @click="toggleUserStatus(user)">{{ user.status === 'Active' ? 'Deactivate' : 'Activate' }}</button></td>
            </tr>
            <tr v-if="!filteredUsers.length"><td colspan="6" class="table-empty">No users match the current search or filter.</td></tr>
          </tbody>
        </table>
      </div>
    </section>
  </DashboardLayout>
</template>
