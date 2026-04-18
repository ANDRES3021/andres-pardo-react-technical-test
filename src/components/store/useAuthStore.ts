import { create } from 'zustand'
import { persist } from 'zustand/middleware'

type User = { id?: number | string; email?: string; name?: string } | null

type AuthStore = {
  token: string | null
  user: User
  isAuthenticated: boolean
  login: (token: string, user?: User) => void
  logout: () => void
}

const STORAGE_KEY = 'app:auth'
const useAuthStore = create<AuthStore>()(
  persist(
    (set) => ({
      token: null,
      user: null,
      isAuthenticated: false,
      login: (token, user) => set({ token, user: user ?? null, isAuthenticated: true }),
      logout: () => set({ token: null, user: null, isAuthenticated: false }),
    }),
    {
      name: STORAGE_KEY,
      partialize: (state) => ({ token: state.token, user: state.user }),
    },
  ),
)

export { useAuthStore }
export type { AuthStore, User }
export default useAuthStore
