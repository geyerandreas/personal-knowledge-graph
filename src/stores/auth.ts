import { loginAPI, registerAPI } from '@/api/auth'
import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useAuthStore = defineStore('auth', () => {
  const user = ref<{ email: string } | null>(null)
  const token = ref<string | null>(localStorage.getItem('token'))
  const error = ref<string | null>(null)
  const loading = ref(false)

  function setAuth(data: { token: string; email: string }) {
    token.value = data.token
    user.value = { email: data.email }
    localStorage.setItem('token', data.token)
    localStorage.setItem('user', JSON.stringify(user.value))
  }

  async function login(email: string, password: string) {
    loading.value = true
    error.value = null

    try {
      const data = await loginAPI(email, password)
      setAuth({ token: data.token, email })
      return true
    } catch (err: any) {
      error.value = err.message || 'Login failed'
      return false
    } finally {
      loading.value = false
    }
  }

  async function register(email: string, password: string) {
    loading.value = true
    error.value = null

    try {
      const data = await registerAPI(email, password)
      setAuth({ token: data.token, email })
      return true
    } catch (err: any) {
      error.value = err.message || 'Registration failed'
      return false
    } finally {
      loading.value = false
    }
  }

  function logout() {
    token.value = null
    user.value = null
    localStorage.removeItem('token')
    localStorage.removeItem('user')
  }

  if (token.value && !user.value) {
    const savedUser = localStorage.getItem('user')
    if (savedUser) {
      user.value = JSON.parse(savedUser)
    }
  }

  return {
    user,
    token,
    error,
    loading,
    login,
    register,
    logout,
  }
})
