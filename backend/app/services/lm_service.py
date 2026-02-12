from typing import Dict, Any
import dspy


class LMService:
    def __init__(self):
        self._lm_configs: Dict[str, dspy.LM] = {}

    async def test_connection(
        self, provider: str, model: str, api_key: str, params: Dict[str, Any]
    ) -> Dict[str, Any]:
        try:
            lm = dspy.LM(model, api_key=api_key, **params)
            result = lm("test", n=1)

            return {
                "success": True,
                "message": "Connection successful",
                "response": str(result),
            }
        except Exception as e:
            return {
                "success": False,
                "message": f"Connection failed: {str(e)}",
            }
