<template>
  <v-container class="d-flex justify-center align-center" style="min-height: 80vh">
    <v-card width="400">
      <v-card-title>Register</v-card-title>
      <v-card-text>
        <v-form @submit.prevent="submit">
          <v-text-field v-model="email" label="Email" type="email" required />
          <v-text-field v-model="password" label="Password" type="password" required />
          <v-btn :loading="loading" type="submit" color="primary" class="mt-2" block
            >Register</v-btn
          >
          <v-alert v-if="error" type="error" class="mt-2">{{ error }}</v-alert>
        </v-form>
      </v-card-text>
      <v-card-actions>
        <v-btn to="/login" variant="text">Back to Login</v-btn>
      </v-card-actions>
    </v-card>
  </v-container>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { useAuthStore } from '../stores/auth'
import { useRouter } from 'vue-router'

const auth = useAuthStore()
const router = useRouter()
const email = ref('')
const password = ref('')
const loading = computed(() => auth.loading)
const error = computed(() => auth.error)

async function submit() {
  const success = await auth.register(email.value, password.value)
  if (success) router.push('/')
}
</script>
