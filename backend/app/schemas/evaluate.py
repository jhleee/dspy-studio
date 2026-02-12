from typing import Optional, List
from pydantic import BaseModel, Field


class MetricConfig(BaseModel):
    metric_type: str = Field(..., description="Type: builtin, code, llm_judge")
    builtin_type: Optional[str] = None
    judge_prompt: Optional[str] = None
    output_field: Optional[str] = None
    parse_as: Optional[str] = None
    threshold: Optional[float] = None
    code: Optional[str] = None


class EvaluationStartRequest(BaseModel):
    pipeline_id: str
    devset_id: str
    metric_id: str
    config: dict = Field(default_factory=dict)


class EvaluationResult(BaseModel):
    task_id: str
    status: str
    score: Optional[float] = None
    results: List[dict]
    total_examples: int
    passed: int
    failed: int
