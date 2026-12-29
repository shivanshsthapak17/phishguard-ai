# from app.services.risk_assessment_service import RiskAssessmentService


class RiskAssessmentService:

    @staticmethod
    def calculate(
        prediction: str,
        confidence: float,
        url_risk_score: int,
        threat_data: dict,
    ):

        score = 0

        # ML contribution
        if prediction.lower() == "phishing":
            score += min(int(confidence * 0.3), 30)

        # URL feature contribution
        score += min(url_risk_score, 40)

        # Threat intelligence contribution
        if threat_data.get("listed"):
            score += 30

        score = min(score, 100)

        if score >= 80:
            level = "Critical"
        elif score >= 60:
            level = "High"
        elif score >= 30:
            level = "Medium"
        else:
            level = "Low"

        return {
            "score": score,
            "level": level,
        }