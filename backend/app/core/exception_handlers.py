from fastapi import HTTPException, Request
from fastapi.exceptions import RequestValidationError
from fastapi.responses import JSONResponse

from app.core.logger import logger
from app.schemas.api_response import APIResponse


def response_error(status_code: int, message: str):
    return JSONResponse(
        status_code=status_code,
        content=APIResponse(success=False, message=message, data=None).model_dump(),
    )


async def http_exception_handler(_: Request, exc: HTTPException):
    return response_error(exc.status_code, str(exc.detail))


async def validation_exception_handler(_: Request, exc: RequestValidationError):
    return response_error(422, "Request validation failed.")


async def generic_exception_handler(request: Request, exc: Exception):
    logger.exception("Unhandled exception while processing %s %s", request.method, request.url)
    return response_error(500, "Internal Server Error")
