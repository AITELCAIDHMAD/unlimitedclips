import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'

interface Clip {
  id: string
  title: string
  description: string
  tags: string[]
  createdAt: string
  updatedAt: string
  path: string
}

interface Project {
  id: string
  title: string
  description: string
  tags: string[]
  createdAt: string
  updatedAt: string
  path: string
  clips: Clip[]
}

// Define your store state interface
interface AppState {
  // User preferences
  theme: 'light' | 'dark'
  sidebarCollapsed: boolean

  // App data
  licenseKey: string | null
  isPremium: boolean

  projects: Project[]

  // workStarted
  workStarted: boolean
  currentVideoPath: string | null
  setCurrentVideoPath: (path: string | null) => void

  // Actions
  setTheme: (theme: 'light' | 'dark') => void
  setSidebarCollapsed: (collapsed: boolean) => void
  setLicenseKey: (key: string | null) => void
  setIsPremium: (isPremium: boolean) => void
  resetStore: () => void
  setProjects: (projects: Project[]) => void
  setWorkStarted: (workStarted: boolean) => void
}

// Initial state
const initialState = {
  theme: 'light' as const,
  sidebarCollapsed: false,
  licenseKey: null,
  isPremium: false,
  workStarted: false,
  currentVideoPath: null
}

// Create the store with persist middleware
export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      ...initialState,
      projects: [],
      workStarted: false,
      currentVideoPath: null,
      // Actions
      setTheme: (theme) => set({ theme }),

      setSidebarCollapsed: (collapsed) => set({ sidebarCollapsed: collapsed }),

      setLicenseKey: (key) => set({ licenseKey: key }),

      setIsPremium: (isPremium) => set({ isPremium }),

      resetStore: () => set(initialState),
      setProjects: (projects) => set({ projects }),
      setWorkStarted: (workStarted) => set({ workStarted }),
      setCurrentVideoPath: (path) => set({ currentVideoPath: path })
    }),
    {
      name: 'unlimitedclips', // unique name for localStorage key
      storage: createJSONStorage(() => localStorage), // uses localStorage by default

      // Optional: specify which parts to persist (omit to persist everything)2
      partialize: (state) => ({
        theme: state.theme,
        sidebarCollapsed: state.sidebarCollapsed,
        licenseKey: state.licenseKey,
        isPremium: state.isPremium,
        projects: state.projects,
        currentVideoPath: state.currentVideoPath
      }),

      // Optional: version for migrations
      version: 1,

      // Optional: migration function for version updates
      migrate: (persistedState: any, version: number) => {
        if (version === 0) {
          // migration logic from version 0 to 1
          return persistedState
        }
        return persistedState
      }
    }
  )
)
