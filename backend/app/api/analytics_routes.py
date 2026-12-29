from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.auth.dependencies import get_current_user
from app.database.crud import get_recent_scans, get_scan_statistics, serialize_scan
from app.database.database import get_db
from app.models.user import User
from app.schemas.api_response import APIResponse

router = APIRouter(prefix="/analytics", tags=["Analytics"])


@router.get("/recent")
async def recent_scans(db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    scans = get_recent_scans(db, current_user.id)
    return APIResponse(
        success=True,
        message="Recent scans fetched successfully.",
        data=[serialize_scan(scan) for scan in scans],
    )


@router.get("/summary")
async def summary(db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    return APIResponse(
        success=True,
        message="Analytics fetched successfully.",
        data=get_scan_statistics(db, current_user.id),
    )
