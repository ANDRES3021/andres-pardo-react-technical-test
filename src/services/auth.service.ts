import type { UseMutationResult, UseQueryResult } from '@tanstack/react-query'
import { useMutation, useQuery } from '@tanstack/react-query'

import { useAuthStore } from '@/components/store/useAuthStore'
import apiClient from '@/lib/api-client'
import type {
  AuthUser,
  LoginRequest,
  LoginResponse,
  ResetPasswordRequest,
  ResetPasswordResponse,
} from '@/types/auth.type'

const MOCK_DELAY = 1500

const mockDelay = <T>(data: T): Promise<T> =>
  new Promise((resolve) => setTimeout(() => resolve(data), MOCK_DELAY))

const authKeys = {
  all: ['auth'] as const,
  me: () => [...authKeys.all, 'me'] as const,
}

const useGetMe = (): UseQueryResult<AuthUser> => {
  const token = useAuthStore((s) => s.token)
  return useQuery({
    queryKey: authKeys.me(),
    queryFn: async (): Promise<AuthUser> => {
      const response = await apiClient.get<AuthUser>('/auth/me')
      return response.data
    },
    enabled: !!token,
    retry: false,
  })
}

const useLogin = (): UseMutationResult<LoginResponse, Error, LoginRequest> => {
  return useMutation({
    mutationFn: async (data: LoginRequest): Promise<LoginResponse> => {
      const response = await apiClient.post<LoginResponse>('/auth/login', {
        username: data.username,
        password: data.password,
      })
      return response.data
    },
    onSuccess: async (data) => {
      const d = data as unknown as Record<string, unknown>
      const token =
        typeof d['accessToken'] === 'string'
          ? (d['accessToken'] as string)
          : typeof d['token'] === 'string'
            ? (d['token'] as string)
            : null

      if (import.meta.env.DEV) {
        void 0
      }
      try {
        if (token) useAuthStore.getState().login(token)
        try {
          const meResp = await apiClient.get<AuthUser>('/auth/me')
          const user = meResp.data
          useAuthStore.getState().login(token, user)
        } catch {
          throw new Error('Logout failed')
        }
      } catch {
        throw new Error('Failed to set token in auth store')
      }
    },
  })
}

const useResetPassword = (): UseMutationResult<
  ResetPasswordResponse,
  Error,
  ResetPasswordRequest
> => {
  return useMutation({
    mutationFn: async (data: ResetPasswordRequest): Promise<ResetPasswordResponse> => {
      return mockDelay({
        message: `Se ha enviado un enlace de recuperación a ${data.email}`,
      })
    },
  })
}

export { authKeys, useGetMe, useLogin, useResetPassword }
