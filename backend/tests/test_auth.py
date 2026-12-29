import uuid


def test_register(client):
    response = client.post("/api/v1/auth/register", json={"name": "Test User", "email": f"test_{uuid.uuid4().hex[:8]}@example.com", "password": "Password123"})
    assert response.status_code == 200
    assert response.json()["success"] is True


def test_invalid_login(client):
    response = client.post("/api/v1/auth/login", json={"email": "invalid@example.com", "password": "WrongPassword"})
    assert response.status_code == 401
    body = response.json()
    assert body == {"success": False, "message": "Invalid email or password.", "data": None}


def test_login_and_me(client):
    email = f"login_{uuid.uuid4().hex[:8]}@example.com"
    client.post("/api/v1/auth/register", json={"name": "Login User", "email": email, "password": "Password123"})
    login = client.post("/api/v1/auth/login", json={"email": email, "password": "Password123"})
    assert login.status_code == 200
    data = login.json()["data"]
    assert data["token_type"] == "bearer"
    me = client.get("/api/v1/auth/me", headers={"Authorization": f"Bearer {data['access_token']}"})
    assert me.status_code == 200
    assert me.json()["data"]["email"] == email
