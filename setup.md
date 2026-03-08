# Setup Instructions

## Prerequisites
- Python 3.8+
- Node.js 16+
- PostgreSQL

## Database Setup
1. Install PostgreSQL and create a database:
```sql
CREATE DATABASE clinical_risk_db;
```

2. Update the DATABASE_URL in backend/.env (copy from .env.example)

## Backend Setup
```bash
cd backend
pip install -r requirements.txt

# Train the ML model (optional - mock data will be used if not available)
cd model
python train_model.py
cd ..

# Start the FastAPI server
uvicorn app.main:app --reload
```

## Frontend Setup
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

## API Documentation
Once the backend is running, visit http://localhost:8000/docs for interactive API documentation.