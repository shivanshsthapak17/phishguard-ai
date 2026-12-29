"""Scan API routes."""

from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.auth.dependencies import get_current_user
from app.database.database import get_db
from app.models.user import User
from app.schemas.api_response import APIResponse
from app.schemas.scan_schema import EmailScanRequest, TextScanRequest, URLScanRequest
from app.services.prediction_service import PredictionService

router = APIRouter(prefix="/scan", tags=["Phishing Scan"])


@router.get("/health")
async def health():
    return APIResponse(success=True, message="Service is healthy.", data={"status": "UP"})


@router.post("/url")
async def scan_url(request: URLScanRequest, db: Session = Depends(get_db),
                   current_user: User = Depends(get_current_user)):
    result = PredictionService.scan_url(db=db, request=request, user_id=current_user.id)
    return APIResponse(success=True, message="Scan completed successfully.", data=result)


@router.post("/email")
async def scan_email(request: EmailScanRequest, db: Session = Depends(get_db),
                     current_user: User = Depends(get_current_user)):
    result = PredictionService.scan_email(db=db, request=request, user_id=current_user.id)
    return APIResponse(success=True, message="Scan completed successfully.", data=result)


@router.post("/text")
async def scan_text(request: TextScanRequest, db: Session = Depends(get_db),
                    current_user: User = Depends(get_current_user)):
    result = PredictionService.scan_text(db=db, request=request, user_id=current_user.id)
    return APIResponse(success=True, message="Scan completed successfully.", data=result)
