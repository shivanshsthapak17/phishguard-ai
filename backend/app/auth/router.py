from fastapi import APIRouter, Depends, HTTPException

from sqlalchemy.orm import Session

from app.database.database import get_db

from app.schemas.user_schema import UserRegister

from app.auth.auth import register_user, login_user
from app.schemas.user_schema import UserRegister, UserLogin
from app.auth.dependencies import get_current_user
from app.models.user import User
from app.schemas.api_response import APIResponse

router = APIRouter(
    prefix="/auth",
    tags=["Authentication"],
)


@router.post("/register")
async def register(
    request: UserRegister,
    db: Session = Depends(get_db),
):
    user = register_user(
        db,
        request.name,
        request.email,
        request.password,
    )

    if user is None:
        raise HTTPException(
            status_code=400,
            detail="Email already exists.",
        )

    return APIResponse(
        success=True,
        message="Registration successful.",
        data={
            "id": user.id,
            "name": user.name,
            "email": user.email,
        },
    )


@router.post("/login")
async def login(
    request: UserLogin,
    db: Session = Depends(get_db),
):
    result = login_user(
        db,
        request.email,
        request.password,
    )

    if result is None:
        raise HTTPException(
            status_code=401,
            detail="Invalid email or password.",
        )

    return APIResponse(
        success=True,
        message="Login successful.",
        data=result,
    )
@router.get("/me")
async def me(
    current_user: User = Depends(get_current_user),
):
    return APIResponse(
    success=True,
    message="User fetched successfully.",
    data={
        "id": current_user.id,
        "name": current_user.name,
        "email": current_user.email,
    }
)