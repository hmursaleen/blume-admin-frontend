<template>
  <v-container fluid class="py-6">
    <v-row>
      <v-col cols="12">
        <header>
          <h1>User Management</h1>
          <p class="text-medium-emphasis">View and manage registered users</p>
        </header>
      </v-col>
    </v-row>

    <!-- User Filters Component -->
    <v-row>
      <v-col cols="12">
        <UserFilters @open-filter-modal="showFilterModal = true" />
      </v-col>
    </v-row>

    <!-- Main Content Area -->
    <v-row v-if="usersStore.loading">
      <v-col cols="12" class="text-center py-10">
        <v-progress-circular indeterminate color="primary" size="64"></v-progress-circular>
        <p class="mt-4">Loading users...</p>
      </v-col>
    </v-row>
    
    <v-row v-else-if="usersStore.error">
      <v-col cols="12">
        <v-alert type="error" variant="tonal" density="compact">{{ usersStore.error }}</v-alert>
      </v-col>
    </v-row>

    <v-row v-else>
      <v-col cols="12">
        <UserDataTable />
      </v-col>
    </v-row>
    
    <v-row v-if="!usersStore.loading && usersStore.totalPages > 1">
      <v-col cols="12">
        <PaginationControls
          :current-page="usersStore.currentPage"
          :total-pages="usersStore.totalPages"
          :total-items="usersStore.totalUsers"
          :page-size="usersStore.pageSize"
          @page-changed="handlePageChange"
        />
      </v-col>
    </v-row>

    <!-- Filter Modal Component -->
    <UserFilterModal
      v-model="showFilterModal"
      :current-status="usersStore.statusFilter"
      @apply-filters="applyFilters"
      @clear-filters="clearFilters"
    />
  </v-container>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useUsersStore } from '@/stores/users'
import UserFilters from '@/components/UserFilters.vue'
import UserFilterModal from '@/components/UserFilterModal.vue'
import UserDataTable from '@/components/UserDataTable.vue'
import PaginationControls from '@/components/PaginationControls.vue'

const usersStore = useUsersStore()
const showFilterModal = ref(false)

onMounted(() => {
  // Ensure the page starts at 1 and fetches data when the component is first loaded
  if (usersStore.currentPage !== 1) {
    usersStore.setCurrentPage(1); 
  } else {
    usersStore.fetchUsers();
  }
})

const handlePageChange = (newPage: number) => {
  usersStore.setCurrentPage(newPage)
}

const applyFilters = ({ status }: { status: string }) => {
  usersStore.setStatusFilter(status)
}

const clearFilters = () => {
  usersStore.setStatusFilter('All Users')
}
</script>

<style scoped>
header {
  margin-bottom: 20px;
}
header h1 {
  font-size: 2em;
  margin-bottom: 5px;
}
</style>