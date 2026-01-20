<template>
  <v-app>
    <!-- Left Navigation Drawer (Sidebar) -->
    <v-navigation-drawer permanent>
      <v-list-item class="pa-4">
        <v-list-item-title class="text-h5 font-weight-bold">Blume Admin</v-list-item-title>
      </v-list-item>

      <v-divider></v-divider>

      <v-list density="compact" nav>
        <v-list-item
          v-for="item in navItems"
          :key="item.title"
          :to="item.to"
          router
          exact
          :prepend-icon="item.icon"
          :active="isActive(item.to)"
          color="primary"
        >
          <v-list-item-title>{{ item.title }}</v-list-item-title>
        </v-list-item>
      </v-list>
    </v-navigation-drawer>

    <!-- App Bar (Header) -->
    <v-app-bar flat border>
      <v-app-bar-title>{{ currentRouteTitle }}</v-app-bar-title>

      <v-spacer></v-spacer>

      <v-menu offset-y>
        <template v-slot:activator="{ props }">
          <v-btn text v-bind="props" class="text-none">
            <v-avatar size="36" color="grey-lighten-2" class="mr-2">
              <!-- Static initials as per UI design -->
              <span class="text-h6">AM</span>
            </v-avatar>
            <!-- Static name as per UI design -->
            Alex Morgan
            <v-icon right>mdi-menu-down</v-icon>
          </v-btn>
        </template>
        <v-list>
          <v-list-item @click="logout">
            <v-list-item-title>Logout</v-list-item-title>
          </v-list-item>
        </v-list>
      </v-menu>
    </v-app-bar>

    <!-- Main Content Area -->
    <v-main class="bg-grey-lighten-3">
      <router-view />
    </v-main>
  </v-app>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const drawer = ref(true) // Not used for a permanent drawer, but good to have
const router = useRouter()
const route = useRoute()
const authStore = useAuthStore()

const navItems = [
  { title: 'Dashboard', icon: 'mdi-view-dashboard', to: '/dashboard' },
  { title: 'Users', icon: 'mdi-account-multiple', to: '/users' },
  { title: 'Moderation', icon: 'mdi-shield-check', to: '/moderation' },
  { title: 'Content Studio', icon: 'mdi-pencil-box', to: '/content-studio' },
  { title: 'Groups', icon: 'mdi-account-group', to: '/groups' },
  { title: 'Analytics', icon: 'mdi-chart-bar', to: '/analytics' },
  { title: 'Settings', icon: 'mdi-cog', to: '/settings' },
]

// Determine the title from the route's meta field, or generate from path
const currentRouteTitle = computed(() => {
    if (route.meta.title) {
        return route.meta.title;
    }
    // Fallback for routes without a meta title
    const name = route.name?.toString() || '';
    return name.replace(/([A-Z])/g, ' $1').trim();
});


const isActive = (path) => {
    return route.path === path;
}

const logout = () => {
  authStore.logout()
  router.push('/login')
}
</script>
