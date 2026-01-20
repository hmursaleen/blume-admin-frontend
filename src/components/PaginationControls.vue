<template>
  <v-container fluid class="pa-0">
    <v-row align="center" justify="space-between" class="py-2">
      <v-col cols="12" sm="auto" class="text-caption text-medium-emphasis">
        Showing {{ startItem }} - {{ endItem }} of {{ totalItems }} users
      </v-col>
      <v-col cols="12" sm="auto">
        <v-pagination
          v-model="internalCurrentPage"
          :length="totalPages"
          :total-visible="5"
          rounded="circle"
          size="small"
          @update:modelValue="onPageChange"
        ></v-pagination>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'

const props = defineProps<{
  currentPage: number
  totalPages: number
  totalItems: number
  pageSize: number
}>()

const emit = defineEmits(['page-changed'])

// Internal ref for v-pagination, kept in sync with prop
const internalCurrentPage = ref(props.currentPage)

// Watch for prop changes to update internal ref (e.g., when filter resets to page 1)
watch(() => props.currentPage, (newPage) => {
  internalCurrentPage.value = newPage
})

const startItem = computed(() => {
  if (props.totalItems === 0) return 0
  return (props.currentPage - 1) * props.pageSize + 1
})

const endItem = computed(() => {
  const lastItem = props.currentPage * props.pageSize
  return lastItem > props.totalItems ? props.totalItems : lastItem
})

const onPageChange = (newPage: number) => {
  emit('page-changed', newPage)
}
</script>

<style scoped>
/* No specific styles needed, Vuetify handles most styling */
</style>
