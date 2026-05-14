import { create } from 'zustand'

interface User {
  uid: string
  email: string
  displayName: string
  photoURL?: string
}

interface AuthStore {
  user: User | null
  loading: boolean
  setUser: (user: User | null) => void
  logout: () => void
  setLoading: (loading: boolean) => void
}

export const useAuthStore = create<AuthStore>((set) => ({
  user: null,
  loading: true,
  setUser: (user) => set({ user }),
  logout: () => set({ user: null }),
  setLoading: (loading) => set({ loading }),
}))