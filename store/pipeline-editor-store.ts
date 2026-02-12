import { create } from "zustand"
import { Node, Edge, addEdge, Connection, OnNodesChange, OnEdgesChange, applyNodeChanges, applyEdgeChanges } from "reactflow"

interface PipelineEditorState {
  nodes: Node[]
  edges: Edge[]
  selectedNode: Node | null

  setNodes: (nodes: Node[]) => void
  setEdges: (edges: Edge[]) => void
  onNodesChange: OnNodesChange
  onEdgesChange: OnEdgesChange
  onConnect: (connection: Connection) => void
  selectNode: (node: Node | null) => void
  clearEditor: () => void
}

export const usePipelineEditorStore = create<PipelineEditorState>((set) => ({
  nodes: [],
  edges: [],
  selectedNode: null,

  setNodes: (nodes) => set({ nodes }),
  setEdges: (edges) => set({ edges }),

  onNodesChange: (changes) =>
    set((state) => ({
      nodes: applyNodeChanges(changes, state.nodes),
    })),

  onEdgesChange: (changes) =>
    set((state) => ({
      edges: applyEdgeChanges(changes, state.edges),
    })),

  onConnect: (connection) =>
    set((state) => ({
      edges: addEdge(connection, state.edges),
    })),

  selectNode: (node) => set({ selectedNode: node }),

  clearEditor: () => set({ nodes: [], edges: [], selectedNode: null }),
}))
