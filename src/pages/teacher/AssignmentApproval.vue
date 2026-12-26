<script setup lang="ts">
import { computed, ref } from 'vue'
import AppIcon from '@/components/AppIcon.vue'
import DashboardLayout from '@/components/layout/DashboardLayout.vue'
import StatusBadge from '@/components/StatusBadge.vue'
import { approvalItems, classAssignments, mockNotifications } from '@/data/mockData'
import type { AssignmentSubmission } from '@/data/mockData'

const assignments = approvalItems
const statusFilter = ref('Pending Review')
const rejectionDrafts = ref<Record<number, string>>({})
const rowErrors = ref<Record<number, string>>({})

const filteredAssignments = computed(() =>
  statusFilter.value === 'All'
    ? assignments
    : assignments.filter((item) => item.status === statusFilter.value),
)

const pendingCount = computed(
  () =>
    assignments.filter(
      (item) => item.status === 'Submitted' || item.status === 'Pending Review',
    ).length,
)

function notifyStudent(item: AssignmentSubmission, result: 'approved' | 'rejected') {
  const notificationId =
    Math.max(0, ...mockNotifications.map((notification) => notification.id)) + 1
  mockNotifications.unshift({
    id: notificationId,
    title: result === 'approved' ? 'Assignment approved' : 'Assignment rejected',
    message: `${item.assignmentTitle} for ${item.className} was ${result}.`,
    time: 'Just now',
    read: false,
    recipientId: item.studentId,
  })
}

function approve(item: AssignmentSubmission) {
  item.status = 'Approved'
  item.rejectionReason = undefined
  notifyStudent(item, 'approved')
  delete rowErrors.value[item.id]
}

function reject(item: AssignmentSubmission) {
  const reason = rejectionDrafts.value[item.id]?.trim()
  if (!reason) {
    rowErrors.value[item.id] = 'Enter a short reason before rejecting.'
    return
  }

  item.status = 'Rejected'
  item.rejectionReason = reason
  notifyStudent(item, 'rejected')
  delete rowErrors.value[item.id]
}

function canReview(item: AssignmentSubmission) {
  return item.status === 'Submitted' || item.status === 'Pending Review'
}

function deadlineFor(item: AssignmentSubmission) {
  return classAssignments.find((assignment) => assignment.id === item.assignmentId)?.deadline
}

function downloadSubmission(item: AssignmentSubmission) {
  if (!item.file) return
  const url = URL.createObjectURL(item.file)
  const link = document.createElement('a')
  link.href = url
  link.download = item.file.name
  link.click()
  URL.revokeObjectURL(url)
}
</script>

<template>
  <DashboardLayout role="teacher">
    <section class="page-heading">
      <div>
        <p class="eyebrow">TEACHER WORKSPACE</p>
        <h1>Assignment Approval</h1>
        <p>Review student submissions for your assigned classes.</p>
      </div>
      <div class="class-count">
        <span class="class-count__number">{{ pendingCount }}</span>
        <span>awaiting review</span>
      </div>
    </section>

    <div class="mock-notice">
      <AppIcon name="eye" />
      <span>Review actions update the shared in-memory demo and notify the student. No record or file is saved to a server.</span>
    </div>

    <section class="panel page-table-panel">
      <div class="list-toolbar">
        <div class="list-toolbar__title">
          <h2>Student submissions</h2>
          <span>{{ filteredAssignments.length }} shown</span>
        </div>
        <label class="filter-select">
          <AppIcon name="filter" />
          <select v-model="statusFilter" aria-label="Filter submissions by status">
            <option>Pending Review</option>
            <option>Submitted</option>
            <option>Approved</option>
            <option>Rejected</option>
            <option>All</option>
          </select>
        </label>
      </div>

      <div v-if="filteredAssignments.length" class="approval-list">
        <article v-for="item in filteredAssignments" :key="item.id" class="approval-card">
          <div class="approval-card__top">
            <div class="document-name">
              <span class="file-icon" :class="`file-icon--${item.fileType.toLowerCase()}`">{{ item.fileType }}</span>
              <div>
                <strong>{{ item.assignmentTitle }}</strong>
                <small>{{ item.fileName }} · {{ item.student }} · {{ item.className }} · {{ item.submittedAt }}</small>
              </div>
            </div>
            <StatusBadge :status="item.status" />
              <button v-if="item.file" class="subtle-button" type="button" @click="downloadSubmission(item)"><AppIcon name="download" /> Download work</button>
          </div>

          <div class="approval-assignment-details">
            <span>Assignment ID: {{ item.assignmentId }}</span>
            <span>Class ID: {{ item.classId }}</span>
            <span v-if="deadlineFor(item)">Due {{ deadlineFor(item) }}</span>
          </div>

          <div v-if="item.rejectionReason" class="rejection-reason">
            <strong>Feedback given:</strong> {{ item.rejectionReason }}
          </div>

          <div v-if="canReview(item)" class="approval-actions">
            <label class="form-field approval-reason-field">
              <span>Rejection reason <small>(required only when rejecting)</small></span>
              <input
                v-model="rejectionDrafts[item.id]"
                maxlength="180"
                placeholder="Explain what the student should revise"
                @input="delete rowErrors[item.id]"
              />
              <small v-if="rowErrors[item.id]" class="field-error">{{ rowErrors[item.id] }}</small>
            </label>
            <div class="approval-buttons">
              <button class="secondary-button" type="button" @click="reject(item)">Reject</button>
              <button class="primary-button" type="button" @click="approve(item)">
                <AppIcon name="check" /> Approve
              </button>
            </div>
          </div>
        </article>
      </div>
      <div v-else class="classes-empty-state">
        <span class="classes-empty-state__icon"><AppIcon name="check" /></span>
        <h3>No submissions in this view</h3>
        <p>New student submissions for your classes will appear here.</p>
      </div>
    </section>
  </DashboardLayout>
</template>
