"""
URL feature extraction utilities.
"""

from urllib.parse import urlparse
import ipaddress


SUSPICIOUS_TLDS = {
    ".tk",
    ".ml",
    ".ga",
    ".cf",
    ".gq",
    ".xyz",
    ".ru",
}

SUSPICIOUS_KEYWORDS = {
    "login",
    "verify",
    "secure",
    "update",
    "account",
    "bank",
    "paypal",
    "amazon",
    "signin",
}


def extract_url_features(url: str):
    """
    Extract risk features from a URL.
    """

    parsed = urlparse(url)

    hostname = parsed.netloc.lower()

    risk_score = 0

    reasons = []

    # URL length
    if len(url) > 75:
        risk_score += 10
        reasons.append("Long URL")

    # HTTPS
    if parsed.scheme != "https":
        risk_score += 15
        reasons.append("HTTPS not used")

    # IP address
    try:
        ipaddress.ip_address(hostname.split(":")[0])
        risk_score += 25
        reasons.append("Uses IP address instead of domain")
    except ValueError:
        pass

    # @ symbol
    if "@" in url:
        risk_score += 15
        reasons.append("@ symbol detected")

    # Too many dots
    if hostname.count(".") > 3:
        risk_score += 10
        reasons.append("Many subdomains")

    # Hyphens
    if "-" in hostname:
        risk_score += 10
        reasons.append("Hyphenated domain")

    # Suspicious TLD
    for tld in SUSPICIOUS_TLDS:
        if hostname.endswith(tld):
            risk_score += 20
            reasons.append(f"Suspicious TLD ({tld})")

    # Suspicious keywords
    for keyword in SUSPICIOUS_KEYWORDS:
        if keyword in url.lower():
            risk_score += 8
            reasons.append(f"Suspicious keyword: {keyword}")

    risk_score = min(risk_score, 100)

    return {
        "risk_score": risk_score,
        "risk_factors": reasons,
    }