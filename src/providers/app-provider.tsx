import { useEffect } from 'react'
import { Toaster } from 'react-hot-toast'
import { RouterProvider } from 'react-router-dom'

import { useAuthStore } from '@/components/store/useAuthStore'
import apiClient from '@/lib/api-client'
import QueryProvider from '@/providers/query-provider'
import appRouter from '@/routes/app-routes'

const AppProvider = () => {
  useEffect(() => {
    const state = useAuthStore.getState()
    if (state.token) {
      apiClient.defaults.headers.common['Authorization'] = `Bearer ${state.token}`
    }
  }, [])

  return (
    <QueryProvider>
      <RouterProvider router={appRouter} />
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3000,
          style: {
            borderRadius: '0.5rem',
            fontSize: '0.875rem',
          },
        }}
      />
    </QueryProvider>
  )
}

export default AppProvider
