# TaxMate

### Full-Stack Income Tax Calculation & Simulation Platform

TaxMate is a **production-grade full-stack web application** that helps users calculate and compare **Indian income tax under Old and New regimes** while simulating deduction scenarios and receiving AI-powered tax guidance.

The system is built using **React, FastAPI, PostgreSQL, and a configurable Python tax engine**, allowing tax rules to be updated for future financial years without modifying core business logic.

---

# Live Capabilities

TaxMate allows users to:

- Compare **Old vs New tax regimes**
- Simulate tax outcomes using deduction sliders
- Save and reload tax scenarios
- Receive AI explanations for tax rules
- Automatically determine the **recommended tax regime**

---

# Key Highlights

### Config-Driven Tax Engine

TaxMate uses a **configuration-based tax engine** that separates tax rules from business logic.

Tax rules are defined in:

```
backend/services/tax_config.py
```

When government tax rules change, the application only requires updating the config file.

No logic changes are needed.

---

### Real-Time Tax Simulation

Users can simulate financial scenarios using deduction sliders.

The frontend sends debounced API requests to the backend:

```
POST /tax/calculate
```

The backend recomputes both regimes instantly and returns results.

---

### AI-Powered Tax Advisor

The application integrates the Groq API to power an intelligent chatbot capable of answering tax-related questions.

Examples:

- _Should I choose the old regime if I have a home loan?_
- _What is the surcharge for income above ₹50 lakh?_
- _Is HRA allowed in the new regime?_

The chatbot receives context including:

- current tax configuration
- user's calculated tax summary

---

# System Architecture

```
            React Frontend
                  │
                  │ Axios API
                  ▼
            FastAPI Backend
                  │
        ┌─────────┴─────────┐
        │                   │
   Tax Engine         AI Chat Service
        │                   │
        ▼                   ▼
   PostgreSQL           Groq API
```

---

# Tech Stack

## Frontend

- React
- Bootstrap
- React Router
- Axios
- React Icons
- Vite

## Backend

- FastAPI
- SQLAlchemy ORM
- Alembic migrations
- JWT authentication
- Python tax computation engine

## Database

- PostgreSQL

## AI

- Groq LLM API

---

# Repository Structure

```
taxmate
│
├── backend
│   ├── routers
│   ├── models
│   ├── schemas
│   ├── services
│   │   ├── tax_engine.py
│   │   ├── tax_config.py
│   │   ├── groq_client.py
│   │   └── context_builder.py
│   ├── core
│   │   ├── auth.py
│   │   └── config.py
│   └── main.py
│
├── frontend
│   ├── components
│   ├── pages
│   ├── context
│   ├── services
│   └── App.jsx
│
│
└── README.md
```

---

# Tax Calculation Engine

The Python tax engine performs:

- slab-wise tax computation
- HRA exemption calculation
- deduction aggregation
- rebate application
- surcharge computation
- health & education cess

Example computation flow:

```
Gross Income
   ↓
Apply Deductions
   ↓
Taxable Income
   ↓
Slab Tax
   ↓
Rebate
   ↓
Surcharge
   ↓
Cess
   ↓
Final Tax
```

---

# Authentication

Authentication is implemented using **JWT tokens**.

Features:

- secure login and registration
- password hashing with bcrypt
- protected frontend routes
- automatic logout when token expires

---

# Database Schema

### Users

```
id
name
email
hashed_password
pan
created_at
```

### Saved Calculations

```
id
user_id
financial_year
input_data (JSONB)
old_regime_result (JSONB)
new_regime_result (JSONB)
recommended
```

### Chat Messages

```
id
user_id
role
content
created_at
```

---

# Installation Guide

## Clone Repository

```
git clone https://github.com/YOUR_USERNAME/taxmate.git
cd taxmate
```

---

# Backend Setup

Create virtual environment:

```
cd backend
python -m venv venv
```

Activate environment:

```
.\venv\Scripts\Activate.ps1
```

Install dependencies:

```
pip install -r requirements.txt
```

Create `.env` file:

```
DATABASE_URL=postgresql://postgres:password@localhost:5432/taxmate
SECRET_KEY=your_secret_key
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=60
GROQ_API_KEY=your_groq_api_key
GROQ_MODEL=llama-3.3-70b-versatile
```

Run backend:

```
uvicorn main:app --reload
```

---

# Frontend Setup

```
cd frontend
npm install
npm run dev
```

Frontend runs at:

```
http://localhost:5173
```

---

# API Documentation

FastAPI automatically generates API documentation:

```
http://localhost:8000/docs
```

---

# Example API Endpoints

Authentication

```
POST /auth/register
POST /auth/login
```

Tax Calculation

```
POST /tax/calculate
GET /tax/config
```

Saved Calculations

```
GET /calculations
POST /calculations
DELETE /calculations/{id}
```

Chat

```
POST /chat
GET /chat/history
```

---

# Engineering Challenges Solved

### Configurable Tax Rules

Tax rules change every year.
The application separates tax rules from computation logic.

### Real-Time Financial Simulation

Optimized frontend state updates with **debounced API calls**.

### AI Context Management

Built a service that converts tax results into natural language context for LLM prompts.

### JSONB Storage

Used PostgreSQL JSONB to store tax input and results without schema changes.

---

# Author

**U V Madhava Rao**

Full-Stack Developer

Tech Stack:
Python • FastAPI • React • PostgreSQL • REST APIs • System Design

---

# License

MIT License

---
