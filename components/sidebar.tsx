"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { useUIStore } from "@/store/ui-store"
import {
  FolderKanban,
  GitBranch,
  FileText,
  Database,
  Target,
  Zap,
  BarChart3,
  Clock,
  Settings,
  ChevronLeft,
  ChevronRight,
} from "lucide-react"

const navItems = [
  { id: "projects" as const, label: "Projects", icon: FolderKanban, href: "/projects" },
  { id: "pipeline" as const, label: "Pipeline", icon: GitBranch, href: "/projects/[projectId]/pipeline" },
  { id: "signatures" as const, label: "Signatures", icon: FileText, href: "/projects/[projectId]/signatures" },
  { id: "datasets" as const, label: "Datasets", icon: Database, href: "/projects/[projectId]/datasets" },
  { id: "metrics" as const, label: "Metrics", icon: Target, href: "/projects/[projectId]/metrics" },
  { id: "optimize" as const, label: "Optimize", icon: Zap, href: "/projects/[projectId]/optimize" },
  { id: "evaluate" as const, label: "Evaluate", icon: BarChart3, href: "/projects/[projectId]/evaluate" },
  { id: "runs" as const, label: "Runs", icon: Clock, href: "/projects/[projectId]/runs" },
  { id: "settings" as const, label: "Settings", icon: Settings, href: "/projects/[projectId]/settings" },
]

export function Sidebar() {
  const pathname = usePathname()
  const { sidebarOpen, setSidebarOpen } = useUIStore()
  const { currentProjectId } = useUIStore()

  return (
    <div
      className={cn(
        "flex flex-col border-r border-slate-800 bg-slate-950 transition-all duration-300",
        sidebarOpen ? "w-64" : "w-16"
      )}
    >
      <div className="flex h-14 items-center justify-between border-b border-slate-800 px-4">
        {sidebarOpen && (
          <Link href="/" className="text-lg font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            DSPy Studio
          </Link>
        )}
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className={cn(!sidebarOpen && "mx-auto")}
        >
          {sidebarOpen ? <ChevronLeft className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
        </Button>
      </div>

      <nav className="flex-1 space-y-1 p-2">
        {navItems.map((item) => {
          const Icon = item.icon
          const isActive = pathname === item.href ||
            (item.id !== "projects" && pathname.startsWith(item.href.replace("[projectId]", currentProjectId || "")))

          return (
            <Link
              key={item.id}
              href={item.href.replace("[projectId]", currentProjectId || "")}
              className={cn(
                "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors",
                isActive
                  ? "bg-blue-600/20 text-blue-400"
                  : "text-slate-400 hover:bg-slate-800 hover:text-slate-200",
                !sidebarOpen && "justify-center"
              )}
            >
              <Icon className="h-5 w-5 flex-shrink-0" />
              {sidebarOpen && <span>{item.label}</span>}
            </Link>
          )
        })}
      </nav>
    </div>
  )
}
