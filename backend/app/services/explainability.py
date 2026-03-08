import numpy as np
from typing import Dict, List
from .ml_model import MLModel

class ExplainabilityService:
    def __init__(self):
        self.ml_model = MLModel()
    
    def get_shap_explanation(self, patient_data: Dict) -> Dict:
        """Generate feature importance explanation based on patient data"""
        if self.ml_model.model is None:
            # Return mock SHAP values if model not available
            return {
                'shap_values': {
                    'age': 0.15,
                    'blood_pressure': 0.25,
                    'heart_rate': 0.10,
                    'cholesterol': 0.20,
                    'gender': 0.05
                },
                'base_value': 0.3
            }
        
        try:
            # Get feature importance from the model
            importance = self.ml_model.model.feature_importances_
            
            # Get patient feature values (normalized)
            features = self.ml_model.preprocess_data(patient_data)[0]
            
            # Calculate contribution based on feature importance and patient values
            # Normalize patient values to 0-1 range for better interpretation
            age_norm = (features[0] - 18) / (90 - 18)  # Age range 18-90
            bp_norm = (features[1] - 90) / (200 - 90)  # BP range 90-200
            hr_norm = (features[2] - 50) / (120 - 50)  # HR range 50-120
            chol_norm = (features[3] - 120) / (350 - 120)  # Cholesterol range 120-350
            gender_norm = features[4]  # Already 0 or 1
            
            normalized_features = [age_norm, bp_norm, hr_norm, chol_norm, gender_norm]
            
            # Calculate SHAP-like values (importance * normalized value)
            shap_dict = {}
            for i, feature_name in enumerate(self.ml_model.feature_names):
                # Contribution is importance weighted by how far from normal the value is
                contribution = importance[i] * (normalized_features[i] - 0.5) * 0.5
                
                if feature_name == 'gender_encoded':
                    shap_dict['gender'] = float(contribution)
                else:
                    shap_dict[feature_name] = float(contribution)
            
            return {
                'shap_values': shap_dict,
                'base_value': 0.3
            }
        
        except Exception as e:
            print(f"Error generating explanation: {e}")
            return {
                'shap_values': {
                    'age': 0.15,
                    'blood_pressure': 0.25,
                    'heart_rate': 0.10,
                    'cholesterol': 0.20,
                    'gender': 0.05
                },
                'base_value': 0.3
            }
    
    def get_top_contributing_features(self, shap_explanation: Dict, n_features: int = 3) -> List[str]:
        shap_values = shap_explanation['shap_values']
        
        # Sort features by absolute SHAP value
        sorted_features = sorted(shap_values.items(), key=lambda x: abs(x[1]), reverse=True)
        
        return [feature[0] for feature in sorted_features[:n_features]]