// LM Config
export interface LMConfig {
  id: string
  projectId: string
  name: string
  provider: "openai" | "anthropic" | "local" | "custom"
  model: string
  apiKey: string
  params: {
    temperature?: number
    maxTokens?: number
    topP?: number
    [key: string]: any
  }
}

// Signature
export interface SignatureField {
  name: string
  type: "str" | "int" | "float" | "bool" | "list" | "dict" | "any"
  desc?: string
}

export interface Signature {
  id: string
  projectId: string
  name: string
  description?: string
  inputs: SignatureField[]
  outputs: SignatureField[]
  rawCode?: string
}

// Dataset
export interface Example {
  [key: string]: any
}

export interface Dataset {
  id: string
  projectId: string
  name: string
  inputFields: string[]
  examples: Example[]
  splits: {
    train: number[]
    dev: number[]
    test: number[]
  }
}

// Pipeline
export interface NodeData {
  id: string
  type: "predict" | "chainOfThought" | "react" | "programOfThought" | "retrieve" | "custom" | "tool"
  label: string
  signatureId?: string
  lmConfigId?: string
  params: Record<string, any>
  position: { x: number; y: number }
}

export interface EdgeData {
  id: string
  source: string
  target: string
  sourceHandle?: string
  targetHandle?: string
}

export interface Pipeline {
  id: string
  projectId: string
  name: string
  graph: {
    nodes: NodeData[]
    edges: EdgeData[]
  }
  config: Record<string, any>
  version: number
}

// Metric
export type MetricType = "builtin" | "code" | "llm_judge"

export interface Metric {
  id: string
  projectId: string
  name: string
  type: MetricType
  config: {
    builtinType?: "exact_match" | "f1" | "contains" | "semantic_similarity"
    judgePrompt?: string
    outputField?: string
    parseAs?: "float" | "int" | "bool" | "string"
    threshold?: number
  }
  code?: string
}

// Run
export type RunType = "single" | "batch" | "optimize" | "evaluate"
export type RunStatus = "pending" | "running" | "completed" | "failed"

export interface TraceEntry {
  moduleId: string
  moduleName: string
  prompt: string
  response: string
  parsedOutput?: any
  tokens: {
    input: number
    output: number
  }
  latency: number
  timestamp: string
}

export interface Run {
  id: string
  projectId: string
  type: RunType
  status: RunStatus
  pipelineId?: string
  datasetId?: string
  metricId?: string
  config: Record<string, any>
  result?: any
  traces?: TraceEntry[]
  score?: number
  celeryTaskId?: string
  startedAt?: string
  completedAt?: string
  createdAt: string
}

// Project
export interface Project {
  id: string
  name: string
  description?: string
  createdAt: string
  updatedAt: string
  lmConfigs: LMConfig[]
  signatures: Signature[]
  datasets: Dataset[]
  metrics: Metric[]
  pipelines: Pipeline[]
  runs: Run[]
}
