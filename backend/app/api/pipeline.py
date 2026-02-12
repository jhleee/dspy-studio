from fastapi import APIRouter
from typing import Dict, Any

from app.schemas.pipeline import (
    PipelineRunRequest,
    PipelineBatchRunRequest,
    PipelineExportRequest,
    PipelineImportRequest,
)
from app.services.pipeline_service import PipelineService


router = APIRouter()
pipeline_service = PipelineService()


@router.post("/run")
async def run_pipeline(request: PipelineRunRequest) -> Dict[str, Any]:
    result = await pipeline_service.run_single(request)
    return result


@router.post("/batch")
async def run_batch_pipeline(request: PipelineBatchRunRequest) -> Dict[str, Any]:
    result = await pipeline_service.run_batch(request)
    return result


@router.post("/export")
async def export_pipeline(request: PipelineExportRequest) -> Dict[str, str]:
    code = pipeline_service.export_to_python(request.graph)
    return {"code": code}


@router.post("/import")
async def import_pipeline(request: PipelineImportRequest) -> Dict[str, Any]:
    graph = pipeline_service.import_from_python(request.code)
    return {"graph": graph}
