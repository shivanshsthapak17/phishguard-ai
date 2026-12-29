from app.services.threat_service import ThreatService


def test_known_phishing_domain():

    result = ThreatService.check_url(
        "http://paypal-login-security.xyz"
    )

    assert result["listed"] is True


def test_safe_domain():

    result = ThreatService.check_url(
        "https://openai.com"
    )

    assert result["listed"] is False