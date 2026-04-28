import { onAuthStateChanged, signInWithEmailAndPassword, signOut } from 'firebase/auth'
import type { User } from 'firebase/auth'
import { create } from 'zustand'
import { auth } from '../services/firebase'

type AuthState = {
  user: User | null
  isLoading: boolean
  errorMessage: string | null
  signIn: (email: string, password: string) => Promise<void>
  logout: () => Promise<void>
  clearError: () => void
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isLoading: true,
  errorMessage: null,
  signIn: async (email, password) => {
    set({ isLoading: true, errorMessage: null })
    try {
      await signInWithEmailAndPassword(auth, email, password)
      set({ errorMessage: null })
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Login failed. Please retry.'
      set({ errorMessage: message })
    } finally {
      set({ isLoading: false })
    }
  },
  logout: async () => {
    await signOut(auth)
    set({ user: null })
  },
  clearError: () => set({ errorMessage: null }),
}))

export const initializeAuthListener = () => {
  onAuthStateChanged(auth, (user) => {
    useAuthStore.setState({ user, isLoading: false })
  })
}
