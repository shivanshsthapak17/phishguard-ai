def test_protected_endpoints_reject_missing_token(client):
    for path in ("/api/v1/scan/text", "/api/v1/history/", "/api/v1/analytics/summary", "/api/v1/analytics/recent"):
        response = client.post(path, json={"text": "test"}) if path.endswith("/text") else client.get(path)
        assert response.status_code == 401
        assert response.json()["success"] is False


def test_all_scan_types_are_saved_for_authenticated_user(client, auth_headers):
    text = client.post("/api/v1/scan/text", headers=auth_headers, json={"text": "Congratulations! Click here to claim your free iPhone."})
    email = client.post("/api/v1/scan/email", headers=auth_headers, json={"subject": "Urgent account alert", "body": "Click to verify your account now."})
    url = client.post("/api/v1/scan/url", headers=auth_headers, json={"url": "http://paypal-login-security.xyz"})
    assert text.status_code == email.status_code == url.status_code == 200

    history = client.get("/api/v1/history/", headers=auth_headers)
    scans = history.json()["data"]
    assert {scan["scan_type"] for scan in scans} >= {"text", "email", "url"}

    summary = client.get("/api/v1/analytics/summary", headers=auth_headers)
    recent = client.get("/api/v1/analytics/recent", headers=auth_headers)
    assert summary.status_code == recent.status_code == 200
    assert summary.json()["data"]["total_scans"] >= 3
    assert len(recent.json()["data"]) >= 3
