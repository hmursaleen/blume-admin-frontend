<template>
  <v-app>
    <v-main class="d-flex align-center justify-center bg-grey-lighten-4">
      <v-container>
        <v-row justify="center">
          <v-col cols="12" sm="8" md="6" lg="4">
            <v-card class="pa-8 pb-4" rounded="lg" elevation="12">
              <v-card-title class="text-h5 font-weight-bold text-center mb-6">
                Admin Login
              </v-card-title>
              <v-card-text>
                <v-form @submit.prevent="handleLogin" ref="formRef">
                  <v-text-field
                    v-model="email"
                    label="Email Address"
                    prepend-inner-icon="mdi-email-outline"
                    variant="outlined"
                    density="comfortable"
                    class="mb-4"
                    :rules="[rules.required, rules.email]"
                    clearable
                  ></v-text-field>
                  
                  <v-text-field
                    v-model="password"
                    label="Password"
                    prepend-inner-icon="mdi-lock-outline"
                    :type="showPassword ? 'text' : 'password'"
                    variant="outlined"
                    density="comfortable"
                    class="mb-4"
                    :rules="[rules.required]"
                    clearable
                  >
                    <!-- Use the append-inner slot for the icon -->
                    <template v-slot:append-inner>
                      <v-icon
                        :icon="showPassword ? 'mdi-eye' : 'mdi-eye-off'"
                        @click="showPassword = !showPassword"
                        style="cursor: pointer;"
                      ></v-icon>
                    </template>
                  </v-text-field>

                  <v-btn
                    type="submit"
                    color="primary"
                    size="large"
                    block
                    class="mt-3"
                    :loading="authStore.loading"
                    :disabled="!isFormValid"
                    elevation="4"
                  >
                    Login
                  </v-btn>
                </v-form>

                <v-alert
                  v-if="authStore.error"
                  type="error"
                  variant="tonal"
                  density="compact"
                  class="mt-6"
                >
                  {{ authStore.error }}
                </v-alert>
              </v-card-text>
            </v-card>
          </v-col>
        </v-row>
      </v-container>
    </v-main>
  </v-app>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const authStore = useAuthStore()
const router = useRouter()

const email = ref('')
const password = ref('')
const showPassword = ref(false)
const formRef = ref(null as HTMLFormElement | null);

const rules = {
  required: (value: string) => !!value || 'This field is required.',
  email: (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) || 'Must be a valid email.',
};

const isFormValid = computed(() => {
  return rules.required(email.value) === true && rules.email(email.value) === true && rules.required(password.value) === true;
});

const handleLogin = async () => {
  const { valid } = await formRef.value?.validate();
  if (!valid) return;

  const success = await authStore.login(email.value, password.value)
  if (success) {
    router.push('/dashboard')
  }
}
</script>