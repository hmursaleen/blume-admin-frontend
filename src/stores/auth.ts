import { defineStore } from 'pinia'
import axios from 'axios'
import router from '@/router' // Import router to handle redirects on logout

// Define your API base URL
const API_BASE_URL = 'http://127.0.0.1:8000/api/v1'

interface UserDetails {
  id: number
  email: string
  full_name: string
  role: string
  date_joined: string
  status: string
  // Add other user properties you might fetch
}

export const useAuthStore = defineStore('auth', {
  state: () => ({
    accessToken: localStorage.getItem('accessToken') || null,
    refreshToken: localStorage.getItem('refreshToken') || null,
    user: null as UserDetails | null, // Store detailed user info
    loading: false,
    error: null as string | null,
  }),
  getters: {
    isAuthenticated: (state) => !!state.accessToken,
  },
  actions: {
    async login(email, password) {
      this.loading = true
      this.error = null
      try {
        const response = await axios.post(`${API_BASE_URL}/auth/token/`, {
          email,
          password,
        })
        this.accessToken = response.data.access
        this.refreshToken = response.data.refresh
        localStorage.setItem('accessToken', this.accessToken)
        localStorage.setItem('refreshToken', this.refreshToken)
        
        await this.fetchUserDetails(); // Fetch user details after successful login
        return true
      } catch (err: any) {
        this.error = err.response?.data?.detail || 'Login failed'
        this.accessToken = null
        this.refreshToken = null
        this.user = null
        localStorage.removeItem('accessToken')
        localStorage.removeItem('refreshToken')
        return false
      } finally {
        this.loading = false
      }
    },
    logout() {
      this.accessToken = null
      this.refreshToken = null
      this.user = null
      localStorage.removeItem('accessToken')
      localStorage.removeItem('refreshToken')
      router.push('/login') // Redirect to login page on logout
    },
    async refreshAccessToken() {
      if (!this.refreshToken) {
        this.logout()
        return false
      }
      try {
        const response = await axios.post(`${API_BASE_URL}/auth/token/refresh/`, {
          refresh: this.refreshToken,
        })
        this.accessToken = response.data.access
        localStorage.setItem('accessToken', this.accessToken)
        await this.fetchUserDetails(); // Also fetch user details after refreshing token
        return true
      } catch (err) {
        this.logout()
        return false
      }
    },
    async fetchUserDetails() {
      if (!this.accessToken) {
        this.user = null;
        return null;
      }
      try {
        const response = await axios.get(`${API_BASE_URL}/auth/me/`, {
          headers: { Authorization: `Bearer ${this.accessToken}` }
        });
        this.user = response.data;
        return response.data;
      } catch (error: any) {
        console.error("Failed to fetch user details:", error.response?.data || error);
        this.user = null;
        // If 401, token might be invalid/expired, try to refresh
        if (error.response?.status === 401) {
            const refreshed = await this.refreshAccessToken(); // Try to refresh
            if (refreshed) {
                return this.fetchUserDetails(); // If refreshed, retry fetching details
            }
        }
        this.logout(); // If refresh failed or other error, logout
        return null;
      }
    }
  },
})
