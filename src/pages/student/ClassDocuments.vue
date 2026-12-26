<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRoute } from 'vue-router'
import AppIcon from '@/components/AppIcon.vue'
import DashboardLayout from '@/components/layout/DashboardLayout.vue'
import StatusBadge from '@/components/StatusBadge.vue'
import { approvalItems, classAssignments, classSharedDocuments, studentDocuments, teacherDocuments } from '@/data/mockData'
import { academicClasses, classAcademicLabels, classesForStudent, classesForTeacher } from '@/data/academicData'
import type { AssignmentSubmission, ClassSharedDocument, ClassAssignment } from '@/data/mockData'

const route = useRoute()
const props = withDefaults(defineProps<{ role?: 'student' | 'teacher' }>(), { role: 'student' })
const searchQuery = ref('')
const selectedCategory = ref('All categories')
const selectedDocument = ref<ClassSharedDocument | null>(null)
const notice = ref('')
const selectedFiles = ref<Record<number, File | undefined>>({})
const assignmentErrors = ref<Record<number, string>>({})
const assignmentNotices = ref<Record<number, string>>({})
const studentId = 1
const studentName = 'Sophea Kim'
const supportedFileTypes: Partial<Record<string, AssignmentSubmission['fileType']>> = {
  pdf: 'PDF',
  doc: 'DOC',
  docx: 'DOCX',
  ppt: 'PPT',
  pptx: 'PPTX',
}

const activeUserId = computed(() => props.role === 'teacher' ? 2 : studentId)
const selectedClass = computed(() => {
  const classId = Number(route.params.classId)
  const eligible = props.role === 'teacher' ? classesForTeacher(2) : classesForStudent(studentId)
  const course = eligible.find((item) => item.id === classId)
  if (!course) return undefined
  const labels = classAcademicLabels(course)
  const teachers = course.teacherIds.map((id) => id === 2 ? 'Mr. Sok Dara' : id === 4 ? 'Ms. Chan Maly' : 'Teacher')
  return { id: course.id, code: course.code, name: labels.subject, teacher: teachers.join(', '), major: labels.major, generation: labels.generation, academicYear: labels.academicYear, schedule: course.schedule, color: course.color, progress: course.progress }
})

const classDocuments = computed(() =>
  classSharedDocuments.filter((document) => document.classId === selectedClass.value?.id && (document.visibility !== 'Private' || document.uploaderId === activeUserId.value)),
)

const assignmentCards = computed(() =>
  classAssignments
    .filter((assignment) => assignment.classId === selectedClass.value?.id && (props.role === 'teacher' || assignment.publicationStatus === 'Published'))
    .map((assignment) => ({
      assignment,
      submission: approvalItems.find(
        (item) => item.assignmentId === assignment.id && item.studentId === studentId,
      ),
    })),
)

const categories = computed(() => [
  'All categories',
  ...new Set(classDocuments.value.map((document) => document.category)),
])

const filteredDocuments = computed(() => {
  const query = searchQuery.value.trim().toLowerCase()

  return classDocuments.value.filter((document) => {
    const matchesSearch =
      !query ||
      `${document.title} ${document.category} ${document.fileType}`.toLowerCase().includes(query)
    const matchesCategory =
      selectedCategory.value === 'All categories' ||
      document.category === selectedCategory.value

    return matchesSearch && matchesCategory
  })
})

function explainMockFile(document: ClassSharedDocument) {
  if (!document.file) {
    notice.value = `“${document.title}” is sample metadata only; no downloadable file is stored in this frontend demo.`
    return
  }
  const downloadUrl = URL.createObjectURL(document.file)
  const link = window.document.createElement('a')
  link.href = downloadUrl
  link.download = document.file.name
  link.click()
  URL.revokeObjectURL(downloadUrl)
}

function deleteSharedDocument(document: ClassSharedDocument) {
  if (document.uploaderId !== activeUserId.value) return
  const index = classSharedDocuments.findIndex((item) => item.id === document.id)
  if (index !== -1) classSharedDocuments.splice(index, 1)
  const ownDocuments = activeUserId.value === 1 ? studentDocuments : teacherDocuments
  const sharedIndex = ownDocuments.findIndex((item) => item.id === document.id)
  if (sharedIndex !== -1) ownDocuments.splice(sharedIndex, 1)
  notice.value = 'Your class material was removed from this local demo.'
}

function selectAssignmentFile(assignmentId: number, event: Event) {
  const input = event.target as HTMLInputElement
  const file = input.files?.[0]
  delete assignmentErrors.value[assignmentId]
  delete assignmentNotices.value[assignmentId]

  if (!file) {
    delete selectedFiles.value[assignmentId]
    return
  }

  const extension = file.name.split('.').pop()?.toLowerCase() ?? ''
  if (!supportedFileTypes[extension]) {
    delete selectedFiles.value[assignmentId]
    input.value = ''
    assignmentErrors.value[assignmentId] = 'Choose a PDF, DOC, DOCX, PPT, or PPTX file.'
    return
  }

  if (file.size > 10 * 1024 * 1024) {
    delete selectedFiles.value[assignmentId]
    input.value = ''
    assignmentErrors.value[assignmentId] = 'The demo submission limit is 10 MB.'
    return
  }

  selectedFiles.value[assignmentId] = file
}

function submitAssignment(assignment: ClassAssignment) {
  const file = selectedFiles.value[assignment.id]
  const studentClass = selectedClass.value

  if (!file || !studentClass) {
    assignmentErrors.value[assignment.id] = 'Choose a completed assignment file before submitting.'
    return
  }

  const extension = file.name.split('.').pop()?.toLowerCase() ?? ''
  const fileType = supportedFileTypes[extension]
  if (!fileType) {
    assignmentErrors.value[assignment.id] = 'Choose a PDF, DOC, DOCX, PPT, or PPTX file.'
    return
  }

  const existingSubmission = approvalItems.find(
    (item) => item.assignmentId === assignment.id && item.studentId === studentId,
  )
  const submissionDetails = {
    assignmentId: assignment.id,
    studentId,
    classId: studentClass.id,
    assignmentTitle: assignment.title,
    fileName: file.name,
    student: studentName,
    className: studentClass.name,
    submittedAt: new Intl.DateTimeFormat('en-US', { dateStyle: 'medium' }).format(new Date()),
    fileType,
    status: 'Pending Review' as const,
    rejectionReason: undefined,
    file,
  }

  if (existingSubmission) {
    Object.assign(existingSubmission, submissionDetails)
  } else {
    const nextId = Math.max(0, ...approvalItems.map((item) => item.id)) + 1
    approvalItems.unshift({ id: nextId, ...submissionDetails })
  }

  delete selectedFiles.value[assignment.id]
  delete assignmentErrors.value[assignment.id]
  assignmentNotices.value[assignment.id] = 'Your work was submitted and is waiting for teacher review.'
}
</script>

<template>
  <DashboardLayout :role="role">
    <section v-if="selectedClass" class="class-documents-page">
      <div class="class-documents-back">
        <RouterLink to="/student/classes" class="text-link">
          <AppIcon name="chevron" class="back-chevron" />
          Back to My Classes
        </RouterLink>
      </div>

      <section class="page-heading class-documents-heading">
        <div>
          <p class="eyebrow">{{ role === 'teacher' ? 'TEACHER WORKSPACE · CLASS DETAILS' : 'YOUR LEARNING · CLASS DOCUMENTS' }}</p>
          <h1>{{ selectedClass.name }}</h1>
          <p>{{ role === 'teacher' ? 'Class materials and assignments for your teaching group.' : 'Documents and published assignments shared with this class.' }}</p>
        </div>
        <span class="class-documents-code">{{ selectedClass.code }}</span>
      </section>

      <section class="panel class-details-panel" aria-label="Class information">
        <div><span>Major</span><strong>{{ selectedClass.major }}</strong></div>
        <div><span>Generation</span><strong>{{ selectedClass.generation }}</strong></div>
        <div><span>Academic year</span><strong>{{ selectedClass.academicYear }}</strong></div>
        <div><span>Teacher</span><strong>{{ selectedClass.teacher }}</strong></div>
      </section>

      <div class="mock-notice">
        <AppIcon name="eye" />
        <span>Class materials and assignment files are local demo data. Submissions and review updates stay in memory and clear when this page is refreshed.</span>
      </div>

      <section class="panel class-documents-panel">
        <div class="class-documents-toolbar">
          <div>
            <h2>Class Materials</h2>
            <p>
              {{ classDocuments.length }}
              {{ classDocuments.length === 1 ? 'document' : 'documents' }} shared with this class
            </p>
          </div>
          <label class="class-search">
            <AppIcon name="search" />
            <input
              v-model="searchQuery"
              type="search"
              placeholder="Search documents"
              aria-label="Search class documents"
            />
          </label>
          <RouterLink :to="`/${role}/upload?classId=${selectedClass.id}`" class="primary-button class-material-upload"><AppIcon name="upload" /> Share material</RouterLink>
        </div>

        <div class="document-categories" aria-label="Document categories">
          <button
            v-for="category in categories"
            :key="category"
            type="button"
            :class="{ 'document-category--active': selectedCategory === category }"
            @click="selectedCategory = category"
          >
            {{ category }}
          </button>
        </div>

        <div v-if="notice" class="inline-notice" role="status">
          {{ notice }}
          <button type="button" aria-label="Dismiss message" @click="notice = ''">
            <AppIcon name="close" />
          </button>
        </div>

        <div v-if="filteredDocuments.length" class="class-document-list">
          <article
            v-for="document in filteredDocuments"
            :key="document.id"
            class="class-document-row"
          >
            <span class="file-icon" :class="`file-icon--${document.fileType.toLowerCase()}`">
              {{ document.fileType }}
            </span>
            <div class="class-document-row__info">
              <h3>{{ document.title }}</h3>
              <div class="class-document-row__meta">
                <span>{{ document.category }}</span>
                <span>{{ document.fileType }}</span>
                <span>Uploaded {{ document.uploadedAt }}</span>
              </div>
            </div>
            <div class="class-document-row__actions">
              <button type="button" class="subtle-button" @click="selectedDocument = document">
                <AppIcon name="eye" />
                View
              </button>
              <button
                type="button"
                class="subtle-button"
                @click="explainMockFile(document)"
              >
                <AppIcon name="download" />
                Download
              </button>
              <button v-if="document.uploaderId === activeUserId" type="button" class="subtle-button" @click="deleteSharedDocument(document)"><AppIcon name="close" /> Delete</button>
            </div>
          </article>
        </div>
        <div v-else class="classes-empty-state">
          <span class="classes-empty-state__icon"><AppIcon name="search" /></span>
          <h3>{{ classDocuments.length ? 'No documents match' : 'No documents shared yet' }}</h3>
          <p>
            {{
              classDocuments.length
                ? 'Try another search or document category.'
                : 'Documents shared with this class will appear here.'
            }}
          </p>
        </div>
      </section>

      <section class="panel class-assignments-panel" aria-label="Assignments">
        <div class="class-documents-toolbar">
          <div>
            <h2>Assignments</h2>
            <p>{{ assignmentCards.length }} assignments for this class</p>
          </div>
          <RouterLink v-if="role === 'teacher'" to="/teacher/assignments" class="primary-button"><AppIcon name="plus" /> Create assignment</RouterLink>
        </div>

        <div v-if="assignmentCards.length" class="class-assignment-list">
          <article
            v-for="card in assignmentCards"
            :key="card.assignment.id"
            class="class-assignment-card"
          >
            <div class="class-assignment-card__heading">
              <div>
                <p class="eyebrow">ASSIGNMENT</p>
                <h3>{{ card.assignment.title }}</h3>
              </div>
              <StatusBadge :status="card.submission?.status ?? 'Not Submitted'" />
            </div>

            <p class="class-assignment-card__instructions">{{ card.assignment.instructions }}</p>
            <p v-if="card.assignment.referenceDocuments.length" class="assignment-reference-list">Reference documents: {{ card.assignment.referenceDocuments.join(', ') }}</p>
            <p class="class-assignment-card__deadline">
              <AppIcon name="calendar" />
              Due {{ card.assignment.deadline }}
            </p>

            <div v-if="card.submission" class="assignment-submission-summary">
              <span class="file-icon" :class="`file-icon--${card.submission.fileType.toLowerCase()}`">
                {{ card.submission.fileType }}
              </span>
              <div>
                <strong>{{ card.submission.fileName }}</strong>
                <span>Submitted {{ card.submission.submittedAt }}</span>
              </div>
            </div>

            <div
              v-if="card.submission?.status === 'Rejected' && card.submission.rejectionReason"
              class="assignment-rejection-feedback"
            >
              <strong>Teacher feedback:</strong> {{ card.submission.rejectionReason }}
            </div>

            <form
              v-if="role === 'student' && (!card.submission || card.submission.status === 'Rejected')"
              class="assignment-submit-form"
              @submit.prevent="submitAssignment(card.assignment)"
            >
              <label class="assignment-file-picker">
                <input
                  type="file"
                  accept=".pdf,.doc,.docx,.ppt,.pptx"
                  :aria-label="`Choose completed work for ${card.assignment.title}`"
                  @change="selectAssignmentFile(card.assignment.id, $event)"
                />
                <AppIcon name="upload" />
                <span>{{ selectedFiles[card.assignment.id]?.name ?? 'Choose completed work (PDF, DOC, DOCX, PPT, PPTX)' }}</span>
              </label>
              <p v-if="assignmentErrors[card.assignment.id]" class="field-error" role="alert">
                {{ assignmentErrors[card.assignment.id] }}
              </p>
              <p v-if="assignmentNotices[card.assignment.id]" class="form-message form-message--success" role="status">
                {{ assignmentNotices[card.assignment.id] }}
              </p>
              <button
                type="submit"
                class="primary-button assignment-submit-button"
                :disabled="!selectedFiles[card.assignment.id]"
              >
                Submit assignment
              </button>
            </form>

            <p
              v-else-if="card.submission?.status === 'Submitted' || card.submission?.status === 'Pending Review'"
              class="assignment-waiting-message"
            >
              Your work has been received and is awaiting teacher review.
            </p>
          </article>
        </div>
        <div v-else class="classes-empty-state">
          <span class="classes-empty-state__icon"><AppIcon name="check" /></span>
          <h3>No assignments posted</h3>
          <p>Assignments shared with this class will appear here.</p>
        </div>
      </section>
    </section>

    <section v-else class="class-documents-not-found">
      <p class="eyebrow">CLASS NOT FOUND</p>
      <h1>This class could not be found.</h1>
      <p>Return to your classes and choose an enrolled class.</p>
      <RouterLink to="/student/classes" class="primary-button">Back to My Classes</RouterLink>
    </section>

    <div v-if="selectedDocument" class="dialog-backdrop" @click.self="selectedDocument = null">
      <section class="dialog-card" role="dialog" aria-modal="true" :aria-label="selectedDocument.title">
        <div class="dialog-card__heading">
          <div>
            <p class="eyebrow">MOCK CLASS DOCUMENT</p>
            <h2>{{ selectedDocument.title }}</h2>
          </div>
          <button
            type="button"
            class="icon-button icon-button--small"
            aria-label="Close document details"
            @click="selectedDocument = null"
          >
            <AppIcon name="close" />
          </button>
        </div>
        <p>{{ selectedDocument.description }}</p>
        <dl class="preview-details">
          <div><dt>Category</dt><dd>{{ selectedDocument.category }}</dd></div>
          <div><dt>File type</dt><dd>{{ selectedDocument.fileType }}</dd></div>
          <div><dt>Upload date</dt><dd>{{ selectedDocument.uploadedAt }}</dd></div>
        </dl>
        <p class="form-message form-message--info" role="status">
          This demo contains document details only. The file itself is not available.
        </p>
      </section>
    </div>
  </DashboardLayout>
</template>
