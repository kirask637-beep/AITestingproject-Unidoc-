<script setup lang="ts">
import { computed } from 'vue'
import DashboardLayout from '@/components/layout/DashboardLayout.vue'
import StatCard from '@/components/StatCard.vue'
import StatusBadge from '@/components/StatusBadge.vue'
import AppIcon from '@/components/AppIcon.vue'
import { recentActivity, studentDocuments } from '@/data/mockData'
import { classAcademicLabels, classesForStudent } from '@/data/academicData'

const studentClasses = computed(() => classesForStudent(1).map((course) => ({ ...course, name: classAcademicLabels(course).subject, teacher: course.teacherIds.includes(2) ? 'Mr. Sok Dara' : 'Ms. Chan Maly' })))

const pendingDocumentCount = studentDocuments.filter((document) => document.status === 'Pending').length
const approvedDocumentCount = studentDocuments.filter((document) => document.status === 'Approved').length
</script>

<template>
  <DashboardLayout>
    <section class="page-heading">
      <div>
        <p class="eyebrow">STUDENT DASHBOARD</p>
        <h1>Good morning, Sophea!</h1>
        <p>Here is your academic activity overview.</p>
      </div>
      <RouterLink to="/student/upload" class="primary-button">
        <AppIcon name="upload" />
        Upload Document
      </RouterLink>
    </section>

    <section class="stats-grid" aria-label="Student summary">
      <StatCard label="My Classes" :value="studentClasses.length" detail="Published classes in your academic group" tone="blue">
        <template #icon><AppIcon name="classes" /></template>
      </StatCard>
      <StatCard label="Documents" :value="studentDocuments.length" detail="Sample document records" tone="green">
        <template #icon><AppIcon name="documents" /></template>
      </StatCard>
      <StatCard label="Pending" :value="pendingDocumentCount" detail="Waiting for review" tone="orange">
        <template #icon><AppIcon name="clock" /></template>
      </StatCard>
      <StatCard label="Approved" :value="approvedDocumentCount" detail="In the sample list" tone="purple">
        <template #icon><span class="check-symbol">✓</span></template>
      </StatCard>
    </section>

    <section class="dashboard-grid">
      <article class="panel classes-panel">
        <div class="panel__header">
          <div>
            <p class="eyebrow">CURRENT TERM</p>
            <h2>My Classes</h2>
          </div>
          <RouterLink to="/student/classes" class="text-link">
            View all <AppIcon name="chevron" />
          </RouterLink>
        </div>

        <div class="class-list">
          <article v-for="item in studentClasses" :key="item.id" class="class-card">
            <div class="class-card__accent" :style="{ backgroundColor: item.color }"></div>
            <div class="class-card__body">
              <div class="class-card__title">
                <div>
                  <span class="class-code">{{ item.code }}</span>
                  <h3>{{ item.name }}</h3>
                </div>
                <RouterLink to="/student/classes" class="card-menu" aria-label="View My Classes">
                  <AppIcon name="chevron" />
                </RouterLink>
              </div>
              <p>{{ item.teacher }}</p>
              <p class="class-meta"><AppIcon name="calendar" /> {{ item.schedule }}</p>
              <div class="progress-row">
                <div class="progress-track">
                  <span :style="{ width: `${item.progress}%`, backgroundColor: item.color }"></span>
                </div>
                <strong>{{ item.progress }}%</strong>
              </div>
            </div>
          </article>
        </div>
      </article>

      <article class="panel activity-panel">
        <div class="panel__header">
          <div>
            <p class="eyebrow">UPDATES</p>
            <h2>Recent Activity</h2>
          </div>
        </div>

        <div class="activity-list">
          <article v-for="item in recentActivity" :key="item.id" class="activity-item">
            <div class="activity-item__dot" :class="`activity-item__dot--${item.type}`">
              <span v-if="item.type === 'approved'">✓</span>
              <span v-else-if="item.type === 'pending'">•</span>
              <span v-else>i</span>
            </div>
            <div>
              <h3>{{ item.title }}</h3>
              <p>{{ item.description }}</p>
              <time>{{ item.time }}</time>
            </div>
          </article>
        </div>
      </article>
    </section>

    <section class="panel documents-panel">
      <div class="panel__header">
        <div>
          <p class="eyebrow">MY WORK</p>
          <h2>Recent Documents</h2>
        </div>
        <RouterLink to="/student/documents" class="text-link">
          View all <AppIcon name="chevron" />
        </RouterLink>
      </div>

      <div class="document-table-wrap">
        <table class="document-table">
          <thead>
            <tr>
              <th>Document</th>
              <th>Subject</th>
              <th>Status</th>
              <th>Submitted</th>
              <th aria-label="Actions"></th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="document in studentDocuments" :key="document.id">
              <td>
                <div class="document-name">
                  <span class="file-icon" :class="`file-icon--${document.fileType.toLowerCase()}`">
                    {{ document.fileType }}
                  </span>
                  <strong>{{ document.title }}</strong>
                </div>
              </td>
              <td>{{ document.subject }}</td>
              <td><StatusBadge :status="document.status" /></td>
              <td>{{ document.submittedAt }}</td>
              <td>
                <RouterLink to="/student/documents" class="row-action" aria-label="View all documents">
                  <AppIcon name="chevron" />
                </RouterLink>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  </DashboardLayout>
</template>
import { computed } from 'vue'
