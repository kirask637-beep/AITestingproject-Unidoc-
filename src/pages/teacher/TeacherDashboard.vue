<script setup lang="ts">
import { computed } from 'vue'
import AppIcon from '@/components/AppIcon.vue'
import DashboardLayout from '@/components/layout/DashboardLayout.vue'
import StatCard from '@/components/StatCard.vue'
import StatusBadge from '@/components/StatusBadge.vue'
import { approvalItems, teacherDocuments } from '@/data/mockData'
import { classAcademicLabels, classesForTeacher } from '@/data/academicData'

const teacherClasses = computed(() => classesForTeacher(2).map((course) => ({ ...course, name: classAcademicLabels(course).subject })))

const pendingCount = computed(
  () =>
    approvalItems.filter(
      (item) => item.status === 'Submitted' || item.status === 'Pending Review',
    ).length,
)
</script>

<template>
  <DashboardLayout role="teacher">
    <section class="page-heading">
      <div>
        <p class="eyebrow">TEACHER DASHBOARD</p>
        <h1>Welcome back, Mr. Dara</h1>
        <p>Here is a quick overview of your classes and student work.</p>
      </div>
      <RouterLink to="/teacher/upload" class="primary-button">
        <AppIcon name="upload" />
        Upload Document
      </RouterLink>
    </section>

    <div class="mock-notice">
      <AppIcon name="eye" />
      <span>Teacher, class, and assignment information is sample data for this frontend demo.</span>
    </div>

    <section class="stats-grid" aria-label="Teacher summary">
      <StatCard label="Assigned Classes" :value="teacherClasses.length" detail="Across multiple years" tone="blue">
        <template #icon><AppIcon name="classes" /></template>
      </StatCard>
      <StatCard label="Pending Reviews" :value="pendingCount" detail="Need your attention" tone="orange">
        <template #icon><AppIcon name="clock" /></template>
      </StatCard>
      <StatCard label="Shared Documents" :value="teacherDocuments.length" detail="Available to your classes" tone="green">
        <template #icon><AppIcon name="documents" /></template>
      </StatCard>
      <StatCard label="Student Submissions" :value="approvalItems.length" detail="Sample assignment records" tone="purple">
        <template #icon><AppIcon name="users" /></template>
      </StatCard>
    </section>

    <section class="dashboard-grid">
      <article class="panel">
        <div class="panel__header">
          <div>
            <p class="eyebrow">YOUR TEACHING LOAD</p>
            <h2>Assigned Classes</h2>
          </div>
          <RouterLink to="/teacher/classes" class="text-link">View classes <AppIcon name="chevron" /></RouterLink>
        </div>
        <div class="teacher-class-list">
          <article v-for="course in teacherClasses" :key="course.id" class="teacher-class-row">
            <span class="my-class-card__mark" :style="{ backgroundColor: course.color }"><AppIcon name="classes" /></span>
            <div class="teacher-class-row__info">
              <strong>{{ course.name }}</strong>
              <span>{{ course.code }} · {{ course.schedule }}</span>
            </div>
            <span class="teacher-class-row__progress">{{ course.progress }}% term</span>
          </article>
        </div>
      </article>

      <article class="panel">
        <div class="panel__header">
          <div>
            <p class="eyebrow">REVIEW QUEUE</p>
            <h2>Recent Submissions</h2>
          </div>
          <RouterLink to="/teacher/approvals" class="text-link">Review <AppIcon name="chevron" /></RouterLink>
        </div>
        <div class="teacher-submission-list">
          <article v-for="item in approvalItems.slice(0, 3)" :key="item.id" class="teacher-submission-row">
            <span class="file-icon" :class="`file-icon--${item.fileType.toLowerCase()}`">{{ item.fileType }}</span>
            <div>
              <strong>{{ item.assignmentTitle }}</strong>
              <span>{{ item.fileName }} · {{ item.student }} · {{ item.className }}</span>
            </div>
            <StatusBadge :status="item.status" />
          </article>
        </div>
        <RouterLink to="/teacher/approvals" class="submissions-link">Open assignment approvals</RouterLink>
      </article>
    </section>
  </DashboardLayout>
</template>
