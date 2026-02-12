from typing import Optional
from pydantic import BaseModel, Field


class LMConfig(BaseModel):
    provider: str = Field(..., description="LM provider (openai, anthropic, local)")
    model: str = Field(..., description="Model identifier")
    api_key: str = Field(..., description="API key for the provider")
    params: dict = Field(default_factory=dict, description="Additional parameters")


class LMTestRequest(BaseModel):
    config: LMConfig


class LMTestResponse(BaseModel):
    success: bool
    message: str
    latency_ms: Optional[float] = None
