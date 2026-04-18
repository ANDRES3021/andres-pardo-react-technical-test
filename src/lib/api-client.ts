import axios, { type AxiosRequestHeaders, type InternalAxiosRequestConfig } from 'axios'

import { useAuthStore } from '@/components/store/useAuthStore'

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL ?? 'https://dummyjson.com',
  headers: {
    'Content-Type': 'application/json',
  },
})

apiClient.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  const token = useAuthStore.getState().token
  if (token) {
    config.headers = (config.headers ?? {}) as AxiosRequestHeaders
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (axios.isAxiosError(error) && error.response?.status === 401) {
      try {
        useAuthStore.getState().logout()
      } catch {
        throw new Error('Logout failed')
      }
      window.location.href = '/auth'
    }
    return Promise.reject(error)
  },
)

export default apiClient
