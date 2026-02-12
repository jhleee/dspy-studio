from typing import Dict, Any, List


class EvaluateService:
    def __init__(self):
        self._evaluations: Dict[str, Dict[str, Any]] = {}

    def start_evaluation(self, request) -> Dict[str, Any]:
        import uuid

        task_id = str(uuid.uuid4())

        self._evaluations[task_id] = {
            "task_id": task_id,
            "status": "completed",
            "score": 0.873,
            "results": [],
            "total_examples": 500,
            "passed": 436,
            "failed": 64,
        }

        return self._evaluations[task_id]

    def get_result(self, task_id: str) -> Dict[str, Any]:
        return self._evaluations.get(task_id, {})
