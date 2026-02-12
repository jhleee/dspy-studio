from fastapi import APIRouter
from typing import Dict, Any

from app.schemas.optimizer import (
    OptimizerConfig,
    OptimizerStartResponse,
    OptimizerStatusResponse,
)
from app.services.optimize_service import OptimizeService


router = APIRouter()
optimize_service = OptimizeService()


@router.post("/start", response_model=OptimizerStartResponse)
async def start_optimization(request: OptimizerConfig) -> OptimizerStartResponse:
    result = optimize_service.start_optimization(request)
    return OptimizerStartResponse(**result)


@router.get("/{task_id}", response_model=OptimizerStatusResponse)
async def get_optimization_status(task_id: str) -> OptimizerStatusResponse:
    result = optimize_service.get_status(task_id)
    return OptimizerStatusResponse(**result)


@router.get("/{task_id}/stream")
async def stream_optimization(task_id: str):
    from fastapi.responses import StreamingResponse

    async def generate():
        async for line in optimize_service.stream_logs(task_id):
            yield f"data: {line}\n\n"

    return StreamingResponse(generate(), media_type="text/event-stream")
