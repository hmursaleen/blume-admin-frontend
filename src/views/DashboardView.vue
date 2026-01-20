<template>
  <v-container fluid class="py-6">
    <v-row>
      <v-col cols="12">
        <h1>Dashboard</h1>
        <p class="text-medium-emphasis">Overview of your application's activity.</p>
      </v-col>
    </v-row>

    <!-- Stat Cards Section -->
    <v-row>
      <v-col cols="12" sm="6" md="4" lg="3" v-for="(card, i) in statCards" :key="i">
        <v-card class="pa-4" rounded="lg" elevation="2">
          <div class="d-flex align-center mb-2">
            <v-icon :color="card.color" size="28" class="mr-3">{{ card.icon }}</v-icon>
            <span class="text-subtitle-1 font-weight-medium text-medium-emphasis">{{ card.title }}</span>
          </div>
          <div class="text-h5 font-weight-bold">{{ card.value }}</div>
          <div class="text-caption text-medium-emphasis">{{ card.change }}</div>
        </v-card>
      </v-col>
    </v-row>

    <!-- Engagement Chart Section -->
    <v-row class="mt-4">
      <v-col cols="12">
        <v-card class="pa-4" rounded="lg" elevation="2">
          <v-card-title class="text-h6 font-weight-bold pb-2">Daily/Weekly Engagement</v-card-title>
          <v-card-text>
            <!-- Placeholder for a chart -->
            <div class="chart-placeholder d-flex align-center justify-center bg-grey-lighten-4 rounded" style="height: 300px;">
              <v-icon size="64" color="grey-darken-1">mdi-chart-line</v-icon>
              <span class="text-h6 text-grey-darken-1 ml-4">Chart Placeholder</span>
            </div>
            <p class="text-caption text-medium-emphasis mt-3">This chart will display engagement data over time.</p>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const authStore = useAuthStore()
const router = useRouter()

// Placeholder data for stat cards to match UI design
const statCards = [
  { title: 'Total Users', value: '2,500', change: '+15% from last month', icon: 'mdi-account-group', color: 'blue' },
  { title: 'Active Users', value: '1,800', change: '+10% from last month', icon: 'mdi-account-check', color: 'green' },
  { title: 'User-Generated Posts', value: '750', change: '+20% from last week', icon: 'mdi-post', color: 'purple' },
  { title: 'Trending Interactions', value: '500k', change: 'Up by 5%', icon: 'mdi-fire', color: 'orange' },
  { title: 'Most Active Groups', value: 'Community Hub', change: 'Increased activity', icon: 'mdi-forum', color: 'red' },
];

const handleLogout = () => {
  authStore.logout()
  // No need for router.push here, logout action in store handles it.
}
</script>
