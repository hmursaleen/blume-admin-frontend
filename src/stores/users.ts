import { defineStore } from 'pinia'
import axios from 'axios'
import { useAuthStore } from './auth' // Import the auth store to get the access token

// Define your API base URL
const API_BASE_URL = 'http://127.0.0.1:8000/api/v1'

interface UserAdmin {
  id: number
  email: string
  full_name: string
  role: string
  date_joined: string // ISO 8601 string
  status: string
}

interface UserAdminState {
  users: UserAdmin[]
  totalUsers: number
  currentPage: number
  pageSize: number
  searchQuery: string
  statusFilter: string // e.g., 'All Users', 'Active', 'Deactivated', 'Suspended'
  roleFilter: string // e.g., 'All Roles', 'User', 'Admin', 'Super Admin', 'Parent'
  loading: boolean
  error: string | null
}

export const useUsersStore = defineStore('users', {
  state: (): UserAdminState => ({
    users: [],
    totalUsers: 0,
    currentPage: 1,
    pageSize: 20, // Matches backend default pagination
    searchQuery: '',
    statusFilter: 'All Users',
    roleFilter: 'All Roles', // Retaining for potential future use or display logic
    loading: false,
    error: null,
  }),
  getters: {
    hasUsers: (state) => state.users.length > 0,
    totalPages: (state) => Math.ceil(state.totalUsers / state.pageSize),
  },
  actions: {
    async fetchUsers() {
      this.loading = true
      this.error = null
      const authStore = useAuthStore()

      if (!authStore.accessToken) {
        this.error = 'Authentication token not found.'
        this.loading = false
        return
      }

      try {
        const params: Record<string, any> = {
          page: this.currentPage,
          page_size: this.pageSize,
        }

        if (this.searchQuery) {
          params.search = this.searchQuery
        }
        if (this.statusFilter !== 'All Users') {
          params.status = this.statusFilter
        }
        // roleFilter is not sent to backend per current discussion, but kept for UI if needed
        // if (this.roleFilter !== 'All Roles') {
        //   params.role = this.roleFilter;
        // }


        const response = await axios.get(`${API_BASE_URL}/admin/users/`, {
          headers: {
            Authorization: `Bearer ${authStore.accessToken}`,
          },
          params,
        })

        this.users = response.data.results
        this.totalUsers = response.data.count
      } catch (err: any) {
        this.error = err.response?.data?.detail || 'Failed to fetch users.'
        // If 401, token might be expired, try to refresh
        if (err.response?.status === 401) {
          const refreshed = await authStore.refreshAccessToken()
          if (refreshed) {
            // Retry the original request
            await this.fetchUsers()
          } else {
            // Token refresh failed, redirect to login
            authStore.logout()
          }
        }
      } finally {
        this.loading = false
      }
    },
    setSearchQuery(query: string) {
      this.searchQuery = query
      this.currentPage = 1 // Reset to first page on new search
      this.fetchUsers()
    },
    setStatusFilter(status: string) {
      this.statusFilter = status
      this.currentPage = 1 // Reset to first page on new filter
      this.fetchUsers()
    },
    setRoleFilter(role: string) { // Keep this action for potential future use
      this.roleFilter = role
      this.currentPage = 1 // Reset to first page on new filter
      this.fetchUsers()
    },
    setCurrentPage(page: number) {
      if (page >= 1 && page <= this.totalPages) {
        this.currentPage = page
        this.fetchUsers()
      }
    },
    // Future actions for user actions like suspend, reactivate, etc.
    async suspendUser(userId: number) {
      console.log(`Suspending user: ${userId}`);
      // API call to backend
      // await axios.patch(`${API_BASE_URL}/admin/users/${userId}/suspend/`, { headers: { Authorization: `Bearer ${authStore.accessToken}` } });
      await this.fetchUsers(); // Refresh list after action
    },
    async reactivateUser(userId: number) {
      console.log(`Reactivating user: ${userId}`);
      // API call to backend
      // await axios.patch(`${API_BASE_URL}/admin/users/${userId}/reactivate/`, { headers: { Authorization: `Bearer ${authStore.accessToken}` } });
      await this.fetchUsers(); // Refresh list after action
    },
    async resetUserPassword(userId: number) {
        console.log(`Resetting password for user: ${userId}`);
        // API call to backend
        // await axios.post(`${API_BASE_URL}/admin/users/${userId}/reset-password/`, { headers: { Authorization: `Bearer ${authStore.accessToken}` } });
        // Handle notification to admin
    },
  },
})
