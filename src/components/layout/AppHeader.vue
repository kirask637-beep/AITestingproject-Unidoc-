<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import AppIcon from '@/components/AppIcon.vue'
import { mockNotifications } from '@/data/mockData'
import type { DashboardRole } from '@/types'

const props = defineProps<{
  role: DashboardRole
}>()

defineEmits<{
  openMenu: []
}>()

const router = useRouter()
const searchQuery = ref('')
const notificationsOpen = ref(false)
const userId = computed(() => {
  if (props.role === 'student') return 1
  if (props.role === 'teacher') return 2
  return null
})
const notifications = computed(() =>
  mockNotifications.filter(
    (notification) =>
      notification.recipientId === undefined || notification.recipientId === userId.value,
  ),
)

const profile = computed(() => {
  const profiles = {
    student: { name: 'Sophea Kim', initials: 'SK', label: 'Student' },
    teacher: { name: 'Sok Dara', initials: 'SD', label: 'Teacher' },
    admin: { name: 'UniDoc Admin', initials: 'UA', label: 'Administrator' },
  }

  return profiles[props.role]
})

const unreadCount = computed(
  () => notifications.value.filter((notification) => !notification.read).length,
)

function searchDocuments() {
  const query = searchQuery.value.trim()
  if (!query) return

  router.push({
    path: `/${props.role}/documents`,
    query: { q: query },
  })
}

function markNotificationRead(id: number) {
  const notification = mockNotifications.find((item) => item.id === id)
  if (notification) notification.read = true
}

function markAllRead() {
  notifications.value.forEach((notification) => {
    notification.read = true
  })
}
</script>

<template>
  <header class="topbar">
    <div class="topbar__left">
      <button class="topbar__menu" type="button" aria-label="Open menu" @click="$emit('openMenu')">
        <AppIcon name="menu" />
      </button>
      <form class="search-box" role="search" @submit.prevent="searchDocuments">
        <AppIcon name="search" />
        <input
          v-model="searchQuery"
          type="search"
          placeholder="Search documents"
          aria-label="Search documents"
        />
      </form>
    </div>

    <div class="topbar__actions">
      <div class="notification-control">
        <button
          class="icon-button"
          type="button"
          aria-label="Notifications"
          :aria-expanded="notificationsOpen"
          @click="notificationsOpen = !notificationsOpen"
        >
          <AppIcon name="notification" />
          <span v-if="unreadCount" class="notification-dot"></span>
        </button>
        <section v-if="notificationsOpen" class="notification-panel" aria-label="Notifications">
          <div class="notification-panel__heading">
            <div>
              <strong>Notifications</strong>
              <span>{{ unreadCount }} unread</span>
            </div>
            <button type="button" class="notification-panel__mark" @click="markAllRead">
              Mark all read
            </button>
          </div>
          <button
            v-for="notification in notifications"
            :key="notification.id"
            type="button"
            class="notification-item"
            :class="{ 'notification-item--unread': !notification.read }"
            @click="markNotificationRead(notification.id)"
          >
            <span class="notification-item__dot"></span>
            <span>
              <strong>{{ notification.title }}</strong>
              <small>{{ notification.message }}</small>
              <time>{{ notification.time }}</time>
            </span>
          </button>
          <p class="notification-panel__demo">Demo notifications are stored only in this page session.</p>
        </section>
      </div>
      <RouterLink
        :to="`/${role}/profile`"
        class="profile-button"
        :aria-label="`Open ${profile.label} profile`"
      >
        <span class="avatar">{{ profile.initials }}</span>
        <span class="profile-button__text">
          <strong>{{ profile.name }}</strong>
          <small>{{ profile.label }}</small>
        </span>
      </RouterLink>
    </div>
  </header>
</template>
