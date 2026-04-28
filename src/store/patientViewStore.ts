import { create } from 'zustand'

type PatientViewMode = 'grid' | 'list'

type PatientViewState = {
  mode: PatientViewMode
  setMode: (mode: PatientViewMode) => void
  toggleMode: () => void
}

export const usePatientViewStore = create<PatientViewState>((set) => ({
  mode: 'grid',
  setMode: (mode) => set({ mode }),
  toggleMode: () => set((state) => ({ mode: state.mode === 'grid' ? 'list' : 'grid' })),
}))
