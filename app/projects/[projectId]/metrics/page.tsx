"use client"

import { AppLayout } from "@/components/app-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Plus } from "lucide-react"

export default function MetricsPage({ params }: { params: { projectId: string } }) {
  return (
    <AppLayout>
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-100">Metrics</h1>
            <p className="text-slate-400 mt-2">Define evaluation metrics for optimization</p>
          </div>
          <button type="button" className="rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 transition-colors flex items-center">
            <Plus className="h-4 w-4 mr-2" />
            New Metric
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          <Card className="border-slate-800 bg-slate-900/50">
            <CardHeader>
              <CardTitle className="text-slate-100">Exact Match</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-1 rounded-full text-xs bg-blue-600/20 text-blue-400">Built-in</span>
                </div>
                <p className="text-sm text-slate-400">
                  Checks if the predicted answer exactly matches the ground truth
                </p>
              </div>
            </CardContent>
          </Card>

          <Card className="border-slate-800 bg-slate-900/50">
            <CardHeader>
              <CardTitle className="text-slate-100">F1 Score</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-1 rounded-full text-xs bg-blue-600/20 text-blue-400">Built-in</span>
                </div>
                <p className="text-sm text-slate-400">
                  Calculates F1 score between prediction and reference
                </p>
              </div>
            </CardContent>
          </Card>

          <Card className="border-slate-800 bg-slate-900/50">
            <CardHeader>
              <CardTitle className="text-slate-100">Answer Quality</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-1 rounded-full text-xs bg-purple-600/20 text-purple-400">LLM Judge</span>
                </div>
                <p className="text-sm text-slate-400">
                  Uses LLM to evaluate answer quality on a scale of 1-5
                </p>
                <div className="pt-2">
                  <code className="text-xs bg-slate-800 px-2 py-1 rounded text-slate-300">
                    Threshold: 3.0
                  </code>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AppLayout>
  )
}
