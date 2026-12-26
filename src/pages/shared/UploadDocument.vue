<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import AppIcon from '@/components/AppIcon.vue'
import DashboardLayout from '@/components/layout/DashboardLayout.vue'
import { academicGenerations, academicGroups, academicMajors, academicSubjects, classAcademicLabels, classesForStudent, classesForTeacher } from '@/data/academicData'
import { classSharedDocuments, publicDocuments, studentDocuments, teacherDocuments } from '@/data/mockData'

const props = defineProps<{ role: 'student' | 'teacher' }>()
const route = useRoute()
const title = ref('')
const description = ref('')
const selectedMajorId = ref('')
const selectedGenerationId = ref('')
const selectedYear = ref('')
const selectedSubjectId = ref('')
const selectedClassId = ref('')
const visibility = ref<'Class-only' | 'Private' | 'Public'>('Class-only')
const selectedFile = ref<File | null>(null)
const fileInput = ref<HTMLInputElement | null>(null)
const previewUrl = ref('')
const errorMessage = ref('')
const demoMessage = ref('')
const keepSelection = ref(false)
const userId = computed(() => props.role === 'student' ? 1 : 2)
const displayName = computed(() => props.role === 'student' ? 'Sophea Kim' : 'Mr. Sok Dara')
const availableClasses = computed(() => props.role === 'teacher' ? classesForTeacher(userId.value) : classesForStudent(userId.value))
const availableGroupIds = computed(() => new Set(availableClasses.value.map((course) => academicSubjects.find((item) => item.id === course.subjectId)?.groupId)))
const majorOptions = computed(() => academicMajors.filter((major) => academicGroups.some((group) => group.majorId === major.id && availableGroupIds.value.has(group.id))))
const generationOptions = computed(() => academicGenerations.filter((generation) => generation.majorId === Number(selectedMajorId.value) && academicGroups.some((group) => group.generationId === generation.id && availableGroupIds.value.has(group.id))))
const yearOptions = computed(() => academicGroups.filter((group) => group.majorId === Number(selectedMajorId.value) && group.generationId === Number(selectedGenerationId.value) && availableGroupIds.value.has(group.id)).map((group) => group.year).filter((year, index, list) => list.indexOf(year) === index).sort())
const subjectOptions = computed(() => academicSubjects.filter((subject) => {
  const group = academicGroups.find((item) => item.id === subject.groupId)
  return group && availableGroupIds.value.has(group.id) && group.majorId === Number(selectedMajorId.value) && group.generationId === Number(selectedGenerationId.value) && group.year === Number(selectedYear.value)
}))
const classOptions = computed(() => availableClasses.value.filter((course) => course.subjectId === Number(selectedSubjectId.value)))
const chosenClass = computed(() => classOptions.value.find((course) => String(course.id) === selectedClassId.value))

watch(selectedMajorId, () => { if (keepSelection.value) return; selectedGenerationId.value = ''; selectedYear.value = ''; selectedSubjectId.value = ''; selectedClassId.value = '' })
watch(selectedGenerationId, () => { if (keepSelection.value) return; selectedYear.value = ''; selectedSubjectId.value = ''; selectedClassId.value = '' })
watch(selectedYear, () => { if (keepSelection.value) return; selectedSubjectId.value = ''; selectedClassId.value = '' })
watch(selectedSubjectId, () => { if (keepSelection.value) return; selectedClassId.value = '' })

onMounted(async () => {
if (typeof route.query.classId === 'string') {
  const requested = availableClasses.value.find((course) => String(course.id) === route.query.classId)
  if (requested) {
    const subject = academicSubjects.find((item) => item.id === requested.subjectId)
    const group = academicGroups.find((item) => item.id === subject?.groupId)
    if (subject && group) {
      selectedMajorId.value = String(group.majorId)
      selectedGenerationId.value = String(group.generationId)
      selectedYear.value = String(group.year)
      selectedSubjectId.value = String(subject.id)
      selectedClassId.value = String(requested.id)
      keepSelection.value = true
      await nextTick()
      keepSelection.value = false
    }
  }
}
})

const maxFileSize = 10 * 1024 * 1024
const allowedExtensions = ['pdf', 'doc', 'docx', 'ppt', 'pptx', 'png', 'jpg', 'jpeg']

function clearPreviewUrl() {
  if (previewUrl.value) {
    URL.revokeObjectURL(previewUrl.value)
    previewUrl.value = ''
  }
}

function onFileSelected(event: Event) {
  const input = event.target as HTMLInputElement
  const file = input.files?.[0]
  errorMessage.value = ''
  demoMessage.value = ''
  clearPreviewUrl()
  if (!file) { selectedFile.value = null; return }
  const extension = file.name.split('.').pop()?.toLowerCase() ?? ''
  if (!allowedExtensions.includes(extension)) {
    selectedFile.value = null
    input.value = ''
    errorMessage.value = 'Choose a PDF, Word, PowerPoint, or image file.'
    return
  }
  if (file.size > maxFileSize) {
    selectedFile.value = null
    input.value = ''
    errorMessage.value = 'The demo preview limit is 10 MB.'
    return
  }
  selectedFile.value = file
  previewUrl.value = URL.createObjectURL(file)
}

function clearSelectedFile() {
  selectedFile.value = null
  clearPreviewUrl()
  if (fileInput.value) fileInput.value.value = ''
}

function submitDemo() {
  errorMessage.value = ''
  demoMessage.value = ''
  if (!selectedFile.value || !title.value.trim() || !chosenClass.value) {
    errorMessage.value = 'Add a title, choose your class, and select a file to continue.'
    return
  }
  const file = selectedFile.value
  const fileType = (file.name.split('.').pop() ?? 'pdf').toUpperCase() as 'PDF' | 'DOC' | 'DOCX' | 'PPT' | 'PPTX' | 'PNG' | 'JPG' | 'JPEG'
  const labels = classAcademicLabels(chosenClass.value)
  const documentId = Math.max(500, ...classSharedDocuments.map((item) => item.id)) + 1
  const uploadedAt = new Intl.DateTimeFormat('en-US', { dateStyle: 'medium' }).format(new Date())
  classSharedDocuments.unshift({ id: documentId, classId: chosenClass.value.id, uploaderId: userId.value, title: title.value.trim(), category: 'Shared materials', fileType, uploadedAt, description: description.value.trim(), visibility: visibility.value, file })
  const documentRecord = { id: documentId, title: title.value.trim(), subject: labels.subject, status: 'Shared' as const, submittedAt: uploadedAt, fileType, uploader: displayName.value, visibility: visibility.value, description: description.value.trim(), downloads: 0, file }
  ;(props.role === 'student' ? studentDocuments : teacherDocuments).unshift(documentRecord)
  if (visibility.value === 'Public') publicDocuments.unshift(documentRecord)
  demoMessage.value = `“${title.value.trim()}” is now listed in ${labels.subject}. The selected file remains local to this browser.`
  title.value = ''
  description.value = ''
  clearSelectedFile()
}

onBeforeUnmount(clearPreviewUrl)
</script>

<template>
  <DashboardLayout :role="role">
    <section class="page-heading"><div><p class="eyebrow">{{ role.toUpperCase() }} WORKSPACE</p><h1>Upload Document</h1><p>Share a normal learning document with one of your classes.</p></div></section>
    <div class="mock-notice"><AppIcon name="eye" /><span><strong>Class material:</strong> sharing creates a local mock record immediately; it does not enter assignment review and no file is sent to a server.</span></div>
    <section class="upload-layout">
      <form class="panel upload-form" @submit.prevent="submitDemo">
        <div class="upload-form__heading"><h2>Document details</h2><p>Choose the academic group and class you belong to or teach.</p></div>
        <label class="form-field"><span>Document title <b>*</b></span><input v-model="title" required maxlength="100" placeholder="e.g. Chapter 2 notes" /></label>
        <div class="academic-upload-selects">
          <label class="form-field"><span>Major <b>*</b></span><select v-model="selectedMajorId" required><option value="" disabled>Select major</option><option v-for="major in majorOptions" :key="major.id" :value="String(major.id)">{{ major.name }}</option></select></label>
          <label class="form-field"><span>Generation <b>*</b></span><select v-model="selectedGenerationId" required :disabled="!selectedMajorId"><option value="" disabled>Select generation</option><option v-for="generation in generationOptions" :key="generation.id" :value="String(generation.id)">Generation {{ generation.number }}</option></select></label>
          <label class="form-field"><span>Academic year <b>*</b></span><select v-model="selectedYear" required :disabled="!selectedGenerationId"><option value="" disabled>Select year</option><option v-for="year in yearOptions" :key="year" :value="String(year)">Year {{ year }}</option></select></label>
          <label class="form-field"><span>Subject / Class <b>*</b></span><select v-model="selectedSubjectId" required :disabled="!selectedYear"><option value="" disabled>Select subject</option><option v-for="subject in subjectOptions" :key="subject.id" :value="String(subject.id)">{{ subject.name }}</option></select></label>
          <label class="form-field"><span>Class section <b>*</b></span><select v-model="selectedClassId" required :disabled="!selectedSubjectId"><option value="" disabled>Select class</option><option v-for="course in classOptions" :key="course.id" :value="String(course.id)">{{ course.code }}</option></select></label>
        </div>
        <label class="form-field"><span>Description</span><textarea v-model="description" rows="4" maxlength="500" placeholder="Add a short description"></textarea></label>
        <label class="form-field"><span>Visibility</span><select v-model="visibility"><option value="Class-only">Class-only</option><option value="Private">Private</option><option value="Public">Public</option></select><small>Class-only is the default. Only explicitly public approved documents are listed publicly.</small></label>
        <label class="file-picker"><input ref="fileInput" type="file" accept=".pdf,.doc,.docx,.ppt,.pptx,.png,.jpg,.jpeg" @change="onFileSelected" /><span class="file-picker__icon"><AppIcon name="upload" /></span><strong>{{ selectedFile ? 'Choose a different file' : 'Choose a document' }}</strong><span>PDF, Word, PowerPoint, PNG, JPG · Up to 10 MB</span></label>
        <div v-if="selectedFile" class="selected-file"><span class="file-icon file-icon--pdf">{{ selectedFile.name.split('.').pop()?.toUpperCase() }}</span><div><strong>{{ selectedFile.name }}</strong><small>{{ (selectedFile.size / 1024 / 1024).toFixed(2) }} MB · Local preview only</small></div><button type="button" class="icon-button icon-button--small" aria-label="Remove file" @click="clearSelectedFile"><AppIcon name="close" /></button></div>
        <div v-if="errorMessage" class="form-message form-message--error" role="alert">{{ errorMessage }}</div><div v-if="demoMessage" class="form-message form-message--success" role="status">{{ demoMessage }}</div>
        <div class="form-actions"><button class="primary-button" type="submit">Share with class</button></div>
      </form>
      <aside class="panel upload-preview"><div class="upload-preview__heading"><span class="upload-preview__icon"><AppIcon name="documents" /></span><div><p class="eyebrow">LOCAL PREVIEW</p><h2>{{ title || 'Your document' }}</h2></div></div><p class="upload-preview__description">{{ description || 'Your description will appear here when you add it to the form.' }}</p><div v-if="selectedFile && selectedFile.type.startsWith('image/')" class="image-preview"><img :src="previewUrl" :alt="`Preview of ${selectedFile.name}`" /></div><a v-else-if="selectedFile && selectedFile.type === 'application/pdf'" class="preview-file-link" :href="previewUrl" target="_blank" rel="noopener noreferrer"><AppIcon name="eye" /> Open local PDF preview</a><div v-else class="preview-placeholder"><AppIcon name="documents" /><span>{{ selectedFile ? 'Preview is available for images and PDFs.' : 'Select a file to see its local preview.' }}</span></div><dl class="preview-details"><div><dt>Class</dt><dd>{{ chosenClass ? `${chosenClass.code} · ${classAcademicLabels(chosenClass).subject}` : 'Not selected' }}</dd></div><div><dt>Visibility</dt><dd>{{ visibility }}</dd></div><div><dt>State</dt><dd>Shared mock record</dd></div></dl></aside>
    </section>
  </DashboardLayout>
</template>
