# 🛡️ PhishGuard AI

![Python](https://img.shields.io/badge/Python-3.12-blue?logo=python)
![FastAPI](https://img.shields.io/badge/FastAPI-Backend-009688?logo=fastapi)
![React](https://img.shields.io/badge/React-Frontend-61DAFB?logo=react)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-Database-336791?logo=postgresql)
![Scikit--Learn](https://img.shields.io/badge/Scikit--Learn-ML-F7931E?logo=scikitlearn)
![License](https://img.shields.io/badge/License-MIT-green)

---

## 📌 Overview

PhishGuard AI is an AI-powered phishing detection platform that analyzes URLs, email content, and plain text to identify potential phishing attacks.

The application combines machine learning with modern web technologies to provide real-time threat analysis, explainable risk assessment, historical scan tracking, and security analytics through an intuitive dashboard.

---

# ✨ Features

### 🔐 Authentication

- User Registration
- Secure Login
- JWT Authentication
- Protected Routes

---

### 🧠 AI Threat Detection

Analyze:

- URLs
- Email Content
- Plain Text

Prediction includes:

- Safe / Phishing Classification
- Confidence Score
- Risk Score
- Risk Level
- Threat Indicators
- Security Recommendations

---

### 📊 Dashboard

- Total Scans
- Safe Detections
- Phishing Detections
- Recent Activity
- Quick Statistics

---

### 📈 Analytics

- Threat Distribution
- Scan Type Distribution
- Historical Analysis
- Security Metrics
- Recent Threat Activity

---

### 📜 History

- Complete Scan History
- User-specific Records
- Searchable Results
- Risk Classification

---

### ⚡ Backend

- FastAPI REST APIs
- SQLAlchemy ORM
- PostgreSQL Database
- JWT Authentication
- Exception Handling
- Request Logging
- Modular Architecture

---

### 🎨 Frontend

- React
- Vite
- Tailwind CSS
- Framer Motion
- Recharts
- Responsive UI
- Modern Component Architecture

---

# 🏗️ System Architecture

```
                User
                  │
                  ▼
        React + Vite Frontend
                  │
          REST API Requests
                  │
                  ▼
          FastAPI Backend
                  │
      ┌───────────┼────────────┐
      ▼           ▼            ▼
 Machine Learning PostgreSQL   Redis
    Model         Database     Cache
```

---

# 🛠 Tech Stack

## Frontend

- React
- Vite
- Tailwind CSS
- Axios
- Framer Motion
- Recharts
- React Router

---

## Backend

- FastAPI
- SQLAlchemy
- PostgreSQL
- JWT
- Redis
- Pydantic

---

## Machine Learning

- Scikit-Learn
- Joblib
- NLTK

---

# 📂 Project Structure

```
PhishGuard-AI
│
├── backend
│   ├── app
│   ├── tests
│   ├── data
│   └── requirements.txt
│
├── frontend
│   ├── src
│   ├── public
│   └── package.json
│
├── docs
│
└── README.md
```

---

# 🚀 Installation

## Clone Repository

```bash
git clone https://github.com/<your-username>/PhishGuard-AI.git

cd PhishGuard-AI
```

---

## Backend

```bash
cd backend

python -m venv .venv

source .venv/bin/activate
```

Windows

```bash
.venv\Scripts\activate
```

Install dependencies

```bash
pip install -r requirements.txt
```

Run server

```bash
uvicorn app.main:app --reload
```

---

## Frontend

```bash
cd frontend

npm install

npm run dev
```

---

# ⚙️ Environment Variables

Backend

```
DATABASE_URL=

SECRET_KEY=

ACCESS_TOKEN_EXPIRE_MINUTES=

REDIS_URL=
```

Frontend

```
VITE_API_URL=
```

---

# 📡 API Endpoints

## Authentication

```
POST /api/register

POST /api/login

GET /api/me
```

---

## Scan

```
POST /api/scan/url

POST /api/scan/email

POST /api/scan/text
```

---

## History

```
GET /api/history
```

---

## Analytics

```
GET /api/analytics/summary

GET /api/analytics/recent
```

---

# 📷 Screenshots


- Login
  <img width="367" height="469" alt="Screenshot 2026-07-27 152754" src="https://github.com/user-attachments/assets/5bb50fb9-56b9-43ad-a03e-24ce71e866c1" />

- Dashboard
<img width="948" height="473" alt="image" src="https://github.com/user-attachments/assets/9459aca0-b39c-49b1-9f1b-834c27a5d41b" />
<img width="948" height="470" alt="image" src="https://github.com/user-attachments/assets/6656ff50-50d9-4625-bce2-b6d5bd590e9b" />
- URL Scanner
  <img width="949" height="470" alt="image" src="https://github.com/user-attachments/assets/dbf8d8fa-4cdd-4011-92e8-d20c558d26d6" />

- Email Scanner
- <img width="947" height="470" alt="Screenshot 2026-07-27 153657" src="https://github.com/user-attachments/assets/61716219-e60d-4593-921e-40c490b70acc" />
<img width="947" height="470" alt="Screenshot 2026-07-27 153657" src="https://github.com/user-attachments/assets/0a2ff3a7-a1ea-414c-b684-893f247f60a2" />

- Text Scanner
  <img width="947" height="470" alt="Screenshot 2026-07-27 153413" src="https://github.com/user-attachments/assets/038551bb-e54c-426e-bfbf-1238ce2dc3dd" />
  <img width="947" height="472" alt="Screenshot 2026-07-27 153500" src="https://github.com/user-attachments/assets/bc6f8cae-f9f4-4dc2-9945-544e6a547345" />

- Analytics
  <img width="946" height="472" alt="Screenshot 2026-07-27 153735" src="https://github.com/user-attachments/assets/0245b74f-2283-4ed4-90d6-4ca32c8f26de" />
  <img width="947" height="470" alt="Screenshot 2026-07-27 153748" src="https://github.com/user-attachments/assets/29af83e2-24f8-4d1b-8b98-3e9c81b63e90" />

- History
<img width="948" height="473" alt="Screenshot 2026-07-27 154145" src="https://github.com/user-attachments/assets/597d132c-4462-4875-bbf4-a45d45300475" />

---

# 🔮 Future Improvements

- Live Threat Intelligence
- Browser Extension
- Email Client Integration
- Batch File Scanning
- Explainable AI Dashboard
- Real-time Notifications
- Role-Based Access Control
- Docker Deployment
- CI/CD Pipeline

---

# 🧪 Testing

Backend

```bash
pytest
```

Frontend

```bash
npm run build
```

---

# 🤝 Contributing

Contributions are welcome.

Please fork the repository and submit a pull request.

---

# 📄 License

This project is licensed under the MIT License.

---

# 👨‍💻 Author

**Puranjay Saraswat**

B.Tech Computer Science Engineering (AI/ML)

FastAPI • React • Machine Learning • Cybersecurity

---

⭐ If you found this project useful, consider giving it a star.
