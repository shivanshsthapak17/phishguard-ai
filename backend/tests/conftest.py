import pytest
from fastapi.testclient import TestClient

from app.main import app


@pytest.fixture
def client():
    with TestClient(app) as test_client:
        yield test_client


@pytest.fixture
def auth_headers(client):
    import uuid

    email = f"user_{uuid.uuid4().hex[:8]}@example.com"
    password = "Password123"
    registration = client.post("/api/v1/auth/register", json={"name": "Test User", "email": email, "password": password})
    assert registration.status_code == 200
    login = client.post("/api/v1/auth/login", json={"email": email, "password": password})
    assert login.status_code == 200
    token = login.json()["data"]["access_token"]
    return {"Authorization": f"Bearer {token}"}
