from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .database import engine, Base
from .routes import patients, predictions

# Create database tables
Base.metadata.create_all(bind=engine)

app = FastAPI(title="Clinical Risk Prediction API", version="1.0.0")

# Enable CORS for React frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(patients.router, tags=["patients"])
app.include_router(predictions.router, tags=["predictions"])

@app.get("/")
def read_root():
    return {"message": "Clinical Risk Prediction API is running"}

@app.get("/health")
def health_check():
    return {"status": "healthy"}