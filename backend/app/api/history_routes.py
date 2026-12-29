from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.auth.dependencies import get_current_user
from app.database.crud import get_user_scans, serialize_scan
from app.database.database import get_db
from app.models.user import User
from app.schemas.api_response import APIResponse

router = APIRouter(prefix="/history", tags=["History"])


@router.get("/")
async def history(db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    scans = get_user_scans(db, current_user.id)
    return APIResponse(
        success=True,
        message="History fetched successfully.",
        data=[serialize_scan(scan) for scan in scans],
    )
