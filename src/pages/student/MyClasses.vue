<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import AppIcon from '@/components/AppIcon.vue'
import DashboardLayout from '@/components/layout/DashboardLayout.vue'
import {
  academicGenerations,
  academicGroups,
  academicMajors,
  academicSubjects,
  classAcademicLabels,
  classesForStudent,
  classesForTeacher,
  groupForSubject,
  studentAcademicProfiles,
} from '@/data/academicData'

const props = withDefaults(defineProps<{ role?: 'student' | 'teacher' }>(), { role: 'student' })
const studentId = 1
const teacherId = 2
const searchQuery = ref('')
const selectedMajorId = ref('')
const selectedGenerationId = ref('')
const selectedYear = ref('')
const selectedSubjectId = ref('')

const profile = computed(() => studentAcademicProfiles[studentId])
const teacherClasses = computed(() => classesForTeacher(teacherId))
const studentClasses = computed(() => classesForStudent(studentId))
const eligibleClasses = computed(() => props.role === 'teacher' ? teacherClasses.value : studentClasses.value)
const majorOptions = computed(() => academicMajors)
const generationOptions = computed(() => academicGenerations.filter((item) => !selectedMajorId.value || item.majorId === Number(selectedMajorId.value)))
const groupOptions = computed(() => academicGroups.filter((group) => {
  const matchesMajor = !selectedMajorId.value || group.majorId === Number(selectedMajorId.value)
  const matchesGeneration = !selectedGenerationId.value || group.generationId === Number(selectedGenerationId.value)
  return matchesMajor && matchesGeneration
}))
const subjectOptions = computed(() => academicSubjects.filter((subject) => {
  const group = academicGroups.find((item) => item.id === subject.groupId)
  return groupOptions.value.some((item) => item.id === group?.id) && (!selectedYear.value || group?.year === Number(selectedYear.value))
}))

watch(selectedMajorId, () => {
  selectedGenerationId.value = ''
  selectedYear.value = ''
  selectedSubjectId.value = ''
})
watch(selectedGenerationId, () => {
  selectedYear.value = ''
  selectedSubjectId.value = ''
})
watch(selectedYear, () => { selectedSubjectId.value = '' })

const filteredClasses = computed(() => {
  const query = searchQuery.value.trim().toLowerCase()
  return eligibleClasses.value.filter((course) => {
    const labels = classAcademicLabels(course)
    const group = groupForSubject(course.subjectId)
    const matchesSearch = !query || `${course.code} ${labels.subject} ${labels.major} ${labels.generation}`.toLowerCase().includes(query)
    const matchesMajor = !selectedMajorId.value || group?.majorId === Number(selectedMajorId.value)
    const matchesGeneration = !selectedGenerationId.value || group?.generationId === Number(selectedGenerationId.value)
    const matchesYear = !selectedYear.value || group?.year === Number(selectedYear.value)
    const matchesSubject = !selectedSubjectId.value || course.subjectId === Number(selectedSubjectId.value)
    return matchesSearch && matchesMajor && matchesGeneration && matchesYear && matchesSubject
  })
})

function resetFilters() {
  searchQuery.value = ''
  selectedMajorId.value = ''
  selectedGenerationId.value = ''
  selectedYear.value = ''
  selectedSubjectId.value = ''
}

function classLink(classId: number) {
  return props.role === 'teacher' ? `/teacher/classes/${classId}` : `/student/classes/${classId}`
}
</script>

<template>
  <DashboardLayout :role="role">
    <section class="page-heading">
      <div>
        <p class="eyebrow">{{ role === 'teacher' ? 'TEACHING WORKSPACE' : 'YOUR LEARNING' }}</p>
        <h1>{{ role === 'teacher' ? 'My Teaching Classes' : 'My Classes' }}</h1>
        <p>{{ role === 'teacher' ? 'Classes assigned to you across majors and years.' : 'Only published classes in your registered academic group appear here.' }}</p>
      </div>
      <div class="class-count"><span class="class-count__number">{{ filteredClasses.length }}</span><span>{{ role === 'teacher' ? 'assigned classes' : 'available classes' }}</span></div>
    </section>

    <section class="panel my-classes-panel" :aria-label="role === 'teacher' ? 'Assigned classes' : 'Enrolled classes'">
      <div class="classes-toolbar">
        <div><h2>{{ role === 'teacher' ? 'Assigned Classes' : 'Current Classes' }}</h2><p>{{ role === 'teacher' ? 'Select a class to manage its details' : 'Filter classes within your registered academic group' }}</p></div>
        <label class="class-search"><AppIcon name="search" /><input v-model="searchQuery" type="search" placeholder="Search by class or subject" aria-label="Search classes" /></label>
      </div>
      <div class="academic-filter-row">
        <label class="filter-select"><span>Major</span><select v-model="selectedMajorId"><option value="">All majors</option><option v-for="major in majorOptions" :key="major.id" :value="String(major.id)">{{ major.name }}</option></select></label>
        <label class="filter-select"><span>Generation</span><select v-model="selectedGenerationId"><option value="">All generations</option><option v-for="generation in generationOptions" :key="generation.id" :value="String(generation.id)">{{ academicMajors.find((item) => item.id === generation.majorId)?.code }} · Gen {{ generation.number }}</option></select></label>
        <label class="filter-select"><span>Academic year</span><select v-model="selectedYear"><option value="">All years</option><option v-for="year in [1, 2, 3, 4]" :key="year" :value="String(year)">Year {{ year }}</option></select></label>
        <label class="filter-select"><span>Subject</span><select v-model="selectedSubjectId"><option value="">All subjects</option><option v-for="subject in subjectOptions" :key="subject.id" :value="String(subject.id)">{{ subject.name }}</option></select></label>
        <button class="subtle-button" type="button" @click="resetFilters">Reset filters</button>
      </div>

      <div v-if="filteredClasses.length" class="my-classes-grid">
        <RouterLink v-for="item in filteredClasses" :key="item.id" :to="classLink(item.id)" class="my-class-card">
          <div class="my-class-card__top"><span class="my-class-card__mark" :style="{ backgroundColor: item.color }"><AppIcon name="classes" /></span><span class="class-code">{{ item.code }}</span></div>
          <h3>{{ classAcademicLabels(item).subject }}</h3>
          <p class="my-class-card__teacher">{{ classAcademicLabels(item).major }} · {{ classAcademicLabels(item).generation }} · Year {{ classAcademicLabels(item).group?.year }}</p>
          <div class="my-class-card__schedule"><AppIcon name="calendar" /><span>{{ item.schedule }}</span></div>
          <div class="my-class-card__progress"><div class="my-class-card__progress-label"><span>Course progress</span><strong>{{ item.progress }}%</strong></div><div class="progress-track"><span :style="{ width: `${item.progress}%`, backgroundColor: item.color }"></span></div></div>
          <span v-if="role === 'teacher' && item.publicationStatus !== 'Published'" class="status-badge status-badge--pending">{{ item.publicationStatus }}</span>
        </RouterLink>
      </div>
      <div v-else class="classes-empty-state"><span class="classes-empty-state__icon"><AppIcon name="search" /></span><h3>No classes found</h3><p>Try another search or reset your filters.</p></div>
      <small v-if="role === 'student' && profile" class="academic-filter-note">Registered group: {{ academicMajors.find((item) => item.id === profile?.majorId)?.name }}, Gen {{ academicGenerations.find((item) => item.id === profile?.generationId)?.number }}, Year {{ profile?.year }}</small>
    </section>
  </DashboardLayout>
</template>
