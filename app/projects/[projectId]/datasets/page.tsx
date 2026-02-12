"use client"

import { AppLayout } from "@/components/app-layout"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Plus, Upload } from "lucide-react"

export default function DatasetsPage({ params }: { params: { projectId: string } }) {
  return (
    <AppLayout>
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-100">Datasets</h1>
            <p className="text-slate-400 mt-2">Manage training, development, and test datasets</p>
          </div>
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            New Dataset
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="border-slate-800 bg-slate-900/50">
            <CardHeader>
              <CardTitle className="text-slate-100">GSM8K Train</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex gap-4 text-sm">
                <div>
                  <div className="text-slate-400">Train</div>
                  <div className="text-lg font-semibold text-blue-400">7,473</div>
                </div>
                <div>
                  <div className="text-slate-400">Dev</div>
                  <div className="text-lg font-semibold text-purple-400">500</div>
                </div>
                <div>
                  <div className="text-slate-400">Test</div>
                  <div className="text-lg font-semibold text-green-400">500</div>
                </div>
              </div>
              <div>
                <div className="text-xs text-slate-400 mb-2">Input Fields</div>
                <div className="flex flex-wrap gap-2">
                  <span className="px-2 py-1 rounded bg-blue-600/20 text-blue-400 text-xs">question</span>
                </div>
              </div>
              <Button variant="outline" className="w-full">
                <Upload className="h-4 w-4 mr-2" />
                View Data
              </Button>
            </CardContent>
          </Card>

          <Card className="border-slate-800 bg-slate-900/50">
            <CardHeader>
              <CardTitle className="text-slate-100">HotpotQA Dev</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex gap-4 text-sm">
                <div>
                  <div className="text-slate-400">Train</div>
                  <div className="text-lg font-semibold text-blue-400">0</div>
                </div>
                <div>
                  <div className="text-slate-400">Dev</div>
                  <div className="text-lg font-semibold text-purple-400">7,405</div>
                </div>
                <div>
                  <div className="text-slate-400">Test</div>
                  <div className="text-lg font-semibold text-green-400">0</div>
                </div>
              </div>
              <div>
                <div className="text-xs text-slate-400 mb-2">Input Fields</div>
                <div className="flex flex-wrap gap-2">
                  <span className="px-2 py-1 rounded bg-blue-600/20 text-blue-400 text-xs">question</span>
                  <span className="px-2 py-1 rounded bg-blue-600/20 text-blue-400 text-xs">context</span>
                </div>
              </div>
              <Button variant="outline" className="w-full">
                <Upload className="h-4 w-4 mr-2" />
                View Data
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </AppLayout>
  )
}
