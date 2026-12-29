"""Prediction service."""

from sqlalchemy.orm import Session

from app.core.logger import logger
from app.ml.url_features import extract_url_features
from app.schemas.scan_schema import EmailScanRequest, TextScanRequest, URLScanRequest
from app.services.advisor_service import AdvisorService
from app.services.ml_service import MLService
from app.services.risk_assessment_service import RiskAssessmentService
from app.services.scan_persistence_service import ScanPersistenceService
from app.services.threat_service import ThreatService


class PredictionService:
    @staticmethod
    def is_phishing(prediction) -> bool:
        return str(prediction).strip().lower() in {"1", "phishing", "spam"}

    @staticmethod
    def build_response(db: Session, user_id: int, prediction: str, confidence: float,
                       risk_factors: list, scan_type: str, input_data: str,
                       threat: dict | None = None, risk_score: int = 0) -> dict:
        risk = RiskAssessmentService.calculate(
            prediction=prediction,
            confidence=confidence,
            url_risk_score=risk_score,
            threat_data=threat or {},
        )
        advisor = AdvisorService.generate(prediction, confidence, risk_factors)
        ScanPersistenceService.save(
            db=db,
            user_id=user_id,
            scan_type=scan_type,
            input_data=input_data,
            prediction=prediction,
            confidence=confidence,
            risk_score=risk["score"],
            risk_level=risk["level"],
        )
        return {
            "scan_type": scan_type,
            "prediction": prediction,
            "confidence": confidence,
            "risk_score": risk["score"],
            "risk_factors": risk_factors,
            "input": input_data,
            "risk_level": risk["level"],
            "recommendation": advisor["recommendation"],
            "threat_intelligence": threat,
            "risk_assessment": risk,
        }

    @staticmethod
    def scan_text(db: Session, request: TextScanRequest, user_id: int) -> dict:
        logger.info("Text scan started.")
        model_prediction, confidence = MLService.predict(request.text)
        prediction = "Phishing" if PredictionService.is_phishing(model_prediction) else "Safe"
        risk_factors = (["ML model classified this text as phishing."]
                        if prediction == "Phishing" else [])
        return PredictionService.build_response(
            db=db, user_id=user_id, prediction=prediction, confidence=confidence,
            risk_factors=risk_factors, scan_type="text", input_data=request.text,
        )

    @staticmethod
    def scan_email(db: Session, request: EmailScanRequest, user_id: int) -> dict:
        logger.info("Email scan started.")
        full_text = f"{request.subject} {request.body}"
        model_prediction, confidence = MLService.predict(full_text)
        prediction = "Phishing" if PredictionService.is_phishing(model_prediction) else "Safe"
        risk_factors = (["ML model detected phishing language."]
                        if prediction == "Phishing" else [])
        return PredictionService.build_response(
            db=db, user_id=user_id, prediction=prediction, confidence=confidence,
            risk_factors=risk_factors, scan_type="email", input_data=full_text,
        )

    @staticmethod
    def scan_url(db: Session, request: URLScanRequest, user_id: int) -> dict:
        logger.info("URL scan started.")
        input_url = str(request.url)
        analysis = extract_url_features(input_url)
        threat = ThreatService.check_url(input_url)
        prediction = "Phishing" if analysis["risk_score"] >= 40 else "Safe"
        return PredictionService.build_response(
            db=db, user_id=user_id, prediction=prediction,
            confidence=analysis["risk_score"], risk_factors=analysis["risk_factors"],
            scan_type="url", input_data=input_url, threat=threat,
            risk_score=analysis["risk_score"],
        )
