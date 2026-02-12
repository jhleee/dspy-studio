"use client"

import { AppLayout } from "@/components/app-layout"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Zap, Play } from "lucide-react"

export default function OptimizePage({ params }: { params: { projectId: string } }) {
  return (
    <AppLayout>
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-100">Optimizer</h1>
          <p className="text-slate-400 mt-2">Configure and run DSPy optimizers</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <Card className="border-slate-800 bg-slate-900/50">
              <CardHeader>
                <CardTitle className="text-slate-100">Optimizer Configuration</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <div className="text-sm font-medium text-slate-300 mb-3">Optimizer Type</div>
                  <select className="w-full rounded-md border border-slate-700 bg-slate-800 px-3 py-2 text-sm text-slate-100 focus:outline-none focus:ring-1 focus:ring-blue-500">
                    <option>BootstrapFewShot</option>
                    <option>BootstrapFewShotWithRandomSearch</option>
                    <option>MIPRO</option>
                    <option>MIPROv2</option>
                    <option>BootstrapFinetune</option>
                    <option>Copro</option>
                  </select>
                </div>

                <div className="border-t border-slate-800 pt-6">
                  <div className="text-sm font-medium text-slate-300 mb-4">Target Configuration</div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <div className="text-xs text-slate-400 mb-2">Pipeline</div>
                      <select className="w-full rounded-md border border-slate-700 bg-slate-800 px-3 py-2 text-sm text-slate-100 focus:outline-none focus:ring-1 focus:ring-blue-500">
                        <option>RAG Pipeline</option>
                        <option>QA Pipeline</option>
                        <option>Summarization</option>
                      </select>
                    </div>
                    <div>
                      <div className="text-xs text-slate-400 mb-2">Training Set</div>
                      <select className="w-full rounded-md border border-slate-700 bg-slate-800 px-3 py-2 text-sm text-slate-100 focus:outline-none focus:ring-1 focus:ring-blue-500">
                        <option>GSM8K Train (7,473)</option>
                        <option>HotpotQA Dev (7,405)</option>
                      </select>
                    </div>
                    <div>
                      <div className="text-xs text-slate-400 mb-2">Metric</div>
                      <select className="w-full rounded-md border border-slate-700 bg-slate-800 px-3 py-2 text-sm text-slate-100 focus:outline-none focus:ring-1 focus:ring-blue-500">
                        <option>Exact Match</option>
                        <option>F1 Score</option>
                        <option>Answer Quality</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div className="border-t border-slate-800 pt-6">
                  <div className="text-sm font-medium text-slate-300 mb-4">Parameters</div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <div className="text-xs text-slate-400 mb-2">max_bootstrapped_demos</div>
                      <input
                        type="number"
                        defaultValue={4}
                        className="w-full rounded-md border border-slate-700 bg-slate-800 px-3 py-2 text-sm text-slate-100 focus:outline-none focus:ring-1 focus:ring-blue-500"
                      />
                    </div>
                    <div>
                      <div className="text-xs text-slate-400 mb-2">max_labeled_demos</div>
                      <input
                        type="number"
                        defaultValue={16}
                        className="w-full rounded-md border border-slate-700 bg-slate-800 px-3 py-2 text-sm text-slate-100 focus:outline-none focus:ring-1 focus:ring-blue-500"
                      />
                    </div>
                    <div>
                      <div className="text-xs text-slate-400 mb-2">max_rounds</div>
                      <input
                        type="number"
                        defaultValue={1}
                        className="w-full rounded-md border border-slate-700 bg-slate-800 px-3 py-2 text-sm text-slate-100 focus:outline-none focus:ring-1 focus:ring-blue-500"
                      />
                    </div>
                    <div>
                      <div className="text-xs text-slate-400 mb-2">Teacher LM</div>
                      <select className="w-full rounded-md border border-slate-700 bg-slate-800 px-3 py-2 text-sm text-slate-100 focus:outline-none focus:ring-1 focus:ring-blue-500">
                        <option>GPT-4o (Recommended)</option>
                        <option>GPT-4o Mini</option>
                        <option>Claude 3 Sonnet</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div className="pt-4">
                  <Button size="lg" className="w-full">
                    <Zap className="h-5 w-5 mr-2" />
                    Run Optimization
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card className="border-slate-800 bg-slate-900/50">
              <CardHeader>
                <CardTitle className="text-slate-100">Optimization Progress</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                  <div className="h-full w-3/4 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full" />
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-400">75% (150/200 bootstrapping)</span>
                  <span className="text-slate-300">Score: 0.82 → 0.87</span>
                </div>
                <div className="text-xs text-slate-500">
                  Log: Bootstrapping demo 151/200...
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            <Card className="border-slate-800 bg-slate-900/50">
              <CardHeader>
                <CardTitle className="text-slate-100">Quick Runs</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="p-3 rounded-lg bg-slate-800/50 hover:bg-slate-700/50 transition-colors cursor-pointer">
                  <div className="text-sm font-medium text-slate-100 mb-1">Optimization #8</div>
                  <div className="text-xs text-slate-500">Completed 5h ago</div>
                  <div className="mt-2 text-xs">
                    <span className="text-green-400">Score: 0.87</span>
                  </div>
                </div>
                <div className="p-3 rounded-lg bg-slate-800/50 hover:bg-slate-700/50 transition-colors cursor-pointer">
                  <div className="text-sm font-medium text-slate-100 mb-1">Optimization #7</div>
                  <div className="text-xs text-slate-500">Completed 1d ago</div>
                  <div className="mt-2 text-xs">
                    <span className="text-yellow-400">Score: 0.82</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-slate-800 bg-slate-900/50">
              <CardHeader>
                <CardTitle className="text-slate-100">A/B Comparison</CardTitle>
              </CardHeader>
              <CardContent>
                <Button variant="outline" className="w-full">
                  <Play className="h-4 w-4 mr-2" />
                  Compare Results
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </AppLayout>
  )
}
