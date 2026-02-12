"use client"

import { AppLayout } from "@/components/app-layout"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Plus } from "lucide-react"

export default function SignaturesPage({ params }: { params: { projectId: string } }) {
  return (
    <AppLayout>
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-100">Signatures</h1>
            <p className="text-slate-400 mt-2">Define input/output schemas for DSPy modules</p>
          </div>
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            New Signature
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          <Card className="border-slate-800 bg-slate-900/50 hover:border-slate-700 transition-colors cursor-pointer">
            <CardHeader>
              <CardTitle className="text-slate-100">BasicQA</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div>
                  <div className="text-xs text-blue-400 font-medium mb-1">Inputs</div>
                  <div className="text-sm text-slate-400">question, context</div>
                </div>
                <div>
                  <div className="text-xs text-purple-400 font-medium mb-1">Outputs</div>
                  <div className="text-sm text-slate-400">answer</div>
                </div>
                <div className="pt-2 border-t border-slate-800 mt-2">
                  <code className="text-xs bg-slate-800 px-2 py-1 rounded text-slate-300">
                    question, context -&gt; answer
                  </code>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-slate-800 bg-slate-900/50 hover:border-slate-700 transition-colors cursor-pointer">
            <CardHeader>
              <CardTitle className="text-slate-100">ChainOfThoughtQA</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div>
                  <div className="text-xs text-blue-400 font-medium mb-1">Inputs</div>
                  <div className="text-sm text-slate-400">question, context</div>
                </div>
                <div>
                  <div className="text-xs text-purple-400 font-medium mb-1">Outputs</div>
                  <div className="text-sm text-slate-400">reasoning, answer</div>
                </div>
                <div className="pt-2 border-t border-slate-800 mt-2">
                  <code className="text-xs bg-slate-800 px-2 py-1 rounded text-slate-300">
                    question, context -&gt; reasoning, answer
                  </code>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-slate-800 bg-slate-900/50 hover:border-slate-700 transition-colors cursor-pointer">
            <CardHeader>
              <CardTitle className="text-slate-100">Summarization</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div>
                  <div className="text-xs text-blue-400 font-medium mb-1">Inputs</div>
                  <div className="text-sm text-slate-400">document</div>
                </div>
                <div>
                  <div className="text-xs text-purple-400 font-medium mb-1">Outputs</div>
                  <div className="text-sm text-slate-400">summary</div>
                </div>
                <div className="pt-2 border-t border-slate-800 mt-2">
                  <code className="text-xs bg-slate-800 px-2 py-1 rounded text-slate-300">
                    document -&gt; summary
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
