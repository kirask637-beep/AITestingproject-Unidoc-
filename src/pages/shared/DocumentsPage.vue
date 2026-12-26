<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import AppIcon from '@/components/AppIcon.vue'
import DashboardLayout from '@/components/layout/DashboardLayout.vue'
import StatusBadge from '@/components/StatusBadge.vue'
import { studentDocuments, teacherDocuments } from '@/data/mockData'
import type { StudentDocument } from '@/data/mockData'

const props = defineProps<{
  role: 'student' | 'teacher'
}>()

const route = useRoute()
const searchQuery = ref(typeof route.query.q === 'string' ? route.query.q : '')
const statusFilter = ref('All statuses')
const visibilityFilter = ref('All visibility')
const selectedDocument = ref<StudentDocument | null>(null)
const notice = ref('')

const documents = computed(() =>
  props.role === 'teacher' ? teacherDocuments : studentDocuments,
)

const filteredDocuments = computed(() => {
  const query = searchQuery.value.trim().toLowerCase()
  return documents.value.filter((document) => {
    const matchesQuery =
      !query ||
      `${document.title} ${document.subject} ${document.uploader}`.toLowerCase().includes(query)
    const matchesStatus = statusFilter.value === 'All statuses' || document.status === statusFilter.value
    const matchesVisibility =
      visibilityFilter.value === 'All visibility' || document.visibility === visibilityFilter.value

    return matchesQuery && matchesStatus && matchesVisibility
  })
})

watch(
  () => route.query.q,
  (query) => {
    searchQuery.value = typeof query === 'string' ? query : ''
  },
)

function explainMockFile(document: StudentDocument) {
  if (document.file) {
    const url = URL.createObjectURL(document.file)
    const link = window.document.createElement('a')
    link.href = url
    link.download = document.file.name
    link.click()
    URL.revokeObjectURL(url)
    return
  }
  notice.value = `“${document.title}” is sample metadata only; no downloadable file is stored in this frontend demo.`
}
</script>

<template>
  <DashboardLayout :role="role">
    <section class="page-heading">
      <div>
        <p class="eyebrow">{{ role.toUpperCase() }} WORKSPACE</p>
        <h1>Documents</h1>
        <p>Review document status and visibility in your workspace.</p>
      </div>
      <RouterLink :to="`/${role}/upload`" class="primary-button">
        <AppIcon name="plus" />
        Upload document
      </RouterLink>
    </section>

    <div class="mock-notice">
      <AppIcon name="eye" />
      <span>Newly shared files can be downloaded in this browser session. Older sample records contain metadata only.</span>
    </div>

    <section class="panel page-table-panel">
      <div class="list-toolbar">
        <label class="class-search">
          <AppIcon name="search" />
          <input v-model="searchQuery" type="search" placeholder="Search title, subject, or owner" aria-label="Search documents" />
        </label>
        <label class="filter-select">
          <AppIcon name="filter" />
          <select v-model="statusFilter" aria-label="Filter by status">
            <option>All statuses</option>
            <option>Approved</option>
            <option>Pending</option>
            <option>Rejected</option>
            <option>Shared</option>
          </select>
        </label>
        <label class="filter-select">
          <select v-model="visibilityFilter" aria-label="Filter by visibility">
            <option>All visibility</option>
            <option>Public</option>
            <option>Class-only</option>
            <option>Private</option>
          </select>
        </label>
      </div>

      <div v-if="notice" class="inline-notice" role="status">
        {{ notice }}
        <button type="button" aria-label="Dismiss message" @click="notice = ''"><AppIcon name="close" /></button>
      </div>

      <div v-if="filteredDocuments.length" class="document-table-wrap">
        <table class="document-table">
          <thead>
            <tr>
              <th>Document</th>
              <th>Subject</th>
              <th>Status</th>
              <th>Visibility</th>
              <th>Updated</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="document in filteredDocuments" :key="document.id">
              <td>
                <div class="document-name">
                  <span class="file-icon" :class="`file-icon--${document.fileType.toLowerCase()}`">{{ document.fileType }}</span>
                  <strong>{{ document.title }}</strong>
                </div>
              </td>
              <td>{{ document.subject }}</td>
              <td><StatusBadge :status="document.status" /></td>
              <td><span class="visibility-label">{{ document.visibility }}</span></td>
              <td>{{ document.submittedAt }}</td>
              <td class="table-actions">
                <button type="button" class="subtle-button" @click="selectedDocument = document">Details</button>
                <button type="button" class="row-action" aria-label="Explain sample file" @click="explainMockFile(document)">
                  <AppIcon name="download" />
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <div v-else class="classes-empty-state">
        <span class="classes-empty-state__icon"><AppIcon name="search" /></span>
        <h3>No documents match</h3>
        <p>Try changing your search or filters.</p>
      </div>
    </section>

    <div v-if="selectedDocument" class="dialog-backdrop" @click.self="selectedDocument = null">
      <section class="dialog-card" role="dialog" aria-modal="true" :aria-label="selectedDocument.title">
        <div class="dialog-card__heading">
          <div>
            <p class="eyebrow">MOCK DOCUMENT</p>
            <h2>{{ selectedDocument.title }}</h2>
          </div>
          <button type="button" class="icon-button icon-button--small" aria-label="Close details" @click="selectedDocument = null">
            <AppIcon name="close" />
          </button>
        </div>
        <p>{{ selectedDocument.description }}</p>
        <dl class="preview-details">
          <div><dt>Subject</dt><dd>{{ selectedDocument.subject }}</dd></div>
          <div><dt>Uploaded by</dt><dd>{{ selectedDocument.uploader }}</dd></div>
          <div><dt>Status</dt><dd>{{ selectedDocument.status }}</dd></div>
          <div><dt>Visibility</dt><dd>{{ selectedDocument.visibility }}</dd></div>
        </dl>
        <button class="primary-button" type="button" @click="explainMockFile(selectedDocument)">Check file availability</button>
        <p v-if="notice" class="form-message form-message--info" role="status">{{ notice }}</p>
      </section>
    </div>
  </DashboardLayout>
</template>
