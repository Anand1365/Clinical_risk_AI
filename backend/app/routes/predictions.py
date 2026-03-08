from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from ..database import get_db
from ..models import Patient, Prediction
from ..schemas import PredictionResponse, PredictionHistory
from ..services.ml_model import MLModel
from ..services.explainability import ExplainabilityService

router = APIRouter()

@router.post("/predict/{patient_id}", response_model=PredictionResponse)
def predict_risk(patient_id: int, db: Session = Depends(get_db)):
    # Get patient data
    patient = db.query(Patient).filter(Patient.id == patient_id).first()
    if patient is None:
        raise HTTPException(status_code=404, detail="Patient not found")
    
    # Prepare patient data for ML model
    patient_data = {
        'age': patient.age,
        'gender': patient.gender,
        'blood_pressure': patient.blood_pressure,
        'heart_rate': patient.heart_rate,
        'cholesterol': patient.cholesterol
    }
    
    # Get ML prediction
    ml_model = MLModel()
    prediction_result = ml_model.predict(patient_data)
    
    # Get explainability results
    explainer = ExplainabilityService()
    shap_explanation = explainer.get_shap_explanation(patient_data)
    top_features = explainer.get_top_contributing_features(shap_explanation)
    
    # Store prediction in database
    db_prediction = Prediction(
        patient_id=patient_id,
        risk_level=prediction_result['risk_level'],
        probability=prediction_result['probability']
    )
    db.add(db_prediction)
    db.commit()
    
    return PredictionResponse(
        risk_level=prediction_result['risk_level'],
        probability=prediction_result['probability'],
        top_features=top_features,
        shap_values=shap_explanation
    )

@router.get("/predictions/{patient_id}", response_model=List[PredictionHistory])
def get_prediction_history(patient_id: int, db: Session = Depends(get_db)):
    predictions = db.query(Prediction).filter(Prediction.patient_id == patient_id).all()
    return predictions