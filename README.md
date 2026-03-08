# Explainable AI Framework for Clinical Risk Prediction in Healthcare

A full-stack MVP that predicts patient clinical risk levels using machine learning and provides explainable insights using SHAP.

## Technology Stack
- **Frontend**: ReactJS with Recharts for visualization
- **Backend**: FastAPI (Python)
- **Database**: PostgreSQL
- **ML**: XGBoost with SHAP for explainability

## Project Structure
```
clinical-risk-ai/
├── backend/
│   ├── app/
│   │   ├── main.py
│   │   ├── database.py
│   │   ├── models.py
│   │   ├── schemas.py
│   │   ├── routes/
│   │   │   ├── patients.py
│   │   │   └── predictions.py
│   │   ├── services/
│   │   │   ├── ml_model.py
│   │   │   └── explainability.py
│   │   ├── utils/
│   │   └── config.py
│   ├── model/
│   │   ├── train_model.py
│   │   └── saved_model.pkl
│   └── requirements.txt
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── PatientForm.js
│   │   │   ├── PredictionResult.js
│   │   │   ├── ExplanationChart.js
│   │   │   └── Dashboard.js
│   │   ├── pages/
│   │   │   ├── Home.js
│   │   │   └── PredictionPage.js
│   │   ├── api/
│   │   │   └── api.js
│   │   └── App.js
│   └── package.json
└── README.md
```

## Quick Start

### Prerequisites
- Python 3.8+
- Node.js 16+
- PostgreSQL

### Database Setup
1. Install PostgreSQL and create a database:
```sql
CREATE DATABASE clinical_risk_db;
```

2. Copy `.env.example` to `.env` and update DATABASE_URL

### Backend Setup
```bash
cd backend
pip install -r requirements.txt

# Optional: Train the ML model
cd model
python train_model.py
cd ..

# Start the FastAPI server
uvicorn app.main:app --reload
```

### Frontend Setup
```bash
cd frontend
npm install
npm start
```

## Usage
1. Open http://localhost:3000 in your browser
2. Click "Start Risk Assessment"
3. Enter patient data in the form
4. View the risk prediction and explainable AI results

## Features
- Patient data entry and storage
- Clinical risk prediction using ML
- Explainable AI results with SHAP
- Visual explanations and charts
- Prediction history tracking

## API Endpoints
- `POST /patients` - Create new patient
- `POST /predict/{patient_id}` - Predict clinical risk
- `GET /predictions/{patient_id}` - Get prediction history
- `GET /docs` - Interactive API documentation

## Machine Learning Model
The system uses XGBoost for risk prediction with the following features:
- Age
- Blood Pressure (systolic)
- Heart Rate
- Cholesterol Level
- Gender

SHAP (SHapley Additive exPlanations) provides feature importance and contribution analysis for each prediction.