from typing import Optional, List, Dict, Any
from pydantic import BaseModel, Field


class SignatureField(BaseModel):
    name: str
    type: str
    desc: Optional[str] = None


class Signature(BaseModel):
    name: str
    description: Optional[str] = None
    inputs: List[SignatureField]
    outputs: List[SignatureField]
    raw_code: Optional[str] = None


class NodeData(BaseModel):
    id: str
    type: str = Field(
        ..., description="Node type: predict, chainOfThought, react, etc."
    )
    label: str
    signature_id: Optional[str] = None
    lm_config_id: Optional[str] = None
    params: Dict[str, Any] = Field(default_factory=dict)
    position: Dict[str, float]


class EdgeData(BaseModel):
    id: str
    source: str
    target: str
    source_handle: Optional[str] = None
    target_handle: Optional[str] = None


class PipelineGraph(BaseModel):
    nodes: List[NodeData]
    edges: List[EdgeData]


class PipelineRunRequest(BaseModel):
    pipeline_id: str
    graph: PipelineGraph
    config: Dict[str, Any] = Field(default_factory=dict)
    inputs: Optional[Dict[str, Any]] = None


class PipelineBatchRunRequest(BaseModel):
    pipeline_id: str
    graph: PipelineGraph
    config: Dict[str, Any] = Field(default_factory=dict)
    dataset_id: Optional[str] = None


class PipelineExportRequest(BaseModel):
    graph: PipelineGraph


class PipelineImportRequest(BaseModel):
    code: str
