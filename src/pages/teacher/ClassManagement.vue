<script setup lang="ts">
import { computed, ref } from 'vue'
import AppIcon from '@/components/AppIcon.vue'
import DashboardLayout from '@/components/layout/DashboardLayout.vue'
import { academicClasses, academicGenerations, academicGroups, academicMajors, academicSubjects, classAcademicLabels } from '@/data/academicData'

const teacherId = 2
const majorId = ref('1')
const generationId = ref('11')
const year = ref('2')
const subjectName = ref('')
const classCode = ref('')
const message = ref('')
const generations = computed(() => academicGenerations.filter((item) => item.majorId === Number(majorId.value)))
const teacherClasses = computed(() => academicClasses.filter((course) => course.teacherIds.includes(teacherId)))

function createClass() {
  const name = subjectName.value.trim()
  const code = classCode.value.trim()
  if (!name || !code) {
    message.value = 'Enter a subject name and class code.'
    return
  }
  const existingGroup = academicGroups.find((group) => group.generationId === Number(generationId.value) && group.year === Number(year.value))
  if (!existingGroup) {
    message.value = 'That academic group is not available yet.'
    return
  }
  let subject = academicSubjects.find((item) => item.groupId === existingGroup.id && item.name.toLowerCase() === name.toLowerCase())
  if (!subject) {
    subject = { id: Date.now(), groupId: existingGroup.id, name }
    academicSubjects.push(subject)
  }
  const courseId = Date.now() + 1
  academicClasses.push({ id: courseId, code, subjectId: subject.id, teacherIds: [teacherId], schedule: 'Schedule to be announced', color: '#3478f6', progress: 0, publicationStatus: 'Draft' })
  subjectName.value = ''
  classCode.value = ''
  message.value = 'Class saved as a draft. Publish it when it is ready for students.'
}

function createGeneration() {
  const nextNumber = Math.max(0, ...academicGenerations.filter((item) => item.majorId === Number(majorId.value)).map((item) => item.number)) + 1
  const generationId = Date.now()
  academicGenerations.push({ id: generationId, majorId: Number(majorId.value), number: nextNumber })
  for (const yearNumber of [1, 2, 3, 4] as const) {
    academicGroups.push({ id: generationId * 10 + yearNumber, majorId: Number(majorId.value), generationId, year: yearNumber })
  }
  message.value = `Generation ${nextNumber} added under the selected major.`
}

function togglePublication(classId: number) {
  const course = academicClasses.find((item) => item.id === classId)
  if (!course) return
  course.publicationStatus = course.publicationStatus === 'Published' ? 'Unpublished' : 'Published'
  message.value = `${classAcademicLabels(course).subject} is now ${course.publicationStatus.toLowerCase()}.`
}
</script>

<template>
  <DashboardLayout role="teacher">
    <section class="page-heading"><div><p class="eyebrow">TEACHER WORKSPACE</p><h1>Class Management</h1><p>Create subjects and classes under an existing major and academic group.</p></div><span class="class-count"><span class="class-count__number">{{ teacherClasses.length }}</span><span>assigned classes</span></span></section>
    <div class="mock-notice"><AppIcon name="eye" /><span>New classes start as drafts. Publishing makes a class available to students in its matching academic group.</span></div>
    <div v-if="message" class="inline-notice" role="status">{{ message }}<button type="button" aria-label="Dismiss message" @click="message = ''"><AppIcon name="close" /></button></div>

    <section class="dashboard-grid class-management-grid">
      <form class="panel academic-form" @submit.prevent="createClass">
        <span class="academic-form__icon"><AppIcon name="classes" /></span><h2>Prepare a class</h2><p>Select the academic group, then enter a subject and class code.</p>
        <label class="form-field"><span>Major</span><select v-model="majorId" required @change="generationId = ''"><option v-for="major in academicMajors" :key="major.id" :value="String(major.id)">{{ major.name }}</option></select></label>
        <label class="form-field"><span>Generation</span><select v-model="generationId" required><option value="" disabled>Select generation</option><option v-for="generation in generations" :key="generation.id" :value="String(generation.id)">Generation {{ generation.number }}</option></select></label>
        <label class="form-field"><span>Academic year</span><select v-model="year" required><option v-for="item in [1, 2, 3, 4]" :key="item" :value="String(item)">Year {{ item }}</option></select></label>
        <label class="form-field"><span>Subject</span><input v-model="subjectName" required placeholder="e.g. Software Engineering" /></label>
        <label class="form-field"><span>Class code</span><input v-model="classCode" required placeholder="e.g. IT-G5-Y2-SE-B" /></label>
        <button class="primary-button" type="submit"><AppIcon name="plus" /> Save as draft</button>
      </form>
      <article class="panel academic-form"><span class="academic-form__icon academic-form__icon--green"><AppIcon name="users" /></span><h2>Add a generation</h2><p>Generations are created under an existing major. The same number can exist under another major.</p><label class="form-field"><span>Major</span><select v-model="majorId"><option v-for="major in academicMajors" :key="major.id" :value="String(major.id)">{{ major.name }}</option></select></label><button class="secondary-button" type="button" @click="createGeneration">Add next generation</button></article>
    </section>

    <section class="panel page-table-panel"><div class="panel__header"><div><p class="eyebrow">YOUR TEACHING LOAD</p><h2>Managed classes</h2></div></div><div class="document-table-wrap"><table class="document-table"><thead><tr><th>Subject</th><th>Academic group</th><th>Class code</th><th>Status</th><th>Action</th></tr></thead><tbody><tr v-for="course in teacherClasses" :key="course.id"><td><strong>{{ classAcademicLabels(course).subject }}</strong></td><td>{{ classAcademicLabels(course).major }} · {{ classAcademicLabels(course).generation }} · Year {{ classAcademicLabels(course).group?.year }}</td><td>{{ course.code }}</td><td><span class="status-badge" :class="course.publicationStatus === 'Published' ? 'status-badge--approved' : 'status-badge--pending'">{{ course.publicationStatus }}</span></td><td><button class="subtle-button" type="button" @click="togglePublication(course.id)">{{ course.publicationStatus === 'Published' ? 'Unpublish' : 'Publish' }}</button></td></tr></tbody></table></div></section>
  </DashboardLayout>
</template>
