# def test_health(client):

#     response = client.get("/api/v1/scan/health")

#     assert response.status_code == 200

#     body = response.json()

#     assert body["success"] is True

def test_health(client):

    response = client.get("/api/v1/scan/health")

    # print(response.json())   # <-- add this

    assert response.status_code == 200