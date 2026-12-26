<script setup lang="ts">
import { computed } from 'vue'
import type { AssignmentStatus } from '@/data/mockData'

const props = defineProps<{
  status: AssignmentStatus | 'Pending' | 'Shared'
}>()

const statusClass = computed(
  () => `status-badge--${props.status.toLowerCase().replace(/\s/g, '-')}`,
)
</script>

<template>
  <span class="status-badge" :class="statusClass">
    {{ status }}
  </span>
</template>
