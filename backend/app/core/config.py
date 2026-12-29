"""
Application configuration settings.
"""

import os
from dotenv import load_dotenv

load_dotenv()


class Settings:

    PROJECT_NAME = "PhishGuard AI"
    PROJECT_DESCRIPTION = "Enterprise AI-powered phishing detection platform."
    VERSION = "1.0.0"

    API_PREFIX = "/api/v1"

    DEBUG = os.getenv("DEBUG", "True").lower() == "true"

    DATABASE_URL = os.getenv("DATABASE_URL")

    REDIS_HOST = os.getenv("REDIS_HOST", "localhost")
    REDIS_PORT = int(os.getenv("REDIS_PORT", 6379))
    REDIS_DB = int(os.getenv("REDIS_DB", 0))

    SECRET_KEY = os.getenv("SECRET_KEY")
    ALGORITHM = os.getenv("ALGORITHM", "HS256")
    ACCESS_TOKEN_EXPIRE_MINUTES = int(
        os.getenv("ACCESS_TOKEN_EXPIRE_MINUTES", "60")
    )


settings = Settings()
if not settings.DATABASE_URL:
    raise ValueError("DATABASE_URL environment variable is missing.")

if not settings.SECRET_KEY:
    raise ValueError("SECRET_KEY environment variable is missing.")