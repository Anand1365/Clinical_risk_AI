from pydantic import BaseModel
from datetime import datetime
from typing import List, Optional

class PatientCreate(BaseModel):
    name: str
    age: int
    gender: str
    blood_pressure: float
    heart_rate: float
    cholesterol: float

class PatientResponse(BaseModel):
    id: int
    name: str
    age: int
    gender: str
    blood_pressure: float
    heart_rate: float
    cholesterol: float
    created_at: datetime
    
    class Config:
        from_attributes = True

class PredictionResponse(BaseModel):
    risk_level: str
    probability: float
    top_features: List[str]
    shap_values: Optional[dict] = None

class PredictionHistory(BaseModel):
    id: int
    risk_level: str
    probability: float
    created_at: datetime
    
    class Config:
        from_attributes = True