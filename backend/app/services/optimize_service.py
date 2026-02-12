from typing import Dict, Any, List, Optional
from app.schemas.optimizer import OptimizerStartResponse, OptimizerStatusResponse


class OptimizeService:
    def __init__(self):
        self._tasks: Dict[str, Dict[str, Any]] = {}

    def start_optimization(self, config) -> Dict[str, str]:
        import uuid

        task_id = str(uuid.uuid4())

        self._tasks[task_id] = {
            "status": "running",
            "progress": 0.0,
            "logs": ["Starting optimization..."],
            "result": None,
        }

        return OptimizerStartResponse(
            task_id=task_id,
            status="running",
            message="Optimization started",
        ).dict()

    def get_status(self, task_id: str) -> Dict[str, Any]:
        task = self._tasks.get(task_id, {})
        return OptimizerStatusResponse(
            task_id=task_id,
            status=task.get("status", "unknown"),
            progress=task.get("progress", 0.0),
            current_score=task.get("current_score"),
            best_score=task.get("best_score"),
            logs=task.get("logs", []),
            result=task.get("result"),
        ).dict()

    async def stream_logs(self, task_id: str):
        task = self._tasks.get(task_id, {})
        for log in task.get("logs", []):
            yield log
