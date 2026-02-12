"use client"

import { AppLayout } from "@/components/app-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Clock, CheckCircle, XCircle, Loader2 } from "lucide-react"

export default function RunsPage({ params }: { params: { projectId: string } }) {
  return (
    <AppLayout>
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-100">Runs</h1>
          <p className="text-slate-400 mt-2">View execution history and trace logs</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <div className="p-4 rounded-lg bg-green-600/10 border border-green-600/20">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-green-600/20 flex items-center justify-center">
                <CheckCircle className="h-5 w-5 text-green-400" />
              </div>
              <div>
                <div className="text-2xl font-bold text-green-400">42</div>
                <div className="text-sm text-slate-400">Completed</div>
              </div>
            </div>
          </div>

          <div className="p-4 rounded-lg bg-yellow-600/10 border border-yellow-600/20">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-yellow-600/20 flex items-center justify-center">
                <Loader2 className="h-5 w-5 text-yellow-400 animate-spin" />
              </div>
              <div>
                <div className="text-2xl font-bold text-yellow-400">3</div>
                <div className="text-sm text-slate-400">Running</div>
              </div>
            </div>
          </div>

          <div className="p-4 rounded-lg bg-red-600/10 border border-red-600/20">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-red-600/20 flex items-center justify-center">
                <XCircle className="h-5 w-5 text-red-400" />
              </div>
              <div>
                <div className="text-2xl font-bold text-red-400">2</div>
                <div className="text-sm text-slate-400">Failed</div>
              </div>
            </div>
          </div>
        </div>

        <Card className="border-slate-800 bg-slate-900/50">
          <CardHeader>
            <CardTitle className="text-slate-100">Recent Runs</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="p-4 rounded-lg bg-slate-800/50 hover:bg-slate-700/50 transition-colors cursor-pointer">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <span className="px-2 py-1 rounded-full text-xs bg-green-600/20 text-green-400 flex items-center gap-1">
                      <CheckCircle className="h-3 w-3" />
                      Completed
                    </span>
                    <div>
                      <div className="text-sm font-medium text-slate-100">Pipeline Run #42</div>
                      <div className="text-xs text-slate-500">RAG Pipeline • Single execution</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs text-slate-500">2 hours ago</div>
                    <div className="text-xs text-slate-400">⏱ 3.2s</div>
                  </div>
                </div>
                <Button variant="outline" size="sm" type="button">
                  <Clock className="h-4 w-4 mr-2" />
                  View Trace
                </Button>
              </div>

              <div className="p-4 rounded-lg bg-slate-800/50 hover:bg-slate-700/50 transition-colors cursor-pointer">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <span className="px-2 py-1 rounded-full text-xs bg-yellow-600/20 text-yellow-400 flex items-center gap-1">
                      <Loader2 className="h-3 w-3 animate-spin" />
                      Running
                    </span>
                    <div>
                      <div className="text-sm font-medium text-slate-100">Optimization #8</div>
                      <div className="text-xs text-slate-500">BootstrapFewShot • 150/200 demos</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs text-slate-500">Started 5m ago</div>
                    <div className="text-xs text-slate-400">⏱ ~2m remaining</div>
                  </div>
                </div>
                <Button variant="outline" size="sm" type="button">
                  <Clock className="h-4 w-4 mr-2" />
                  View Progress
                </Button>
              </div>

              <div className="p-4 rounded-lg bg-slate-800/50 hover:bg-slate-700/50 transition-colors cursor-pointer">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <span className="px-2 py-1 rounded-full text-xs bg-green-600/20 text-green-400 flex items-center gap-1">
                      <CheckCircle className="h-3 w-3" />
                      Completed
                    </span>
                    <div>
                      <div className="text-sm font-medium text-slate-100">Evaluation #12</div>
                      <div className="text-xs text-slate-500">Dev Set • 500 examples</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs text-slate-500">1 day ago</div>
                    <div className="text-xs text-slate-400">⏱ 45s</div>
                  </div>
                </div>
                <Button variant="outline" size="sm" type="button">
                  <Clock className="h-4 w-4 mr-2" />
                  View Trace
                </Button>
              </div>

              <div className="p-4 rounded-lg bg-slate-800/50 hover:bg-slate-700/50 transition-colors cursor-pointer">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <span className="px-2 py-1 rounded-full text-xs bg-red-600/20 text-red-400 flex items-center gap-1">
                      <XCircle className="h-3 w-3" />
                      Failed
                    </span>
                    <div>
                      <div className="text-sm font-medium text-slate-100">Pipeline Run #41</div>
                      <div className="text-xs text-slate-500">RAG Pipeline • API Error</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs text-slate-500">2 days ago</div>
                    <div className="text-xs text-red-400">Error: Rate limit</div>
                  </div>
                </div>
                <Button variant="outline" size="sm" type="button">
                  <Clock className="h-4 w-4 mr-2" />
                  View Error
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  )
}
