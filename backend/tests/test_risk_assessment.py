from app.services.risk_assessment_service import RiskAssessmentService


def test_high_risk():

    result = RiskAssessmentService.calculate(
        prediction="Phishing",
        confidence=97,
        url_risk_score=60,
        threat_data={"listed": True},
    )

    assert result["level"] == "Critical"


def test_low_risk():

    result = RiskAssessmentService.calculate(
        prediction="Safe",
        confidence=98,
        url_risk_score=5,
        threat_data={"listed": False},
    )

    assert result["level"] == "Low"