from fastapi import APIRouter
from typing import Dict, Any
import httpx
import time

from app.schemas.lm import LMTestRequest, LMTestResponse
from app.services.lm_service import LMService


router = APIRouter()
lm_service = LMService()


@router.post("/test", response_model=LMTestResponse)
async def test_lm(request: LMTestRequest):
    start_time = time.time()

    try:
        result = await lm_service.test_connection(
            provider=request.config.provider,
            model=request.config.model,
            api_key=request.config.api_key,
            params=request.config.params,
        )

        latency_ms = (time.time() - start_time) * 1000

        return LMTestResponse(
            success=result["success"],
            message=result["message"],
            latency_ms=latency_ms,
        )
    except Exception as e:
        latency_ms = (time.time() - start_time) * 1000
        return LMTestResponse(
            success=False,
            message=str(e),
            latency_ms=latency_ms,
        )
