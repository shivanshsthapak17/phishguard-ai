from sqlalchemy.orm import Session

from app.models.user import User
from app.auth.security import hash_password
from app.auth.security import verify_password
from app.auth.security import create_access_token


def register_user(
    db: Session,
    name: str,
    email: str,
    password: str,
):

    existing = (
        db.query(User)
        .filter(User.email == email)
        .first()
    )

    if existing:
        return None

    user = User(
        name=name,
        email=email,
        hashed_password=hash_password(password),
    )

    db.add(user)
    db.commit()
    db.refresh(user)

    return user

def login_user(
    db: Session,
    email: str,
    password: str,
):

    user = (
        db.query(User)
        .filter(User.email == email)
        .first()
    )

    if user is None:
        return None

    if not verify_password(
        password,
        user.hashed_password,
    ):
        return None

    token = create_access_token(
        {
            "sub": user.email,
            "user_id": user.id,
        }
    )

    return {
        "access_token": token,
        "token_type": "bearer",
        "user": {
            "id": user.id,
            "name": user.name,
            "email": user.email,
        },
    }