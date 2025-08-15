<script setup lang="ts"></script>

<template>
  <v-app>
    <v-app-bar app>
      <v-toolbar-title>Personal Knowledge Graph</v-toolbar-title>
      <v-spacer />
      <template v-if="auth.token">
        <span class="mr-2">{{ auth.user?.email }}</span>
        <v-btn @click="logout" text>Logout</v-btn>
      </template>
      <template v-else>
        <v-btn to="/login" text>Login</v-btn>
        <v-btn to="/register" text>Register</v-btn>
      </template>
    </v-app-bar>
    <v-main>
      <router-view />
      <router-link :to="{ name: 'note-view', params: { id: note.id } }">{{
        note.title
      }}</router-link>
    </v-main>
  </v-app>
</template>

<script setup lang="ts">
import { useAuthStore } from './stores/auth'
import { useRouter } from 'vue-router'

const auth = useAuthStore()
const router = useRouter()

function logout() {
  auth.logout()
  router.push('/login')
}
</script>
