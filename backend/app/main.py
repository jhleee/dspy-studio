from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from contextlib import asynccontextmanager

from app.api import lm as lm_router
from app.api import pipeline as pipeline_router
from app.api import optimize as optimize_router
from app.api import evaluate as evaluate_router
from app.api import stream as stream_router


@asynccontextmanager
async def lifespan(app: FastAPI):
    yield


app = FastAPI(
    title="DSPy Studio API",
    description="Python backend for DSPy Studio",
    version="1.0.0",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(lm_router.router, prefix="/api/v1/lm", tags=["Language Models"])
app.include_router(
    pipeline_router.router, prefix="/api/v1/pipeline", tags=["Pipelines"]
)
app.include_router(
    optimize_router.router, prefix="/api/v1/optimize", tags=["Optimization"]
)
app.include_router(
    evaluate_router.router, prefix="/api/v1/evaluate", tags=["Evaluation"]
)
app.include_router(stream_router.router, prefix="/api/v1/stream", tags=["Streaming"])


@app.get("/health")
async def health_check():
    return {"status": "healthy"}
