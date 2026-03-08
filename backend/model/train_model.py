import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import LabelEncoder
from xgboost import XGBClassifier
import pickle
import os
import urllib.request
import tempfile

def load_uci_heart_disease():
    """Load UCI Heart Disease dataset from multiple possible sources"""
    
    # Try UCI repository first
    urls = [
        "https://archive.ics.uci.edu/static/public/45/data/heart.csv",
        "https://raw.githubusercontent.com/ybifoundation/Dataset/main/Heart%20Disease.csv",
        "https://raw.githubusercontent.com/ashishpatel26/Heart-Failure-Prediction/master/heart.csv"
    ]
    
    for url in urls:
        try:
            print(f"Trying to download from: {url}")
            with tempfile.NamedTemporaryFile(delete=False, suffix='.csv') as tmp:
                urllib.request.urlretrieve(url, tmp.name)
                df = pd.read_csv(tmp.name)
                
                # Map columns to our expected format
                # Common column mappings
                column_mapping = {
                    'age': 'age',
                    'trestbps': 'blood_pressure',
                    'thalach': 'heart_rate',
                    'chol': 'cholesterol',
                    'sex': 'gender',
                    'target': 'high_risk',
                    'num': 'high_risk'
                }
                
                # Rename columns if they match
                for old_col, new_col in column_mapping.items():
                    if old_col in df.columns:
                        df = df.rename(columns={old_col: new_col})
                
                # Convert gender if needed
                if 'gender' in df.columns:
                    if df['gender'].dtype == 'int64':
                        df['gender'] = df['gender'].map({1: 'Male', 0: 'Female'})
                    elif df['gender'].dtype == 'object':
                        df['gender'] = df['gender'].map({'Male': 'Male', 'Female': 'Female', 1: 'Male', 0: 'Female'})
                
                # Convert target to binary if needed
                if 'high_risk' not in df.columns:
                    if 'target' in df.columns:
                        df['high_risk'] = (df['target'] > 0).astype(int)
                    elif 'num' in df.columns:
                        df['high_risk'] = (df['num'] > 0).astype(int)
                    else:
                        # Try to find any column with 0/1 values
                        for col in df.columns:
                            if df[col].nunique() <= 2 and set(df[col].unique()) <= {0, 1, '0', '1'}:
                                df['high_risk'] = df[col].astype(int)
                                break
                
                # Select only the columns we need
                required_cols = ['age', 'gender', 'blood_pressure', 'heart_rate', 'cholesterol', 'high_risk']
                available_cols = [col for col in required_cols if col in df.columns]
                
                if len(available_cols) >= 5:  # Need at least 5 of 6 columns
                    df = df[available_cols]
                    print(f"Successfully loaded dataset with columns: {available_cols}")
                    return df
                
        except Exception as e:
            print(f"Failed to download from {url}: {e}")
            continue
    
    print("Could not download UCI dataset, using synthetic data")
    return None

def create_sample_dataset():
    """Create a sample healthcare dataset for training"""
    np.random.seed(42)
    n_samples = 1000
    
    # Generate synthetic patient data
    ages = np.random.normal(55, 15, n_samples).astype(int)
    ages = np.clip(ages, 18, 90)
    
    genders = np.random.choice(['Male', 'Female'], n_samples)
    
    # Blood pressure (systolic)
    blood_pressures = np.random.normal(130, 20, n_samples)
    blood_pressures = np.clip(blood_pressures, 90, 200)
    
    # Heart rate
    heart_rates = np.random.normal(75, 12, n_samples)
    heart_rates = np.clip(heart_rates, 50, 120)
    
    # Cholesterol
    cholesterols = np.random.normal(200, 40, n_samples)
    cholesterols = np.clip(cholesterols, 120, 350)
    
    # Create risk labels based on features (simplified logic)
    risk_scores = (
        (ages - 18) / 72 * 0.3 +  # Age factor
        (blood_pressures - 90) / 110 * 0.4 +  # BP factor
        (cholesterols - 120) / 230 * 0.3  # Cholesterol factor
    )
    
    # Add some randomness
    risk_scores += np.random.normal(0, 0.1, n_samples)
    
    # Convert to binary classification (high risk vs low risk)
    high_risk = (risk_scores > 0.6).astype(int)
    
    # Create DataFrame
    df = pd.DataFrame({
        'age': ages,
        'gender': genders,
        'blood_pressure': blood_pressures,
        'heart_rate': heart_rates,
        'cholesterol': cholesterols,
        'high_risk': high_risk
    })
    
    return df

def train_model():
    """Train the XGBoost model"""
    print("Attempting to load UCI Heart Disease dataset...")
    df = load_uci_heart_disease()
    
    if df is None:
        print("Creating synthetic dataset...")
        df = create_sample_dataset()
    else:
        print(f"Loaded dataset with {len(df)} samples")
    
    # Save sample dataset
    df.to_csv('sample_dataset.csv', index=False)
    print("Sample dataset saved as 'sample_dataset.csv'")
    
    # Prepare features
    X = df[['age', 'blood_pressure', 'heart_rate', 'cholesterol', 'gender']].copy()
    y = df['high_risk']
    
    # Encode gender
    le = LabelEncoder()
    X['gender_encoded'] = le.fit_transform(X['gender'])
    X = X.drop('gender', axis=1)
    
    # Split data
    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42, stratify=y)
    
    # Train XGBoost model (without scaling - XGBoost handles raw features well)
    print("Training XGBoost model...")
    model = XGBClassifier(
        n_estimators=100,
        max_depth=4,
        learning_rate=0.1,
        random_state=42,
        use_label_encoder=False,
        eval_metric='logloss',
        min_child_weight=3,
        subsample=0.8,
        colsample_bytree=0.8
    )
    
    model.fit(X_train, y_train)
    
    # Evaluate model
    train_score = model.score(X_train, y_train)
    test_score = model.score(X_test, y_test)
    
    print(f"Training accuracy: {train_score:.3f}")
    print(f"Testing accuracy: {test_score:.3f}")
    
    # Save model
    os.makedirs('model', exist_ok=True)
    with open('saved_model.pkl', 'wb') as f:
        pickle.dump(model, f)
    
    print("Model saved as 'saved_model.pkl'")
    
    # Print feature importance
    feature_names = ['age', 'blood_pressure', 'heart_rate', 'cholesterol', 'gender_encoded']
    importance = model.feature_importances_
    
    print("\nFeature Importance:")
    for name, imp in zip(feature_names, importance):
        print(f"{name}: {imp:.3f}")

if __name__ == "__main__":
    train_model()