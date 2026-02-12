from typing import List, Dict, Any, Optional
from pydantic import BaseModel, Field


class OptimizerConfig(BaseModel):
    optimizer_type: str = Field(
        ..., description="Type of optimizer: BootstrapFewShot, MIPRO, etc."
    )
    target_pipeline_id: str
    trainset_id: str
    metric_id: str
    teacher_lm: Optional[str] = None
    params: Dict[str, Any] = Field(default_factory=dict)


class OptimizerStartResponse(BaseModel):
    task_id: str
    status: str
    message: str


class OptimizerStatusResponse(BaseModel):
    task_id: str
    status: str
    progress: float
    current_score: Optional[float] = None
    best_score: Optional[float] = None
    logs: List[str]
    result: Optional[Dict[str, Any]] = None
