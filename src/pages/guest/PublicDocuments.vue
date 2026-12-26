<script setup lang="ts">
import { computed, ref } from 'vue'
import AppIcon from '@/components/AppIcon.vue'
import PublicLayout from '@/components/layout/PublicLayout.vue'
import { publicDocuments } from '@/data/mockData'

const searchQuery = ref('')
const subjectFilter = ref('All subjects')
const notice = ref('')

const subjects = computed(() => ['All subjects', ...new Set(publicDocuments.map((document) => document.subject))])
const filteredDocuments = computed(() => {
  const query = searchQuery.value.trim().toLowerCase()
  return publicDocuments.filter((document) => {
    const matchesQuery = !query || `${document.title} ${document.subject} ${document.uploader} ${document.description}`.toLowerCase().includes(query)
    const matchesSubject = subjectFilter.value === 'All subjects' || document.subject === subjectFilter.value
    return matchesQuery && matchesSubject
  })
})

function showDemoDownload(title: string) {
  const document = publicDocuments.find((item) => item.title === title)
  if (document?.file) {
    const url = URL.createObjectURL(document.file)
    const link = window.document.createElement('a')
    link.href = url
    link.download = document.file.name
    link.click()
    URL.revokeObjectURL(url)
    return
  }
  notice.value = `“${title}” is sample document information only. No real file is available to download in this frontend demo.`
}
</script>

<template>
  <PublicLayout>
    <section class="public-page-heading">
      <p class="eyebrow">OPEN LEARNING MATERIALS</p>
      <h1>Public Documents</h1>
      <p>Browse resources that are marked public in the sample UniDoc catalogue.</p>
    </section>
    <div class="mock-notice"><AppIcon name="eye" /><span>Only items explicitly marked Public appear here. Sample records contain metadata; files uploaded during this browser session can be downloaded locally.</span></div>

    <section class="public-catalogue">
      <div class="public-catalogue__toolbar">
        <label class="class-search"><AppIcon name="search" /><input v-model="searchQuery" type="search" placeholder="Search resources" aria-label="Search public resources" /></label>
        <label class="filter-select"><AppIcon name="filter" /><select v-model="subjectFilter" aria-label="Filter by subject"><option v-for="subject in subjects" :key="subject">{{ subject }}</option></select></label>
        <span class="toolbar-count">{{ filteredDocuments.length }} resources</span>
      </div>
      <div v-if="notice" class="inline-notice" role="status">
        {{ notice }}
        <button type="button" aria-label="Dismiss message" @click="notice = ''"><AppIcon name="close" /></button>
      </div>

      <div v-if="filteredDocuments.length" class="public-document-grid">
        <article v-for="document in filteredDocuments" :key="document.id" class="public-document-card">
          <div class="public-document-card__top">
            <span class="file-icon" :class="`file-icon--${document.fileType.toLowerCase()}`">{{ document.fileType }}</span>
            <span class="public-tag"><AppIcon name="eye" /> Public</span>
          </div>
          <p class="eyebrow">{{ document.subject }}</p>
          <h2>{{ document.title }}</h2>
          <p class="public-document-card__description">{{ document.description }}</p>
          <div class="public-document-card__meta"><span>Shared by {{ document.uploader }}</span><span>{{ document.downloads }} views</span></div>
          <div class="public-document-card__actions">
            <RouterLink :to="`/public/documents/${document.id}`" class="subtle-button">View details</RouterLink>
            <button class="public-download-button" type="button" @click="showDemoDownload(document.title)"><AppIcon name="download" /> Download</button>
          </div>
        </article>
      </div>
      <div v-else class="classes-empty-state public-empty-state">
        <span class="classes-empty-state__icon"><AppIcon name="search" /></span>
        <h3>No public documents found</h3>
        <p>Try a different search or subject.</p>
      </div>
    </section>
  </PublicLayout>
</template>
