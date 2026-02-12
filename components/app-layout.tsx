"use client"

import { Sidebar } from "@/components/sidebar"
import { useUIStore } from "@/store/ui-store"

export function AppLayout({ children }: { children: React.ReactNode }) {
  const { currentProjectId } = useUIStore()

  return (
    <div className="flex h-screen overflow-hidden bg-slate-950">
      <Sidebar />
      <main className="flex-1 overflow-auto">
        {children}
      </main>
    </div>
  )
}
