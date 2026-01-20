<template>
  <v-dialog v-model="dialog" max-width="400px">
    <v-card>
      <v-card-title class="headline">Filter Users</v-card-title>
      <v-card-text>
        <v-select
          v-model="internalStatusFilter"
          :items="statusOptions"
          label="Filter by Status"
          variant="outlined"
          density="compact"
          class="mb-4"
          hide-details
        ></v-select>
      </v-card-text>
      <v-card-actions>
        <v-spacer></v-spacer>
        <v-btn color="blue-darken-1" variant="text" @click="clearFilters">Clear Filters</v-btn>
        <v-btn color="blue-darken-1" variant="elevated" @click="applyFilters">Apply Filter</v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<script setup lang="ts">
import { ref, watch, defineEmits, defineProps } from 'vue'

const props = defineProps<{
  modelValue: boolean; // Controls dialog visibility from parent
  currentStatus: string;
}>();

const emit = defineEmits(['update:modelValue', 'apply-filters', 'clear-filters']);

// Internal state for dialog visibility, synced with parent's v-model
const dialog = ref(props.modelValue);
watch(() => props.modelValue, (newVal) => {
  dialog.value = newVal;
});
watch(dialog, (newVal) => {
  emit('update:modelValue', newVal);
});

// Internal state for the filter, initialized from props
const internalStatusFilter = ref(props.currentStatus);

// Watch for prop changes to reset internal filter if parent clears it
watch(() => props.currentStatus, (newVal) => {
  internalStatusFilter.value = newVal;
});

// Filter options as per UI design
const statusOptions = ['All Users', 'Active', 'Deactivated', 'Suspended'];

const applyFilters = () => {
  emit('apply-filters', { status: internalStatusFilter.value });
  dialog.value = false; // Close dialog after applying
};

const clearFilters = () => {
  internalStatusFilter.value = 'All Users';
  emit('clear-filters');
  dialog.value = false; // Close dialog after clearing
};
</script>
