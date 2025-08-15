import api from './axios'

const BASE_URL = 'https://reqres.in/api'

export async function loginAPI(email: string, password: string) {
  try {
    const res = await api.post(`${BASE_URL}/login`, { email, password })
    return res.data
  } catch (err: any) {
    throw new Error(err.response?.data?.error || 'Invalid credentials')
  }
}

export async function registerAPI(email: string, password: string) {
  try {
    const res = await api.post(`${BASE_URL}/register`, { email, password })
    return res.data
  } catch (err: any) {
    throw new Error(err.response?.data?.error || 'Registration failed')
  }
}
