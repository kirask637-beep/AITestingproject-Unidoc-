<script setup lang="ts">
import { computed, ref } from 'vue'
import AppIcon from '@/components/AppIcon.vue'
import DashboardLayout from '@/components/layout/DashboardLayout.vue'
import { academicClasses, classAcademicLabels, classesForTeacher, groupForSubject } from '@/data/academicData'
import { classAssignments } from '@/data/mockData'

const teacherId = 2
const classId = ref('')
const title = ref('')
const instructions = ref('')
const deadline = ref('')
const references = ref<string[]>([])
const editingId = ref<number | null>(null)
const message = ref('')
const teacherClasses = computed(() => classesForTeacher(teacherId))
const assignments = computed(() => classAssignments.filter((item) => item.teacherId === teacherId))

function selectReferences(event: Event) {
  const input = event.target as HTMLInputElement
  references.value = Array.from(input.files ?? []).map((file) => file.name)
}

function startEdit(id: number) {
  const assignment = classAssignments.find((item) => item.id === id)
  if (!assignment) return
  editingId.value = assignment.id
  classId.value = String(assignment.classId)
  title.value = assignment.title
  instructions.value = assignment.instructions
  deadline.value = assignment.deadline
  references.value = [...assignment.referenceDocuments]
}

function clearForm() {
  editingId.value = null
  classId.value = ''
  title.value = ''
  instructions.value = ''
  deadline.value = ''
  references.value = []
}

function saveAssignment(publish: boolean) {
  if (!classId.value || !title.value.trim() || !instructions.value.trim() || !deadline.value) {
    message.value = 'Choose a class and enter a title, instructions, and deadline.'
    return
  }
  const existing = editingId.value === null ? undefined : classAssignments.find((item) => item.id === editingId.value)
  const record = {
    id: existing?.id ?? Math.max(0, ...classAssignments.map((item) => item.id)) + 1,
    classId: Number(classId.value),
    academicGroupId: groupForSubject(academicClasses.find((course) => course.id === Number(classId.value))?.subjectId ?? -1)?.id ?? 0,
    teacherId,
    title: title.value.trim(),
    instructions: instructions.value.trim(),
    deadline: new Date(`${deadline.value}T00:00:00`).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
    referenceDocuments: [...references.value],
    publicationStatus: publish ? 'Published' as const : 'Draft' as const,
  }
  if (existing) Object.assign(existing, record)
  else classAssignments.unshift(record)
  message.value = publish ? 'Assignment published to students in this class.' : 'Assignment saved as a draft.'
  clearForm()
}

function togglePublication(id: number) {
  const assignment = classAssignments.find((item) => item.id === id)
  if (!assignment) return
  assignment.publicationStatus = assignment.publicationStatus === 'Published' ? 'Draft' : 'Published'
  message.value = `Assignment ${assignment.publicationStatus.toLowerCase()}.`
}
</script>

<template>
  <DashboardLayout role="teacher">
    <section class="page-heading"><div><p class="eyebrow">TEACHER WORKSPACE</p><h1>Assignment Management</h1><p>Create official assignments for classes you teach.</p></div><span class="class-count"><span class="class-count__number">{{ assignments.length }}</span><span>assignments</span></span></section>
    <div class="mock-notice"><AppIcon name="eye" /><span>Only published assignments appear to matching students. Reference selections are names in this local demo; files are not uploaded.</span></div>
    <div v-if="message" class="inline-notice" role="status">{{ message }}<button type="button" aria-label="Dismiss message" @click="message = ''"><AppIcon name="close" /></button></div>
    <section class="dashboard-grid assignment-management-grid">
      <form class="panel assignment-editor" @submit.prevent="saveAssignment(false)">
        <div class="panel__header"><div><p class="eyebrow">{{ editingId ? 'EDIT ASSIGNMENT' : 'NEW ASSIGNMENT' }}</p><h2>{{ editingId ? 'Update assignment' : 'Assignment details' }}</h2></div><button v-if="editingId" class="subtle-button" type="button" @click="clearForm">Cancel edit</button></div>
        <label class="form-field"><span>Target class</span><select v-model="classId" required><option value="" disabled>Select a class you teach</option><option v-for="course in teacherClasses" :key="course.id" :value="String(course.id)">{{ course.code }} · {{ classAcademicLabels(course).subject }}</option></select></label>
        <label class="form-field"><span>Assignment title</span><input v-model="title" required maxlength="120" /></label>
        <label class="form-field"><span>Instructions</span><textarea v-model="instructions" rows="5" required maxlength="1200"></textarea></label>
        <label class="form-field"><span>Deadline</span><input v-model="deadline" required type="date" /></label>
        <label class="form-field"><span>Reference documents</span><input type="file" multiple accept=".pdf,.doc,.docx,.ppt,.pptx" @change="selectReferences" /><small v-if="references.length">Selected: {{ references.join(', ') }}</small></label>
        <div class="form-actions"><button class="secondary-button" type="button" @click="saveAssignment(false)">Save draft</button><button class="primary-button" type="button" @click="saveAssignment(true)"><AppIcon name="check" /> Publish assignment</button></div>
      </form>
      <section class="panel assignment-management-list"><div class="panel__header"><div><p class="eyebrow">YOUR ASSIGNMENTS</p><h2>Drafts and published</h2></div></div><article v-for="assignment in assignments" :key="assignment.id" class="class-assignment-card"><div class="class-assignment-card__heading"><div><p class="eyebrow">{{ classAcademicLabels(academicClasses.find((item) => item.id === assignment.classId)!).subject }}</p><h3>{{ assignment.title }}</h3></div><span class="status-badge" :class="assignment.publicationStatus === 'Published' ? 'status-badge--approved' : 'status-badge--pending'">{{ assignment.publicationStatus }}</span></div><p class="class-assignment-card__instructions">{{ assignment.instructions }}</p><p class="class-assignment-card__deadline">Due {{ assignment.deadline }}</p><small v-if="assignment.referenceDocuments.length">References: {{ assignment.referenceDocuments.join(', ') }}</small><div class="form-actions"><button class="subtle-button" type="button" @click="startEdit(assignment.id)">Edit</button><button class="subtle-button" type="button" @click="togglePublication(assignment.id)">{{ assignment.publicationStatus === 'Published' ? 'Unpublish' : 'Publish' }}</button></div></article></section>
    </section>
  </DashboardLayout>
</template>
