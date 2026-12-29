"""
Request schemas for phishing scan endpoints.
"""

from pydantic import BaseModel, HttpUrl, Field


class URLScanRequest(BaseModel):
    """Schema for URL phishing scan."""

    url: HttpUrl = Field(
        ...,
        description="URL to scan for phishing",
        examples=["https://example.com"],
    )


class EmailScanRequest(BaseModel):
    """Schema for email phishing scan."""

    subject: str = Field(
        ...,
        min_length=1,
        max_length=200,
        description="Email subject",
    )

    body: str = Field(
        ...,
        min_length=1,
        description="Email body",
    )


class TextScanRequest(BaseModel):
    """Schema for text phishing scan."""

    text: str = Field(
        ...,
        min_length=1,
        description="Text content to analyze",
    )