<template>
  <v-card class="mb-4 pa-4" flat>
    <v-row align="center">
      <v-col cols="12" sm="6" md="4">
        <v-text-field
          v-model="search"
          label="Search by name or email"
          prepend-inner-icon="mdi-magnify"
          variant="outlined"
          density="compact"
          hide-details
          @update:modelValue="debouncedSearch"
        ></v-text-field>
      </v-col>
      <v-col cols="12" sm="auto">
        <v-btn
          color="primary"
          variant="elevated"
          @click="openFilterModal"
          prepend-icon="mdi-filter-variant"
        >
          Filter
        </v-btn>
      </v-col>
      <v-col cols="12" sm="auto">
        <v-btn
          color="primary"
          variant="outlined"
          @click="clearSearch"
          :disabled="!usersStore.searchQuery"
        >
          Clear Search
        </v-btn>
      </v-col>
    </v-row>
  </v-card>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useUsersStore } from '@/stores/users'

const usersStore = useUsersStore()

const search = ref(usersStore.searchQuery)

let searchTimeout: ReturnType<typeof setTimeout> | null = null

const debouncedSearch = (value: string) => {
  if (searchTimeout) {
    clearTimeout(searchTimeout)
  }
  searchTimeout = setTimeout(() => {
    usersStore.setSearchQuery(value)
  }, 500)
}

const openFilterModal = () => {
  emit('open-filter-modal')
}

const clearSearch = () => {
  search.value = ''
  usersStore.setSearchQuery('')
}

const emit = defineEmits(['open-filter-modal'])
</script>
