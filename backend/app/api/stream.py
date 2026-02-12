from fastapi import APIRouter
from fastapi.responses import StreamingResponse


router = APIRouter()


@router.get("/logs/{run_id}")
async def stream_logs(run_id: str):
    async def generate():
        async for log in _get_logs(run_id):
            yield f"data: {log}\n\n"

    return StreamingResponse(generate(), media_type="text/event-stream")


async def _get_logs(run_id: str):
    from app.services.stream_service import stream_service

    async for log in stream_service.stream_run_logs(run_id):
        yield log
