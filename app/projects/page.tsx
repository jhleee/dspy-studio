import { AppLayout } from "@/components/app-layout"

export default function ProjectsPage() {
  return (
    <AppLayout>
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-100">Projects</h1>
            <p className="text-slate-400 mt-2">Manage your DSPy projects</p>
          </div>
          <button type="button" className="rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 transition-colors">
            New Project
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-6 hover:border-slate-700 transition-colors cursor-pointer">
            <div className="flex items-start justify-between mb-4">
              <div className="w-10 h-10 rounded-lg bg-blue-600/20 flex items-center justify-center">
                <span className="text-blue-400 text-xl">📦</span>
              </div>
              <span className="text-xs text-slate-500">Updated 2h ago</span>
            </div>
            <h3 className="text-lg font-semibold text-slate-100 mb-2">Demo Project</h3>
            <p className="text-sm text-slate-400">A sample project for getting started with DSPy Studio</p>
            <div className="flex items-center gap-4 mt-4 text-xs text-slate-500">
              <span>3 pipelines</span>
              <span>2 datasets</span>
              <span>5 metrics</span>
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  )
}
