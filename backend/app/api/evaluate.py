from fastapi import APIRouter
from typing import Dict, Any

from app.schemas.evaluate import EvaluationStartRequest, EvaluationResult
from app.services.evaluate_service import EvaluateService


router = APIRouter()
evaluate_service = EvaluateService()


@router.post("/start", response_model=EvaluationResult)
async def start_evaluation(request: EvaluationStartRequest) -> EvaluationResult:
    result = evaluate_service.start_evaluation(request)
    return EvaluationResult(**result)


@router.get("/{task_id}")
async def get_evaluation_result(task_id: str) -> Dict[str, Any]:
    result = evaluate_service.get_result(task_id)
    return result
