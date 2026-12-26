<script setup lang="ts">
import { computed, ref } from 'vue'
import AppIcon from '@/components/AppIcon.vue'
import DashboardLayout from '@/components/layout/DashboardLayout.vue'
import { academicClasses, academicGenerations, academicGroups, academicMajors, academicSubjects, classAcademicLabels } from '@/data/academicData'

const majorName = ref('')
const formMessage = ref('')
const academicTree = computed(() => academicMajors.map((major) => ({
  major,
  generations: academicGenerations.filter((generation) => generation.majorId === major.id).map((generation) => ({
    generation,
    groups: academicGroups.filter((group) => group.generationId === generation.id).map((group) => ({
      group,
      subjects: academicSubjects.filter((subject) => subject.groupId === group.id).map((subject) => ({
        subject,
        classes: academicClasses.filter((course) => course.subjectId === subject.id),
      })),
    })),
  })),
})))

function addMajor() {
  const name = majorName.value.trim()
  if (!name) {
    formMessage.value = 'Enter a major name first.'
    return
  }
  if (academicMajors.some((major) => major.name.toLowerCase() === name.toLowerCase())) {
    formMessage.value = 'That major is already in the demo structure.'
    return
  }

  const code = name.split(/\s+/).map((part) => part[0]).join('').slice(0, 4).toUpperCase()
  academicMajors.push({ id: Date.now(), name, code })
  majorName.value = ''
  formMessage.value = `Added “${name}” to this local demo.`
}
</script>

<template>
  <DashboardLayout role="admin">
    <section class="page-heading">
      <div><p class="eyebrow">ACADEMIC SETUP</p><h1>Academic Management</h1><p>Manage majors and monitor teacher-created academic structures.</p></div>
      <span class="admin-demo-pill"><i></i> Local demo structure</span>
    </section>
    <div class="mock-notice"><AppIcon name="eye" /><span>Admins manage majors. Teachers create generations, subjects, and classes under those majors.</span></div>

    <div v-if="formMessage" class="inline-notice academic-message" role="status">
      {{ formMessage }}
      <button type="button" aria-label="Dismiss message" @click="formMessage = ''"><AppIcon name="close" /></button>
    </div>

    <section class="academic-form-grid academic-form-grid--single">
      <form class="panel academic-form" @submit.prevent="addMajor">
        <span class="academic-form__icon"><AppIcon name="academic" /></span>
        <h2>Add a Major</h2><p>Create an academic department or major.</p>
        <label class="form-field"><span>Major name</span><input v-model="majorName" required placeholder="e.g. Business Administration" /></label>
        <button class="primary-button" type="submit"><AppIcon name="plus" /> Add major</button>
      </form>
    </section>

    <section class="panel academic-tree-panel">
      <div class="panel__header"><div><p class="eyebrow">CURRENT DEMO STRUCTURE</p><h2>Academic hierarchy</h2></div></div>
      <div class="academic-tree">
        <article v-for="entry in academicTree" :key="entry.major.id" class="academic-major">
          <h3><AppIcon name="academic" /> {{ entry.major.name }} <small>{{ entry.major.code }}</small></h3>
          <p v-if="!entry.generations.length" class="academic-empty">No generations added yet.</p>
          <div v-for="generationEntry in entry.generations" :key="generationEntry.generation.id" class="academic-generation">
            <strong>Generation {{ generationEntry.generation.number }}</strong>
            <div v-if="!generationEntry.groups.length" class="academic-empty">No classes in this generation yet.</div>
            <div v-for="groupEntry in generationEntry.groups" :key="groupEntry.group.id" class="academic-year">
              <span>Year {{ groupEntry.group.year }}</span>
              <span v-if="groupEntry.subjects.length" class="academic-class-list">{{ groupEntry.subjects.map((item) => `${item.subject.name} (${item.classes.length})`).join(' · ') }}</span>
              <span v-else class="academic-empty">No subjects added yet.</span>
            </div>
          </div>
        </article>
      </div>
    </section>
  </DashboardLayout>
</template>
