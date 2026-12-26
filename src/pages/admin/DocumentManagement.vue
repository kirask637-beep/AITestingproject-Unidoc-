<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import AppIcon from '@/components/AppIcon.vue'
import DashboardLayout from '@/components/layout/DashboardLayout.vue'
import StatusBadge from '@/components/StatusBadge.vue'
import { classSharedDocuments, publicDocuments, studentDocuments, teacherDocuments } from '@/data/mockData'
import type { StudentDocument } from '@/data/mockData'

const documents = computed(() => [...studentDocuments, ...teacherDocuments])
const route = useRoute()
const searchQuery = ref(typeof route.query.q === 'string' ? route.query.q : '')
const statusFilter = ref('All statuses')
const visibilityFilter = ref('All visibility')
const notice = ref('')

watch(
  () => route.query.q,
  (query) => {
    searchQuery.value = typeof query === 'string' ? query : ''
  },
)

const filteredDocuments = computed(() => {
  const query = searchQuery.value.trim().toLowerCase()
  return documents.value.filter((document) => {
    const matchesSearch = !query || `${document.title} ${document.subject} ${document.uploader}`.toLowerCase().includes(query)
    const matchesStatus = statusFilter.value === 'All statuses' || document.status === statusFilter.value
    const matchesVisibility = visibilityFilter.value === 'All visibility' || document.visibility === visibilityFilter.value
    return matchesSearch && matchesStatus && matchesVisibility
  })
})

function updateVisibility(document: StudentDocument, visibility: StudentDocument['visibility']) {
  if (visibility === 'Public' && document.status !== 'Approved' && document.status !== 'Shared') {
    notice.value = 'Only available documents can be marked public in this demo.'
    return
  }

  document.visibility = visibility
  const classRecord = classSharedDocuments.find((item) => item.id === document.id)
  if (classRecord) classRecord.visibility = visibility
  syncPublicCatalogue(document)
  notice.value = `Visibility updated for “${document.title}” in this local demo.`
}

function updateStatus(document: StudentDocument, status: StudentDocument['status']) {
  document.status = status
  if (status !== 'Approved' && status !== 'Shared' && document.visibility === 'Public') document.visibility = 'Private'
  syncPublicCatalogue(document)
  notice.value = `Review status updated for “${document.title}” in this local demo.`
}

function syncPublicCatalogue(document: StudentDocument) {
  const index = publicDocuments.findIndex((item) => item.id === document.id)
  if ((document.status === 'Approved' || document.status === 'Shared') && document.visibility === 'Public') {
    if (index === -1) publicDocuments.unshift({ ...document })
    else if (publicDocuments[index]) Object.assign(publicDocuments[index], document)
  } else if (index !== -1) {
    publicDocuments.splice(index, 1)
  }
}

function onStatusChange(document: StudentDocument, event: Event) {
  const value = (event.target as HTMLSelectElement).value
  if (value === 'Pending' || value === 'Approved' || value === 'Rejected' || value === 'Shared') {
    updateStatus(document, value)
  }
}

function onVisibilityChange(document: StudentDocument, event: Event) {
  const value = (event.target as HTMLSelectElement).value
  if (value === 'Private' || value === 'Class-only' || value === 'Public') {
    updateVisibility(document, value)
  }
}
</script>

<template>
  <DashboardLayout role="admin">
    <section class="page-heading">
      <div><p class="eyebrow">CONTENT ADMINISTRATION</p><h1>Document Management</h1><p>Moderate document status and visibility settings.</p></div>
      <span class="class-count"><span class="class-count__number">{{ documents.length }}</span><span>mock records</span></span>
    </section>
    <div class="mock-notice"><AppIcon name="eye" /><span>All document changes are temporary. Public visibility does not publish a real file.</span></div>

    <section class="panel page-table-panel">
      <div class="list-toolbar">
        <label class="class-search"><AppIcon name="search" /><input v-model="searchQuery" type="search" placeholder="Search title, subject, or owner" aria-label="Search all documents" /></label>
        <label class="filter-select"><AppIcon name="filter" /><select v-model="statusFilter" aria-label="Filter documents by status"><option>All statuses</option><option>Approved</option><option>Pending</option><option>Rejected</option></select></label>
        <label class="filter-select"><select v-model="visibilityFilter" aria-label="Filter documents by visibility"><option>All visibility</option><option>Public</option><option>Class-only</option><option>Private</option></select></label>
      </div>
      <div v-if="notice" class="inline-notice" role="status">{{ notice }}<button type="button" aria-label="Dismiss message" @click="notice = ''"><AppIcon name="close" /></button></div>
      <div class="document-table-wrap">
        <table class="document-table admin-documents-table">
          <thead><tr><th>Document</th><th>Owner</th><th>Review status</th><th>Visibility</th><th>Updated</th></tr></thead>
          <tbody>
            <tr v-for="document in filteredDocuments" :key="document.id">
              <td><div class="document-name"><span class="file-icon" :class="`file-icon--${document.fileType.toLowerCase()}`">{{ document.fileType }}</span><strong>{{ document.title }}</strong></div></td>
              <td>{{ document.uploader }}</td>
              <td><label class="table-select"><select :value="document.status" :aria-label="`Document status for ${document.title}`" @change="onStatusChange(document, $event)"><option>Shared</option><option>Pending</option><option>Approved</option><option>Rejected</option></select></label></td>
              <td><label class="table-select"><select :value="document.visibility" :aria-label="`Visibility for ${document.title}`" @change="onVisibilityChange(document, $event)"><option>Private</option><option>Class-only</option><option :disabled="document.status !== 'Approved'">Public</option></select></label></td>
              <td>{{ document.submittedAt }}</td>
            </tr>
            <tr v-if="!filteredDocuments.length"><td colspan="5" class="table-empty">No documents match the current filters.</td></tr>
          </tbody>
        </table>
      </div>
    </section>
  </DashboardLayout>
</template>
