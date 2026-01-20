import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import AdminLayout from '@/layouts/AdminLayout.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/login',
      name: 'Login',
      component: () => import('@/views/LoginView.vue'),
      meta: { requiresAuth: false, title: 'Login' },
    },
    {
      path: '/',
      component: AdminLayout,
      meta: { requiresAuth: true },
      children: [
        {
          path: 'dashboard',
          name: 'Dashboard',
          component: () => import('@/views/DashboardView.vue'),
          meta: { title: 'Dashboard' },
        },
        {
          path: 'users',
          name: 'UserManagement',
          component: () => import('@/views/UserManagementView.vue'),
          meta: { title: 'User Management' },
        },
        // Placeholder routes for other nav items, pointing to DashboardView for now
        { path: 'moderation', name: 'Moderation', component: () => import('@/views/DashboardView.vue'), meta: { title: 'Moderation' } },
        { path: 'content-studio', name: 'ContentStudio', component: () => import('@/views/DashboardView.vue'), meta: { title: 'Content Studio' } },
        { path: 'groups', name: 'Groups', component: () => import('@/views/DashboardView.vue'), meta: { title: 'Groups' } },
        { path: 'analytics', name: 'Analytics', component: () => import('@/views/DashboardView.vue'), meta: { title: 'Analytics' } },
        { path: 'settings', name: 'Settings', component: () => import('@/views/DashboardView.vue'), meta: { title: 'Settings' } },
      ],
    },
    {
      path: '/',
      redirect: '/login',
    },
    {
      path: '/:pathMatch(.*)*',
      name: 'NotFound',
      component: () => import('@/views/NotFoundView.vue'),
      meta: { title: 'Page Not Found' },
    },
  ],
})

// Navigation Guard to check authentication and user details
router.beforeEach(async (to, from, next) => { // Made async for fetchUserDetails
  const authStore = useAuthStore()

  // Attempt to fetch user details if authenticated but user object is empty
  // This handles page refreshes where token exists but user state is lost
  if (authStore.isAuthenticated && !authStore.user) {
    await authStore.fetchUserDetails();
    // If fetching details failed (e.g., token expired), logout and redirect
    if (!authStore.user) {
      authStore.logout(); // authStore.logout already redirects to /login
      return; // Stop navigation
    }
  }

  if (to.meta.requiresAuth && !authStore.isAuthenticated) {
    // If route requires auth and user is not authenticated, redirect to login
    next('/login')
  } else if (to.name === 'Login' && authStore.isAuthenticated) {
    // If user is authenticated and tries to go to login, redirect to dashboard
    next('/dashboard')
  } else {
    next() // Proceed to route
  }
})

export default router