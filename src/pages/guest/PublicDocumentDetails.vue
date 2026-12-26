<script setup lang="ts">
import { computed } from 'vue'
import { ref } from 'vue'
import { useRoute } from 'vue-router'
import AppIcon from '@/components/AppIcon.vue'
import PublicLayout from '@/components/layout/PublicLayout.vue'
import { publicDocuments } from '@/data/mockData'

const route = useRoute()
const document = computed(() =>
  publicDocuments.find((item) => item.id === Number(route.params.id)),
)
const notice = ref('')

function showDemoDownload() {
  if (document.value?.file) {
    const url = URL.createObjectURL(document.value.file)
    const link = window.document.createElement('a')
    link.href = url
    link.download = document.value.file.name
    link.click()
    URL.revokeObjectURL(url)
    return
  }
  notice.value = 'No real file is attached to this sample document in the frontend demo.'
}
</script>

<template>
  <PublicLayout>
    <section v-if="document" class="public-detail-wrap">
      <RouterLink to="/public/documents" class="back-link"><AppIcon name="chevron" /> Back to public documents</RouterLink>
      <article class="panel public-detail-card">
        <div class="public-detail-card__top">
          <span class="file-icon" :class="`file-icon--${document.fileType.toLowerCase()}`">{{ document.fileType }}</span>
          <span class="public-tag"><AppIcon name="eye" /> Public resource</span>
        </div>
        <p class="eyebrow">{{ document.subject }}</p>
        <h1>{{ document.title }}</h1>
        <p class="public-detail-card__description">{{ document.description }}</p>
        <dl class="public-detail-meta">
          <div><dt>Shared by</dt><dd>{{ document.uploader }}</dd></div>
          <div><dt>Last updated</dt><dd>{{ document.submittedAt }}</dd></div>
          <div><dt>File type</dt><dd>{{ document.fileType }}</dd></div>
          <div><dt>Views</dt><dd>{{ document.downloads }}</dd></div>
        </dl>
        <div class="mock-notice"><AppIcon name="eye" /><span>This is sample document metadata. The file itself is not included in the frontend demo.</span></div>
        <button class="primary-button" type="button" @click="showDemoDownload"><AppIcon name="download" /> Download sample</button>
        <p v-if="notice" class="form-message form-message--info" role="status">{{ notice }}</p>
      </article>
    </section>
    <section v-else class="public-not-found">
      <span class="classes-empty-state__icon"><AppIcon name="documents" /></span>
      <h1>Document not found</h1>
      <p>This public document is not in the sample catalogue.</p>
      <RouterLink to="/public/documents" class="primary-button">Browse public documents</RouterLink>
    </section>
  </PublicLayout>
</template>
