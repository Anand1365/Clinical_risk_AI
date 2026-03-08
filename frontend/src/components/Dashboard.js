import React, { useState } from 'react';
import PatientForm from './PatientForm';
import PredictionResult from './PredictionResult';
import ExplanationChart from './ExplanationChart';
import { predictionAPI } from '../api/api';

const Dashboard = () => {
  const [currentPatient, setCurrentPatient] = useState(null);
  const [prediction, setPrediction] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handlePatientCreated = async (patient) => {
    setCurrentPatient(patient);
    setPrediction(null);
    setError('');
    
    // Automatically predict risk for the new patient
    await handlePredictRisk(patient.id);
  };

  const handlePredictRisk = async (patientId) => {
    setLoading(true);
    setError('');
    
    try {
      const response = await predictionAPI.predictRisk(patientId);
      setPrediction(response.data);
    } catch (err) {
      setError('Failed to predict risk. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
      <header style={{ 
        background: 'rgba(255, 255, 255, 0.1)',
        backdropFilter: 'blur(10px)',
        color: 'white', 
        padding: '30px 20px',
        textAlign: 'center',
        borderBottom: '1px solid rgba(255, 255, 255, 0.2)',
        boxShadow: '0 4px 30px rgba(0, 0, 0, 0.1)'
      }}>
        <h1 style={{ 
          fontSize: '42px', 
          fontWeight: '800',
          marginBottom: '10px',
          textShadow: '2px 2px 4px rgba(0,0,0,0.2)',
          letterSpacing: '-1px'
        }}>
          🏥 Clinical Risk Prediction System
        </h1>
        <p style={{ 
          fontSize: '18px', 
          opacity: 0.95,
          fontWeight: '300',
          letterSpacing: '0.5px'
        }}>
          AI-Powered Healthcare Risk Assessment with Explainable Insights
        </p>
      </header>

      <main style={{ padding: '40px 20px', maxWidth: '1400px', margin: '0 auto' }}>
        {error && (
          <div className="fade-in" style={{ 
            backgroundColor: 'rgba(220, 53, 69, 0.9)', 
            color: 'white', 
            padding: '16px 20px', 
            borderRadius: '12px',
            margin: '0 auto 30px',
            maxWidth: '600px',
            textAlign: 'center',
            boxShadow: '0 8px 20px rgba(220, 53, 69, 0.3)',
            fontWeight: '500'
          }}>
            ⚠️ {error}
          </div>
        )}

        <PatientForm onPatientCreated={handlePatientCreated} />

        {loading && (
          <div className="fade-in" style={{ textAlign: 'center', margin: '40px 0' }}>
            <div style={{
              display: 'inline-block',
              padding: '30px 50px',
              background: 'rgba(255, 255, 255, 0.95)',
              borderRadius: '20px',
              boxShadow: '0 20px 60px rgba(0, 0, 0, 0.15)'
            }}>
              <div style={{
                border: '4px solid #f3f3f3',
                borderTop: '4px solid #667eea',
                borderRadius: '50%',
                width: '60px',
                height: '60px',
                animation: 'spin 1s linear infinite',
                margin: '0 auto 20px'
              }}></div>
              <p style={{ 
                color: '#667eea', 
                fontSize: '18px', 
                fontWeight: '600',
                margin: 0
              }}>
                Analyzing patient data...
              </p>
            </div>
          </div>
        )}

        {currentPatient && !loading && (
          <div style={{ textAlign: 'center', margin: '30px 0' }}>
            <button
              onClick={() => handlePredictRisk(currentPatient.id)}
              disabled={loading}
              className="btn"
              style={{
                padding: '14px 32px',
                background: 'linear-gradient(135deg, #28a745 0%, #20c997 100%)',
                color: 'white',
                border: 'none',
                borderRadius: '12px',
                cursor: loading ? 'not-allowed' : 'pointer',
                fontSize: '16px',
                fontWeight: '700',
                boxShadow: '0 8px 20px rgba(40, 167, 69, 0.3)',
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={(e) => {
                if (!loading) {
                  e.target.style.transform = 'translateY(-2px)';
                  e.target.style.boxShadow = '0 12px 30px rgba(40, 167, 69, 0.4)';
                }
              }}
              onMouseLeave={(e) => {
                e.target.style.transform = 'translateY(0)';
                e.target.style.boxShadow = '0 8px 20px rgba(40, 167, 69, 0.3)';
              }}
            >
              {loading ? '🔄 Predicting...' : '🔄 Predict Risk Again'}
            </button>
          </div>
        )}

        {prediction && (
          <div className="fade-in">
            <PredictionResult prediction={prediction} patient={currentPatient} />
            <ExplanationChart prediction={prediction} />
          </div>
        )}
      </main>

      <footer style={{ 
        background: 'rgba(0, 0, 0, 0.2)',
        backdropFilter: 'blur(10px)',
        color: 'white', 
        textAlign: 'center', 
        padding: '30px 20px',
        marginTop: '60px',
        borderTop: '1px solid rgba(255, 255, 255, 0.1)'
      }}>
        <p style={{ fontSize: '16px', marginBottom: '10px', fontWeight: '500' }}>
          Clinical Risk AI System
        </p>
        <p style={{ fontSize: '14px', opacity: 0.8 }}>
          Powered by XGBoost Machine Learning & Explainable AI
        </p>
        <p style={{ fontSize: '12px', opacity: 0.6, marginTop: '10px' }}>
          © 2026 Healthcare AI Solutions
        </p>
      </footer>
    </div>
  );
};

export default Dashboard;