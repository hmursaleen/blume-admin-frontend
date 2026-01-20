<template>
  <v-card flat rounded="lg" elevation="2">
    <!-- Only show table if there are users and not loading -->
    <template v-if="usersStore.hasUsers && !usersStore.loading">
      <v-table density="comfortable">
        <thead>
          <tr>
            <th class="text-left"><v-checkbox density="compact" hide-details></v-checkbox></th>
            <th class="text-left">User</th>
            <th class="text-left">Role</th>
            <th class="text-left">Join Date</th>
            <th class="text-left">Status</th>
            <th class="text-left">Action</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="user in usersStore.users" :key="user.id">
            <td><v-checkbox density="compact" hide-details></v-checkbox></td>
            <td>
              <div class="d-flex align-center">
                <v-avatar color="grey-lighten-2" size="36" class="mr-3 text-white font-weight-bold">
                  {{ user.full_name ? user.full_name.charAt(0).toUpperCase() : user.email.charAt(0).toUpperCase() }}
                </v-avatar>
                <div>
                  <div class="font-weight-medium text-capitalize">{{ user.full_name || 'N/A' }}</div>
                  <div class="text-caption text-medium-emphasis">{{ user.email }}</div>
                </div>
              </div>
            </td>
            <td>{{ getDisplayRole(user) }}</td>
            <td>{{ formatDate(user.date_joined) }}</td>
            <td>
              <v-chip :color="getStatusColor(user.status)" size="small" label>
                {{ user.status }}
              </v-chip>
            </td>
            <td>
              <v-menu>
                <template v-slot:activator="{ props }">
                  <v-btn icon="mdi-dots-vertical" variant="text" size="small" v-bind="props"></v-btn>
                </template>
                <v-list density="compact">
                  <v-list-item @click="viewProfile(user.id)">
                    <v-list-item-title>View Profile</v-list-item-title>
                  </v-list-item>
                  <v-list-item
                    v-if="user.status === 'Deactivated' || user.status === 'Suspended'"
                    @click="reactivateUser(user.id)"
                  >
                    <v-list-item-title>Reactivate User</v-list-item-title>
                  </v-list-item>
                  <v-list-item
                    v-if="user.status === 'Active'"
                    @click="suspendUser(user.id)"
                    color="error"
                  >
                    <v-list-item-title>Suspend User</v-list-item-title>
                  </v-list-item>
                  <v-list-item @click="flagForReview(user.id)">
                    <v-list-item-title>Flag for Review</v-list-item-title>
                  </v-list-item>
                </v-list>
              </v-menu>
            </td>
          </tr>
        </tbody>
      </v-table>
    </template>
    
    <!-- Show alert if no users and not loading -->
    <div v-else-if="!usersStore.loading" class="pa-4 text-center">
      <v-alert type="info" variant="tonal" class="mt-4">No users found matching your criteria.</v-alert>
    </div>
  </v-card>
</template>

<script setup lang="ts">
import { useUsersStore } from '@/stores/users'

const usersStore = useUsersStore()

const formatDate = (dateString: string) => {
  const options: Intl.DateTimeFormatOptions = { year: 'numeric', month: 'long', day: 'numeric' }
  return new Date(dateString).toLocaleDateString(undefined, options)
}

const getStatusColor = (status: string) => {
  switch (status.toLowerCase()) {
    case 'active':
      return 'success'
    case 'deactivated':
      return 'grey'
    case 'suspended':
      return 'error'
    default:
      return 'info'
  }
}

// Temporary function to display varied roles for UI matching from Figma
const getDisplayRole = (user: any) => {
  // Directly map based on backend role logic, then apply dummy for visual diversity
  if (user.role === 'Super Admin') return 'Super Admin';
  if (user.role === 'Admin') return 'Admin';
  if (user.role === 'Parent') return 'Parent';

  // For generic 'User' from backend, assign dummy roles for UI matching
  if (user.id % 3 === 0) return 'Expert'; // Assign to some users for visual
  if (user.id % 2 === 0) return 'Teen';   // Assign to some users for visual
  return 'User'; // Default generic user
};

// Action handlers (for now, just console logs or call store methods if implemented)
const viewProfile = (userId: number) => {
  console.log(`View Profile for user: ${userId}`)
  // router.push(`/users/${userId}/profile`); // Placeholder for navigation
}

const reactivateUser = (userId: number) => {
  console.log(`Reactivating user: ${userId}`)
  usersStore.reactivateUser(userId) // Call store action
}

const suspendUser = (userId: number) => {
  console.log(`Suspending user: ${userId}`)
  usersStore.suspendUser(userId) // Call store action
}

const flagForReview = (userId: number) => {
  console.log(`Flagging for review: ${userId}`)
  // usersStore.flagForReview(userId) // Placeholder for store action
}
</script>

<style scoped>
/* No specific scoped styles needed, Vuetify handles most styling */
.text-capitalize {
    text-transform: capitalize !important;
}
</style>