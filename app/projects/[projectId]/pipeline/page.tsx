"use client"

import { useCallback } from "react"
import ReactFlow, {
  Background,
  Controls,
  MiniMap,
  addEdge,
  Connection,
  useNodesState,
  useEdgesState,
  Node,
  Edge,
} from "reactflow"
import "reactflow/dist/style.css"

import { AppLayout } from "@/components/app-layout"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Play, Save, Download, Plus } from "lucide-react"
import { usePipelineEditorStore } from "@/store/pipeline-editor-store"

const initialNodes: Node[] = [
  {
    id: "1",
    type: "default",
    position: { x: 250, y: 50 },
    data: { label: "Question Input" },
  },
  {
    id: "2",
    type: "default",
    position: { x: 250, y: 200 },
    data: { label: "Retrieve (k=3)" },
  },
  {
    id: "3",
    type: "default",
    position: { x: 250, y: 350 },
    data: { label: "ChainOfThought" },
  },
  {
    id: "4",
    type: "default",
    position: { x: 250, y: 500 },
    data: { label: "Answer Output" },
  },
]

const initialEdges: Edge[] = [
  { id: "e1-2", source: "1", target: "2" },
  { id: "e2-3", source: "2", target: "3" },
  { id: "e3-4", source: "3", target: "4" },
]

export default function PipelinePage({ params }: { params: { projectId: string } }) {
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes)
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges)
  const { selectNode, selectedNode } = usePipelineEditorStore()

  const onConnect = useCallback(
    (connection: Connection) => {
      setEdges((eds) => addEdge(connection, eds))
    },
    [setEdges]
  )

  const onNodeClick = useCallback(
    (event: React.MouseEvent, node: Node) => {
      selectNode(node)
    },
    [selectNode]
  )

  return (
    <AppLayout>
      <div className="flex h-[calc(100vh-3.5rem)]">
        <div className="flex-1 flex flex-col">
          <div className="h-14 border-b border-slate-800 flex items-center justify-between px-4 bg-slate-950">
            <div className="flex items-center gap-4">
              <h1 className="text-lg font-semibold text-slate-100">RAG Pipeline</h1>
              <span className="text-xs text-slate-500">v1.0</span>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm">
                <Download className="h-4 w-4 mr-2" />
                Export Code
              </Button>
              <Button variant="outline" size="sm">
                <Save className="h-4 w-4 mr-2" />
                Save
              </Button>
              <Button size="sm">
                <Play className="h-4 w-4 mr-2" />
                Run Pipeline
              </Button>
            </div>
          </div>

          <div className="flex-1 relative">
            <ReactFlow
              nodes={nodes}
              edges={edges}
              onNodesChange={onNodesChange}
              onEdgesChange={onEdgesChange}
              onConnect={onConnect}
              onNodeClick={onNodeClick}
              fitView
              className="bg-slate-900"
            >
              <Background color="#334155" gap={16} />
              <Controls />
              <MiniMap nodeColor="#3b82f6" maskColor="rgba(0, 0, 0, 0.5)" />
            </ReactFlow>
          </div>
        </div>

        <div className="w-80 border-l border-slate-800 bg-slate-950 flex flex-col">
          <div className="h-14 border-b border-slate-800 flex items-center justify-between px-4">
            <h2 className="text-sm font-semibold text-slate-100">Node Palette</h2>
          </div>

          <div className="flex-1 overflow-auto p-4 space-y-3">
            <Card className="border-slate-800 bg-slate-900/50 cursor-grab active:cursor-grabbing hover:border-slate-700 transition-colors">
              <CardHeader className="p-3">
                <CardTitle className="text-sm text-slate-100">Predict</CardTitle>
              </CardHeader>
              <CardContent className="p-3 pt-0">
                <div className="text-xs text-slate-400">Basic prediction module</div>
              </CardContent>
            </Card>

            <Card className="border-slate-800 bg-slate-900/50 cursor-grab active:cursor-grabbing hover:border-slate-700 transition-colors">
              <CardHeader className="p-3">
                <CardTitle className="text-sm text-slate-100">ChainOfThought</CardTitle>
              </CardHeader>
              <CardContent className="p-3 pt-0">
                <div className="text-xs text-slate-400">Step-by-step reasoning</div>
              </CardContent>
            </Card>

            <Card className="border-slate-800 bg-slate-900/50 cursor-grab active:cursor-grabbing hover:border-slate-700 transition-colors">
              <CardHeader className="p-3">
                <CardTitle className="text-sm text-slate-100">ReAct</CardTitle>
              </CardHeader>
              <CardContent className="p-3 pt-0">
                <div className="text-xs text-slate-400">Tool-use agent</div>
              </CardContent>
            </Card>

            <Card className="border-slate-800 bg-slate-900/50 cursor-grab active:cursor-grabbing hover:border-slate-700 transition-colors">
              <CardHeader className="p-3">
                <CardTitle className="text-sm text-slate-100">Retrieve</CardTitle>
              </CardHeader>
              <CardContent className="p-3 pt-0">
                <div className="text-xs text-slate-400">RAG retrieval module</div>
              </CardContent>
            </Card>

            <Button variant="outline" className="w-full justify-start">
              <Plus className="h-4 w-4 mr-2" />
              More Node Types
            </Button>
          </div>

          {selectedNode && (
            <div className="border-t border-slate-800 p-4">
              <div className="text-sm font-semibold text-slate-100 mb-3">
                {selectedNode.data.label}
              </div>
              <div className="space-y-2">
                <div>
                  <div className="text-xs text-slate-400 mb-1">Signature</div>
                  <select className="w-full rounded-md border border-slate-700 bg-slate-800 px-3 py-2 text-sm text-slate-100 focus:outline-none focus:ring-1 focus:ring-blue-500">
                    <option>Select signature...</option>
                    <option>BasicQA</option>
                    <option>ChainOfThoughtQA</option>
                  </select>
                </div>
                <div>
                  <div className="text-xs text-slate-400 mb-1">LM Override</div>
                  <select className="w-full rounded-md border border-slate-700 bg-slate-800 px-3 py-2 text-sm text-slate-100 focus:outline-none focus:ring-1 focus:ring-blue-500">
                    <option>Use default</option>
                    <option>GPT-4o Mini</option>
                    <option>Claude 3 Sonnet</option>
                  </select>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </AppLayout>
  )
}
