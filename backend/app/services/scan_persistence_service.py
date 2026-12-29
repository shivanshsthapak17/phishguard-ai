from sqlalchemy.orm import Session

from app.database.crud import create_scan


class ScanPersistenceService:
    @staticmethod
    def save(db: Session, user_id: int, scan_type: str, input_data: str,
             prediction: str, confidence: float, risk_score: int,
             risk_level: str):
        return create_scan(
            db=db,
            user_id=user_id,
            scan_type=scan_type,
            input_data=input_data,
            prediction=prediction,
            confidence=confidence,
            risk_score=risk_score,
            risk_level=risk_level,
        )
