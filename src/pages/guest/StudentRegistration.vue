<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import AppIcon from '@/components/AppIcon.vue'
import PublicLayout from '@/components/layout/PublicLayout.vue'
import { academicGenerations, academicMajors, studentAcademicProfiles } from '@/data/academicData'
import { mockUsers } from '@/data/mockData'

const router = useRouter()
const name = ref('')
const email = ref('')
const majorId = ref('1')
const generationId = ref('')
const year = ref('')
const generations = computed(() => academicGenerations.filter((item) => item.majorId === Number(majorId.value)))

function registerDemoStudent() {
  if (!name.value.trim() || !email.value.trim() || !generationId.value || !year.value) return
  studentAcademicProfiles[1] = { majorId: Number(majorId.value), generationId: Number(generationId.value), year: Number(year.value) as 1 | 2 | 3 | 4 }
  const selectedMajor = academicMajors.find((item) => item.id === Number(majorId.value))
  const selectedGeneration = generations.value.find((item) => item.id === Number(generationId.value))
  const student = mockUsers.find((user) => user.id === 1)
  if (student && selectedMajor && selectedGeneration) {
    student.name = name.value.trim()
    student.email = email.value.trim()
    student.major = selectedMajor.name
    student.generation = `Generation ${selectedGeneration.number}`
    student.className = `${selectedMajor.code}-G${selectedGeneration.number}-Y${year.value}`
  }
  router.push('/student/classes')
}
</script>

<template>
  <PublicLayout>
    <section class="registration-page">
      <div class="registration-intro"><p class="eyebrow">STUDENT REGISTRATION</p><h1>Choose your academic group</h1><p>Your selection determines which published classes appear in My Classes. This is a local demo profile.</p></div>
      <form class="panel registration-card" @submit.prevent="registerDemoStudent">
        <h2>Student details</h2>
        <label class="form-field"><span>Full name</span><input v-model="name" required maxlength="80" placeholder="Enter your name" /></label>
        <label class="form-field"><span>Email address</span><input v-model="email" required type="email" placeholder="you@example.edu" /></label>
        <label class="form-field"><span>Major</span><select v-model="majorId" required @change="generationId = ''"><option v-for="major in academicMajors" :key="major.id" :value="String(major.id)">{{ major.name }}</option></select></label>
        <label class="form-field"><span>Generation</span><select v-model="generationId" required><option value="" disabled>Select an existing generation</option><option v-for="generation in generations" :key="generation.id" :value="String(generation.id)">Generation {{ generation.number }}</option></select></label>
        <label class="form-field"><span>Academic year</span><select v-model="year" required><option value="" disabled>Select year</option><option v-for="item in [1, 2, 3, 4]" :key="item" :value="String(item)">Year {{ item }}</option></select></label>
        <div class="form-message form-message--info"><AppIcon name="eye" /> Demo only: this updates the sample student profile and does not create an account or authenticate you.</div>
        <button class="primary-button" type="submit">Save demo profile <AppIcon name="chevron" /></button>
      </form>
    </section>
  </PublicLayout>
</template>
