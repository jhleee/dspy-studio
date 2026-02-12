"use client"

import { AppLayout } from "@/components/app-layout"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Plus, TestTube } from "lucide-react"

export default function SettingsPage({ params }: { params: { projectId: string } }) {
  return (
    <AppLayout>
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-100">Language Model Settings</h1>
            <p className="text-slate-400 mt-2">Configure your language models and API keys</p>
          </div>
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            Add LM Config
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="border-slate-800 bg-slate-900/50">
            <CardHeader>
              <CardTitle className="text-slate-100">GPT-4o Mini</CardTitle>
              <CardDescription className="text-slate-400">OpenAI GPT-4o Mini</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <div className="text-sm font-medium text-slate-300 mb-2">Model</div>
                <div className="text-sm text-slate-400">openai/gpt-4o-mini</div>
              </div>
              <div>
                <div className="text-sm font-medium text-slate-300 mb-2">Temperature</div>
                <div className="text-sm text-slate-400">0.7</div>
              </div>
              <div>
                <div className="text-sm font-medium text-slate-300 mb-2">Max Tokens</div>
                <div className="text-sm text-slate-400">4096</div>
              </div>
              <div className="pt-2">
                <Button variant="outline" type="button" className="w-full">
                  <TestTube className="h-4 w-4 mr-2" />
                  Test Connection
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card className="border-slate-800 bg-slate-900/50">
            <CardHeader>
              <CardTitle className="text-slate-100">Claude 3 Sonnet</CardTitle>
              <CardDescription className="text-slate-400">Anthropic Claude 3 Sonnet</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <div className="text-sm font-medium text-slate-300 mb-2">Model</div>
                <div className="text-sm text-slate-400">anthropic/claude-3-sonnet-20240229</div>
              </div>
              <div>
                <div className="text-sm font-medium text-slate-300 mb-2">Temperature</div>
                <div className="text-sm text-slate-400">0.5</div>
              </div>
              <div>
                <div className="text-sm font-medium text-slate-300 mb-2">Max Tokens</div>
                <div className="text-sm text-slate-400">4096</div>
              </div>
              <div className="pt-2">
                <Button variant="outline" type="button" className="w-full">
                  <TestTube className="h-4 w-4 mr-2" />
                  Test Connection
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AppLayout>
  )
}
