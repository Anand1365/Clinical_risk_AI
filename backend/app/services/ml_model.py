import pickle
import numpy as np
import pandas as pd
from typing import Dict, List
import os

class MLModel:
    def __init__(self):
        self.model = None
        self.feature_names = ['age', 'blood_pressure', 'heart_rate', 'cholesterol', 'gender_encoded']
        self.load_model()
    
    def load_model(self):
        model_path = os.path.join(os.path.dirname(__file__), '../../model/saved_model.pkl')
        try:
            with open(model_path, 'rb') as f:
                self.model = pickle.load(f)
            print("Model loaded successfully")
        except FileNotFoundError:
            print("Model not found. Please train the model first.")
            self.model = None
    
    def preprocess_data(self, patient_data: Dict) -> np.ndarray:
        # Convert gender to numeric
        gender_encoded = 1 if patient_data['gender'].lower() == 'male' else 0
        
        features = [
            float(patient_data['age']),
            float(patient_data['blood_pressure']),
            float(patient_data['heart_rate']),
            float(patient_data['cholesterol']),
            float(gender_encoded)
        ]
        
        return np.array(features).reshape(1, -1)
    
    def predict(self, patient_data: Dict) -> Dict:
        if self.model is None:
            # Return mock prediction if model not available
            return {
                'risk_level': 'Medium',
                'probability': 0.65
            }
        
        features = self.preprocess_data(patient_data)
        
        # Get prediction probability
        try:
            probability = self.model.predict_proba(features)[0][1]  # Probability of high risk
        except:
            # If predict_proba fails, use predict
            prediction = self.model.predict(features)[0]
            probability = float(prediction)
        
        # Determine risk level
        if probability >= 0.7:
            risk_level = "High"
        elif probability >= 0.4:
            risk_level = "Medium"
        else:
            risk_level = "Low"
        
        return {
            'risk_level': risk_level,
            'probability': float(probability)
        }
    
    def get_feature_importance(self) -> List[str]:
        if self.model is None:
            return ['blood_pressure', 'age', 'cholesterol']
        
        # Get feature importance from the model
        try:
            importance = self.model.feature_importances_
            feature_importance = list(zip(self.feature_names, importance))
            feature_importance.sort(key=lambda x: x[1], reverse=True)
            
            return [feature[0] for feature in feature_importance[:3]]
        except:
            return ['blood_pressure', 'age', 'cholesterol']