from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.exceptions import RequestValidationError
from fastapi.middleware.cors import CORSMiddleware
from fastapi import HTTPException
from sqlalchemy import text

from app.api.analytics_routes import router as analytics_router
from app.api.history_routes import router as history_router
from app.api.scan_routes import router as scan_router
from app.auth.router import router as auth_router
from app.core.config import settings
from app.core.exception_handlers import (
    generic_exception_handler,
    http_exception_handler,
    validation_exception_handler,
)
from app.database.database import Base, engine
from app.ml.model_loader import ModelLoader
from app.middleware.request_logger import RequestLoggingMiddleware
from app.models.scan import Scan
from app.models.user import User


def upgrade_scan_table():
    """Bring databases created by earlier project versions up to date."""
    if engine.dialect.name != "postgresql":
        return
    statements = (
        "ALTER TABLE scans ADD COLUMN IF NOT EXISTS risk_score INTEGER NOT NULL DEFAULT 0",
        "ALTER TABLE scans ADD COLUMN IF NOT EXISTS risk_level VARCHAR(20) NOT NULL DEFAULT 'Low'",
        "ALTER TABLE scans ADD COLUMN IF NOT EXISTS created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP",
    )
    with engine.begin() as connection:
        for statement in statements:
            connection.execute(text(statement))


@asynccontextmanager
async def lifespan(_: FastAPI):
    ModelLoader.load()
    Base.metadata.create_all(bind=engine)
    upgrade_scan_table()
    yield


app = FastAPI(
    title=settings.PROJECT_NAME,
    description=settings.PROJECT_DESCRIPTION,
    version=settings.VERSION,
    docs_url="/docs",
    redoc_url="/redoc",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
app.add_middleware(RequestLoggingMiddleware)
app.add_exception_handler(HTTPException, http_exception_handler)
app.add_exception_handler(RequestValidationError, validation_exception_handler)
app.add_exception_handler(Exception, generic_exception_handler)

app.include_router(auth_router, prefix=settings.API_PREFIX)
app.include_router(scan_router, prefix=settings.API_PREFIX)
app.include_router(history_router, prefix=settings.API_PREFIX)
app.include_router(analytics_router, prefix=settings.API_PREFIX)


@app.get("/", tags=["Root"])
async def root():
    return {"message": f"Welcome to {settings.PROJECT_NAME} API", "status": "running", "version": settings.VERSION}
