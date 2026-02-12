class StreamService:
    def __init__(self):
        self._logs: Dict[str, list] = {}

    async def stream_run_logs(self, run_id: str):
        logs = self._logs.get(run_id, [])
        for log in logs:
            yield log


stream_service = StreamService()
