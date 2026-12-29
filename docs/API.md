# PhishGuard AI API Documentation

## Base URL

```
http://localhost:8000/api
```

---

## Authentication

### Register

POST `/register`

### Login

POST `/login`

### Current User

GET `/me`

Requires JWT Token.

---

## Scanning

### Scan URL

POST `/scan/url`

### Scan Email

POST `/scan/email`

### Scan Text

POST `/scan/text`

Each endpoint returns:

- Prediction
- Confidence
- Risk Score
- Risk Level
- Recommendations

---

## History

GET `/history`

Returns authenticated user's scan history.

---

## Analytics

GET `/analytics/summary`

Returns dashboard statistics.

GET `/analytics/recent`

Returns recent scan activity.