"""
Local threat intelligence lists.
These can later be replaced with OpenPhish,
PhishTank, VirusTotal, etc.
"""

SUSPICIOUS_DOMAINS = [
    "paypal-login-security.xyz",
    "secure-paypal-login.com",
    "verify-account-now.com",
]

SUSPICIOUS_TLDS = [
    ".xyz",
    ".tk",
    ".ml",
    ".ga",
    ".cf",
]

PHISHING_KEYWORDS = [
    "login",
    "verify",
    "secure",
    "update",
    "password",
    "account",
    "bank",
    "paypal",
]