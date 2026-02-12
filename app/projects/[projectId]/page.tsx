"use client"

import { AppLayout } from "@/components/app-layout"
import { useEffect } from "react"
import { useUIStore } from "@/store/ui-store"

export default function ProjectOverviewPage({ params }: { params: { projectId: string } }) {
  const { setCurrentProjectId } = useUIStore()

  useEffect(() => {
    setCurrentProjectId(params.projectId)
  }, [params.projectId, setCurrentProjectId])

  return (
    <AppLayout>
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-100">Project Overview</h1>
          <p className="text-slate-400 mt-2">Project ID: {params.projectId}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-6">
            <div className="text-sm text-slate-400 mb-2">Pipelines</div>
            <div className="text-3xl font-bold text-slate-100">3</div>
          </div>
          <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-6">
            <div className="text-sm text-slate-400 mb-2">Signatures</div>
            <div className="text-3xl font-bold text-slate-100">12</div>
          </div>
          <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-6">
            <div className="text-sm text-slate-400 mb-2">Datasets</div>
            <div className="text-3xl font-bold text-slate-100">5</div>
          </div>
          <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-6">
            <div className="text-sm text-slate-400 mb-2">Runs</div>
            <div className="text-3xl font-bold text-slate-100">47</div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-6">
            <h2 className="text-lg font-semibold text-slate-100 mb-4">Recent Runs</h2>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 rounded-lg bg-slate-800/50">
                <div>
                  <div className="text-sm font-medium text-slate-100">Pipeline Run #42</div>
                  <div className="text-xs text-slate-500">2 hours ago</div>
                </div>
                <span className="px-2 py-1 rounded-full text-xs bg-green-600/20 text-green-400">Completed</span>
              </div>
              <div className="flex items-center justify-between p-3 rounded-lg bg-slate-800/50">
                <div>
                  <div className="text-sm font-medium text-slate-100">Optimization #8</div>
                  <div className="text-xs text-slate-500">5 hours ago</div>
                </div>
                <span className="px-2 py-1 rounded-full text-xs bg-green-600/20 text-green-400">Completed</span>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-6">
            <h2 className="text-lg font-semibold text-slate-100 mb-4">Quick Actions</h2>
            <div className="grid grid-cols-2 gap-3">
              <button type="button" className="p-4 rounded-lg bg-slate-800/50 hover:bg-slate-700/50 transition-colors text-left">
                <div className="text-sm font-medium text-slate-100">New Pipeline</div>
                <div className="text-xs text-slate-500 mt-1">Create a new pipeline</div>
              </button>
              <button type="button" className="p-4 rounded-lg bg-slate-800/50 hover:bg-slate-700/50 transition-colors text-left">
                <div className="text-sm font-medium text-slate-100">Upload Dataset</div>
                <div className="text-xs text-slate-500 mt-1">Import CSV/JSON data</div>
              </button>
              <button type="button" className="p-4 rounded-lg bg-slate-800/50 hover:bg-slate-700/50 transition-colors text-left">
                <div className="text-sm font-medium text-slate-100">Run Pipeline</div>
                <div className="text-xs text-slate-500 mt-1">Execute selected pipeline</div>
              </button>
              <button type="button" className="p-4 rounded-lg bg-slate-800/50 hover:bg-slate-700/50 transition-colors text-left">
                <div className="text-sm font-medium text-slate-100">View Metrics</div>
                <div className="text-xs text-slate-500 mt-1">See evaluation results</div>
              </button>
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  )
}
