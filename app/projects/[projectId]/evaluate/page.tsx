"use client"

import { AppLayout } from "@/components/app-layout"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { BarChart3, Play, TrendingUp } from "lucide-react"

export default function EvaluatePage({ params }: { params: { projectId: string } }) {
  return (
    <AppLayout>
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-100">Evaluation Dashboard</h1>
            <p className="text-slate-400 mt-2">Analyze pipeline performance</p>
          </div>
          <Button>
            <Play className="h-4 w-4 mr-2" />
            Run Evaluation
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="border-slate-800 bg-slate-900/50">
            <CardContent className="pt-6">
              <div className="text-sm text-slate-400 mb-2">Overall Score</div>
              <div className="text-3xl font-bold text-blue-400">87.3%</div>
              <div className="text-xs text-green-400 mt-2 flex items-center">
                <TrendingUp className="h-3 w-3 mr-1" />
                +5.2% from last run
              </div>
            </CardContent>
          </Card>

          <Card className="border-slate-800 bg-slate-900/50">
            <CardContent className="pt-6">
              <div className="text-sm text-slate-400 mb-2">Total Examples</div>
              <div className="text-3xl font-bold text-purple-400">500</div>
              <div className="text-xs text-slate-500 mt-2">Dev set</div>
            </CardContent>
          </Card>

          <Card className="border-slate-800 bg-slate-900/50">
            <CardContent className="pt-6">
              <div className="text-sm text-slate-400 mb-2">Passed</div>
              <div className="text-3xl font-bold text-green-400">436</div>
              <div className="text-xs text-green-400 mt-2">87.2%</div>
            </CardContent>
          </Card>

          <Card className="border-slate-800 bg-slate-900/50">
            <CardContent className="pt-6">
              <div className="text-sm text-slate-400 mb-2">Failed</div>
              <div className="text-3xl font-bold text-red-400">64</div>
              <div className="text-xs text-red-400 mt-2">12.8%</div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <Card className="border-slate-800 bg-slate-900/50">
              <CardHeader>
                <CardTitle className="text-slate-100">Evaluation Results</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex items-center justify-between p-3 rounded-lg bg-slate-800/50 hover:bg-slate-700/50 transition-colors cursor-pointer">
                    <div className="flex items-center gap-4">
                      <span className="text-sm text-slate-400">#1</span>
                      <div>
                        <div className="text-sm font-medium text-slate-100">What is 2+2?</div>
                        <div className="text-xs text-slate-500">Predicted: 4</div>
                      </div>
                    </div>
                    <span className="px-2 py-1 rounded-full text-xs bg-green-600/20 text-green-400">✓ Pass</span>
                  </div>

                  <div className="flex items-center justify-between p-3 rounded-lg bg-slate-800/50 hover:bg-slate-700/50 transition-colors cursor-pointer">
                    <div className="flex items-center gap-4">
                      <span className="text-sm text-slate-400">#2</span>
                      <div>
                        <div className="text-sm font-medium text-slate-100">Solve 3x = 9</div>
                        <div className="text-xs text-slate-500">Predicted: x = 3</div>
                      </div>
                    </div>
                    <span className="px-2 py-1 rounded-full text-xs bg-green-600/20 text-green-400">✓ Pass</span>
                  </div>

                  <div className="flex items-center justify-between p-3 rounded-lg bg-slate-800/50 hover:bg-slate-700/50 transition-colors cursor-pointer">
                    <div className="flex items-center gap-4">
                      <span className="text-sm text-slate-400">#3</span>
                      <div>
                        <div className="text-sm font-medium text-slate-100">What is the capital of France?</div>
                        <div className="text-xs text-slate-500">Predicted: London</div>
                      </div>
                    </div>
                    <span className="px-2 py-1 rounded-full text-xs bg-red-600/20 text-red-400">✗ Fail</span>
                  </div>

                  <div className="flex items-center justify-between p-3 rounded-lg bg-slate-800/50 hover:bg-slate-700/50 transition-colors cursor-pointer">
                    <div className="flex items-center gap-4">
                      <span className="text-sm text-slate-400">#4</span>
                      <div>
                        <div className="text-sm font-medium text-slate-100">Calculate 15 * 7</div>
                        <div className="text-xs text-slate-500">Predicted: 105</div>
                      </div>
                    </div>
                    <span className="px-2 py-1 rounded-full text-xs bg-green-600/20 text-green-400">✓ Pass</span>
                  </div>

                  <div className="flex items-center justify-between p-3 rounded-lg bg-slate-800/50 hover:bg-slate-700/50 transition-colors cursor-pointer">
                    <div className="flex items-center gap-4">
                      <span className="text-sm text-slate-400">#5</span>
                      <div>
                        <div className="text-sm font-medium text-slate-100">Explain photosynthesis</div>
                        <div className="text-xs text-slate-500">Predicted: [truncated]</div>
                      </div>
                    </div>
                    <span className="px-2 py-1 rounded-full text-xs bg-yellow-600/20 text-yellow-400">~ Partial</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            <Card className="border-slate-800 bg-slate-900/50">
              <CardHeader>
                <CardTitle className="text-slate-100">Metric Breakdown</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="flex items-center justify-between text-sm mb-2">
                    <span className="text-slate-400">Exact Match</span>
                    <span className="text-slate-300">85.2%</span>
                  </div>
                  <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                    <div className="h-full w-[85.2%] bg-blue-600 rounded-full" />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between text-sm mb-2">
                    <span className="text-slate-400">F1 Score</span>
                    <span className="text-slate-300">0.89</span>
                  </div>
                  <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                    <div className="h-full w-[89%] bg-purple-600 rounded-full" />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between text-sm mb-2">
                    <span className="text-slate-400">Answer Quality</span>
                    <span className="text-slate-300">4.2/5.0</span>
                  </div>
                  <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                    <div className="h-full w-[84%] bg-green-600 rounded-full" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-slate-800 bg-slate-900/50">
              <CardHeader>
                <CardTitle className="text-slate-100">Recent Evaluations</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="p-3 rounded-lg bg-slate-800/50 hover:bg-slate-700/50 transition-colors cursor-pointer">
                  <div className="text-sm font-medium text-slate-100 mb-1">Eval #12</div>
                  <div className="text-xs text-slate-500">2h ago • Score: 87.3%</div>
                </div>
                <div className="p-3 rounded-lg bg-slate-800/50 hover:bg-slate-700/50 transition-colors cursor-pointer">
                  <div className="text-sm font-medium text-slate-100 mb-1">Eval #11</div>
                  <div className="text-xs text-slate-500">1d ago • Score: 82.1%</div>
                </div>
                <Button variant="outline" className="w-full">
                  <BarChart3 className="h-4 w-4 mr-2" />
                  View All History
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </AppLayout>
  )
}
