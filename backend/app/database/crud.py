"""Database CRUD operations."""

from sqlalchemy import func
from sqlalchemy.orm import Session

from app.models.scan import Scan


def serialize_scan(scan: Scan) -> dict:
    return {
        "id": scan.id,
        "scan_type": scan.scan_type,
        "input": scan.input_data,
        "prediction": scan.prediction,
        "confidence": scan.confidence,
        "risk_score": scan.risk_score,
        "risk_level": scan.risk_level,
        "created_at": scan.created_at.isoformat() if scan.created_at else None,
    }


def get_user_scans(db: Session, user_id: int):
    return (
        db.query(Scan)
        .filter(Scan.user_id == user_id)
        .order_by(Scan.id.desc())
        .all()
    )


def create_scan(db: Session, user_id: int, scan_type: str, input_data: str,
                prediction: str, confidence: float, risk_score: int,
                risk_level: str) -> Scan:
    scan = Scan(
        user_id=user_id,
        scan_type=scan_type,
        input_data=input_data,
        prediction=prediction,
        confidence=confidence,
        risk_score=risk_score,
        risk_level=risk_level,
    )
    db.add(scan)
    db.commit()
    db.refresh(scan)
    return scan


def get_recent_scans(db: Session, user_id: int, limit: int = 10):
    return (
        db.query(Scan)
        .filter(Scan.user_id == user_id)
        .order_by(Scan.id.desc())
        .limit(limit)
        .all()
    )


def get_scan_statistics(db: Session, user_id: int) -> dict:
    scans = db.query(Scan).filter(Scan.user_id == user_id)
    total = scans.with_entities(func.count(Scan.id)).scalar() or 0
    phishing = scans.filter(Scan.prediction == "Phishing").count()
    safe = scans.filter(Scan.prediction == "Safe").count()
    return {"total_scans": total, "phishing": phishing, "safe": safe}
