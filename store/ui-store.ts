import { create } from "zustand"

interface UIState {
  sidebarOpen: boolean
  selectedTab: "projects" | "pipeline" | "signatures" | "datasets" | "metrics" | "optimize" | "evaluate" | "runs" | "settings"
  currentProjectId: string | null

  setSidebarOpen: (open: boolean) => void
  setSelectedTab: (tab: UIState["selectedTab"]) => void
  setCurrentProjectId: (projectId: string | null) => void
}

export const useUIStore = create<UIState>((set) => ({
  sidebarOpen: true,
  selectedTab: "projects",
  currentProjectId: null,

  setSidebarOpen: (open) => set({ sidebarOpen: open }),
  setSelectedTab: (tab) => set({ selectedTab: tab }),
  setCurrentProjectId: (projectId) => set({ currentProjectId: projectId }),
}))
