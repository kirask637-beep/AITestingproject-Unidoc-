<script setup lang="ts">
import { computed } from 'vue'
import AppIcon from '@/components/AppIcon.vue'
import DashboardLayout from '@/components/layout/DashboardLayout.vue'
import StatCard from '@/components/StatCard.vue'
import StatusBadge from '@/components/StatusBadge.vue'
import { approvalItems, mockUsers, studentDocuments, teacherDocuments } from '@/data/mockData'
import { academicMajors } from '@/data/academicData'

const totalDocuments = studentDocuments.length + teacherDocuments.length
const pendingReviews = computed(
  () =>
    approvalItems.filter(
      (item) => item.status === 'Submitted' || item.status === 'Pending Review',
    ).length +
    studentDocuments.filter((document) => document.status === 'Pending').length,
)
const activeUserRate = Math.round(
  (mockUsers.filter((user) => user.status === 'Active').length / mockUsers.length) * 100,
)
const approvedDocumentRate = Math.round(
  ([...studentDocuments, ...teacherDocuments].filter((document) => document.status === 'Approved').length /
    totalDocuments) *
    100,
)
</script>

<template>
  <DashboardLayout role="admin">
    <section class="page-heading">
      <div>
        <p class="eyebrow">ADMIN OVERVIEW</p>
        <h1>System Dashboard</h1>
        <p>Review the current demo activity across UniDoc.</p>
      </div>
      <span class="admin-demo-pill"><i></i> Mock data workspace</span>
    </section>

    <section class="stats-grid" aria-label="System summary">
      <StatCard label="Users" :value="mockUsers.length" detail="Students and teachers" tone="blue">
        <template #icon><AppIcon name="users" /></template>
      </StatCard>
      <StatCard label="Documents" :value="totalDocuments" detail="Sample document records" tone="green">
        <template #icon><AppIcon name="documents" /></template>
      </StatCard>
      <StatCard label="Pending review" :value="pendingReviews" detail="Assignments and documents" tone="orange">
        <template #icon><AppIcon name="clock" /></template>
      </StatCard>
      <StatCard label="Majors" :value="academicMajors.length" detail="Available academic majors" tone="purple">
        <template #icon><AppIcon name="academic" /></template>
      </StatCard>
    </section>

    <section class="dashboard-grid admin-dashboard-grid">
      <article class="panel admin-overview-panel">
        <div class="panel__header">
          <div>
            <p class="eyebrow">SYSTEM SNAPSHOT</p>
            <h2>Workspace Overview</h2>
          </div>
        </div>
        <div class="admin-overview-content">
          <div class="admin-metric">
            <div class="admin-metric__heading"><span>Active users</span><strong>{{ activeUserRate }}%</strong></div>
            <div class="progress-track"><span :style="{ width: `${activeUserRate}%`, background: '#3478f6' }"></span></div>
          </div>
          <div class="admin-metric">
            <div class="admin-metric__heading"><span>Approved sample documents</span><strong>{{ approvedDocumentRate }}%</strong></div>
            <div class="progress-track"><span :style="{ width: `${approvedDocumentRate}%`, background: '#2aa77a' }"></span></div>
          </div>
          <div class="admin-quick-links">
            <RouterLink to="/admin/users"><AppIcon name="users" /> Manage users</RouterLink>
            <RouterLink to="/admin/academic"><AppIcon name="academic" /> Academic structure</RouterLink>
            <RouterLink to="/admin/documents"><AppIcon name="documents" /> Manage documents</RouterLink>
          </div>
        </div>
      </article>

      <article class="panel">
        <div class="panel__header">
          <div>
            <p class="eyebrow">RECENT ACTIVITY</p>
            <h2>Latest sample records</h2>
          </div>
        </div>
        <div class="admin-recent-list">
          <article class="admin-recent-row">
            <span class="activity-item__dot activity-item__dot--approved"><AppIcon name="users" /></span>
            <div><strong>Teacher account active</strong><small>Mr. Sok Dara · IT department</small></div>
            <time>Today</time>
          </article>
          <article class="admin-recent-row">
            <span class="activity-item__dot activity-item__dot--info"><AppIcon name="documents" /></span>
            <div><strong>Public material listed</strong><small>Getting Started with Programming</small></div>
            <StatusBadge status="Approved" />
          </article>
          <article class="admin-recent-row">
            <span class="activity-item__dot activity-item__dot--pending"><AppIcon name="clock" /></span>
            <div><strong>Assignment needs review</strong><small>Programming Assignment 3</small></div>
            <StatusBadge status="Pending" />
          </article>
        </div>
      </article>
    </section>
  </DashboardLayout>
</template>
