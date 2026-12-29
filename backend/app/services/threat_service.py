from app.core.threat_lists import (
    SUSPICIOUS_DOMAINS,
    SUSPICIOUS_TLDS,
    PHISHING_KEYWORDS,
)


class ThreatService:

    @staticmethod
    def check_url(url: str):

        url = url.lower()

        matched_rules = []

        listed = False

        if any(domain in url for domain in SUSPICIOUS_DOMAINS):
            listed = True
            matched_rules.append("Known malicious domain")

        if any(url.endswith(tld) for tld in SUSPICIOUS_TLDS):
            listed = True
            matched_rules.append("Suspicious TLD")

        if any(keyword in url for keyword in PHISHING_KEYWORDS):
            listed = True
            matched_rules.append("Credential harvesting keyword")

        return {
            "listed": listed,
            "source": "Local Threat Intelligence",
            "threat_level": "High" if listed else "Low",
            "matched_rules": matched_rules,
        }