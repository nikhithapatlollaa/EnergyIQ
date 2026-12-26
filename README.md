
# ⚡ EnergyIQ — Energy Crisis Intelligence & Optimization Platform

A full-stack energy intelligence platform for monitoring regional energy consumption, detecting potential energy shortages, visualizing historical trends, and estimating energy demand using machine learning and live weather data.

## 🚀 Key Features

- **Energy Dashboard:** Interactive energy statistics and regional risk visualization.
- **Energy Management:** CRUD operations, region search, date filtering, and input validation.
- **Crisis Detection:** Rule-based risk classification, alerts, and energy recommendations.
- **Historical Analytics:** Interactive production, consumption, and renewable energy charts.
- **Live Weather:** Real-time weather integration using the Open-Meteo API.
- **AI Demand Estimation:** Random Forest regression through a FastAPI microservice.
- **Authentication:** JWT-based authentication, registration, login, and protected routes.
- **Exception Handling:** Centralized backend exception handling.

## 🛠️ Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React.js, Tailwind CSS, Recharts, Axios |
| Backend | Java, Spring Boot, REST APIs |
| Database | PostgreSQL, Spring Data JPA, Hibernate |
| Security | Spring Security, JWT |
| Machine Learning | Python, Scikit-learn, Random Forest |
| Microservice | FastAPI, Uvicorn |
| External API | Open-Meteo |
| Development Tools | Maven, Vite, Postman, Git |

## 🏗️ System Architecture

```mermaid
flowchart TD
    A[React Frontend] -->|REST API + JWT| B[Spring Boot Backend]
    B --> C[Controller Layer]
    C --> D[Service Layer]
    D --> E[Repository Layer]
    E --> F[(PostgreSQL)]
    D --> G[Open-Meteo API]
    D --> H[FastAPI Microservice]
    H --> I[Random Forest Model]
```

## 📁 Project Structure

```text
energy-crisis-platform/
├── backend/          # Spring Boot REST APIs
├── frontend-react/   # React application
├── ml-service/       # ML model and FastAPI
├── .env.example
├── .gitignore
└── README.md
```

## ⚙️ Getting Started

### Prerequisites

- Java JDK 21+
- Python 3.10
- Node.js 22
- PostgreSQL
- Git

### 1. Clone Repository

```bash
git clone https://github.com/nikhithapatlollaa/EnergyIQ.git
cd EnergyIQ
```

### 2. Database Setup

```sql
CREATE DATABASE energy_crisis_db;
```

### 3. Start ML Microservice

```powershell
cd ml-service
python -m venv venv
.\venv\Scripts\python.exe -m pip install -r requirements.txt
.\venv\Scripts\python.exe -m uvicorn main:app --port 8000
```

### 4. Start Backend

Open a separate PowerShell terminal from the project root.

```powershell
cd backend
$env:DB_PASSWORD="your_postgresql_password"
$bytes = New-Object byte[] 32
$rng = [System.Security.Cryptography.RandomNumberGenerator]::Create()
$rng.GetBytes($bytes)
$env:JWT_SECRET = [Convert]::ToBase64String($bytes)
$rng.Dispose()
.\mvnw.cmd spring-boot:run
```

### 5. Start Frontend

Open another terminal from the project root.

```powershell
cd frontend-react
npm ci
npm run dev
```

| Service | URL |
|---|---|
| Frontend | http://localhost:5173 |
| Backend | http://localhost:8080 |
| ML Service | http://localhost:8000 |
| FastAPI Docs | http://localhost:8000/docs |

Register a new account and add sample energy records to explore the platform.



