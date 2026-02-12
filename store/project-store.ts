import { create } from "zustand"
import { Project, LMConfig, Signature, Dataset, Metric, Pipeline, Run } from "@/types"

interface ProjectState {
  currentProject: Project | null
  setCurrentProject: (project: Project | null) => void

  // LM Configs
  lmConfigs: LMConfig[]
  setLMConfigs: (configs: LMConfig[]) => void
  addLMConfig: (config: LMConfig) => void
  updateLMConfig: (id: string, config: Partial<LMConfig>) => void
  deleteLMConfig: (id: string) => void

  // Signatures
  signatures: Signature[]
  setSignatures: (signatures: Signature[]) => void
  addSignature: (signature: Signature) => void
  updateSignature: (id: string, signature: Partial<Signature>) => void
  deleteSignature: (id: string) => void

  // Datasets
  datasets: Dataset[]
  setDatasets: (datasets: Dataset[]) => void
  addDataset: (dataset: Dataset) => void
  updateDataset: (id: string, dataset: Partial<Dataset>) => void
  deleteDataset: (id: string) => void

  // Metrics
  metrics: Metric[]
  setMetrics: (metrics: Metric[]) => void
  addMetric: (metric: Metric) => void
  updateMetric: (id: string, metric: Partial<Metric>) => void
  deleteMetric: (id: string) => void

  // Pipelines
  pipelines: Pipeline[]
  setPipelines: (pipelines: Pipeline[]) => void
  addPipeline: (pipeline: Pipeline) => void
  updatePipeline: (id: string, pipeline: Partial<Pipeline>) => void
  deletePipeline: (id: string) => void

  // Runs
  runs: Run[]
  setRuns: (runs: Run[]) => void
  addRun: (run: Run) => void
  updateRun: (id: string, run: Partial<Run>) => void
}

export const useProjectStore = create<ProjectState>((set) => ({
  currentProject: null,
  setCurrentProject: (project) => set({ currentProject: project }),

  lmConfigs: [],
  setLMConfigs: (lmConfigs) => set({ lmConfigs }),
  addLMConfig: (config) => set((state) => ({ lmConfigs: [...state.lmConfigs, config] })),
  updateLMConfig: (id, config) =>
    set((state) => ({
      lmConfigs: state.lmConfigs.map((c) => (c.id === id ? { ...c, ...config } : c)),
    })),
  deleteLMConfig: (id) =>
    set((state) => ({
      lmConfigs: state.lmConfigs.filter((c) => c.id !== id),
    })),

  signatures: [],
  setSignatures: (signatures) => set({ signatures }),
  addSignature: (signature) => set((state) => ({ signatures: [...state.signatures, signature] })),
  updateSignature: (id, signature) =>
    set((state) => ({
      signatures: state.signatures.map((s) => (s.id === id ? { ...s, ...signature } : s)),
    })),
  deleteSignature: (id) =>
    set((state) => ({
      signatures: state.signatures.filter((s) => s.id !== id),
    })),

  datasets: [],
  setDatasets: (datasets) => set({ datasets }),
  addDataset: (dataset) => set((state) => ({ datasets: [...state.datasets, dataset] })),
  updateDataset: (id, dataset) =>
    set((state) => ({
      datasets: state.datasets.map((d) => (d.id === id ? { ...d, ...dataset } : d)),
    })),
  deleteDataset: (id) =>
    set((state) => ({
      datasets: state.datasets.filter((d) => d.id !== id),
    })),

  metrics: [],
  setMetrics: (metrics) => set({ metrics }),
  addMetric: (metric) => set((state) => ({ metrics: [...state.metrics, metric] })),
  updateMetric: (id, metric) =>
    set((state) => ({
      metrics: state.metrics.map((m) => (m.id === id ? { ...m, ...metric } : m)),
    })),
  deleteMetric: (id) =>
    set((state) => ({
      metrics: state.metrics.filter((m) => m.id !== id),
    })),

  pipelines: [],
  setPipelines: (pipelines) => set({ pipelines }),
  addPipeline: (pipeline) => set((state) => ({ pipelines: [...state.pipelines, pipeline] })),
  updatePipeline: (id, pipeline) =>
    set((state) => ({
      pipelines: state.pipelines.map((p) => (p.id === id ? { ...p, ...pipeline } : p)),
    })),
  deletePipeline: (id) =>
    set((state) => ({
      pipelines: state.pipelines.filter((p) => p.id !== id),
    })),

  runs: [],
  setRuns: (runs) => set({ runs }),
  addRun: (run) => set((state) => ({ runs: [...state.runs, run] })),
  updateRun: (id, run) =>
    set((state) => ({
      runs: state.runs.map((r) => (r.id === id ? { ...r, ...run } : r)),
    })),
}))
