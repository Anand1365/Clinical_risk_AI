import React, { useState } from 'react';
import { patientAPI } from '../api/api';

const PatientForm = ({ onPatientCreated }) => {
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    gender: 'Male',
    blood_pressure: '',
    heart_rate: '',
    cholesterol: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const patientData = {
        ...formData,
        age: parseInt(formData.age),
        blood_pressure: parseFloat(formData.blood_pressure),
        heart_rate: parseFloat(formData.heart_rate),
        cholesterol: parseFloat(formData.cholesterol)
      };

      const response = await patientAPI.createPatient(patientData);
      onPatientCreated(response.data);
      
      // Reset form
      setFormData({
        name: '',
        age: '',
        gender: 'Male',
        blood_pressure: '',
        heart_rate: '',
        cholesterol: ''
      });
    } catch (err) {
      setError('Failed to create patient. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const inputStyle = {
    width: '100%',
    padding: '14px 18px',
    border: '2px solid #e0e0e0',
    borderRadius: '12px',
    fontSize: '16px',
    transition: 'all 0.3s ease',
    background: 'white',
    fontFamily: 'inherit'
  };

  const labelStyle = {
    display: 'block',
    marginBottom: '8px',
    fontWeight: '600',
    color: '#333',
    fontSize: '14px',
    textTransform: 'uppercase',
    letterSpacing: '0.5px'
  };

  return (
    <div className="fade-in" style={{ 
      maxWidth: '600px', 
      margin: '0 auto', 
      padding: '30px',
      background: 'rgba(255, 255, 255, 0.95)',
      borderRadius: '20px',
      boxShadow: '0 20px 60px rgba(0, 0, 0, 0.15)',
      backdropFilter: 'blur(10px)'
    }}>
      <div style={{ textAlign: 'center', marginBottom: '30px' }}>
        <h2 style={{ 
          fontSize: '28px', 
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          marginBottom: '10px'
        }}>
          Patient Information
        </h2>
        <p style={{ color: '#666', fontSize: '14px' }}>
          Enter patient details for risk assessment
        </p>
      </div>

      {error && (
        <div className="slide-in" style={{ 
          color: '#dc3545', 
          backgroundColor: '#ffe6e6',
          padding: '12px 16px',
          borderRadius: '10px',
          marginBottom: '20px',
          border: '1px solid #ffcccc',
          fontSize: '14px'
        }}>
          ⚠️ {error}
        </div>
      )}
      
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        <div className="slide-in" style={{ animationDelay: '0.1s' }}>
          <label style={labelStyle}>👤 Full Name</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            placeholder="Enter patient name"
            style={inputStyle}
            onFocus={(e) => e.target.style.borderColor = '#667eea'}
            onBlur={(e) => e.target.style.borderColor = '#e0e0e0'}
          />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
          <div className="slide-in" style={{ animationDelay: '0.2s' }}>
            <label style={labelStyle}>🎂 Age</label>
            <input
              type="number"
              name="age"
              value={formData.age}
              onChange={handleChange}
              required
              min="1"
              max="120"
              placeholder="Years"
              style={inputStyle}
              onFocus={(e) => e.target.style.borderColor = '#667eea'}
              onBlur={(e) => e.target.style.borderColor = '#e0e0e0'}
            />
          </div>

          <div className="slide-in" style={{ animationDelay: '0.3s' }}>
            <label style={labelStyle}>⚧ Gender</label>
            <select
              name="gender"
              value={formData.gender}
              onChange={handleChange}
              style={{
                ...inputStyle,
                cursor: 'pointer'
              }}
              onFocus={(e) => e.target.style.borderColor = '#667eea'}
              onBlur={(e) => e.target.style.borderColor = '#e0e0e0'}
            >
              <option value="Male">Male</option>
              <option value="Female">Female</option>
            </select>
          </div>
        </div>

        <div className="slide-in" style={{ animationDelay: '0.4s' }}>
          <label style={labelStyle}>💉 Blood Pressure (Systolic)</label>
          <input
            type="number"
            name="blood_pressure"
            value={formData.blood_pressure}
            onChange={handleChange}
            required
            min="80"
            max="250"
            placeholder="mmHg (e.g., 120)"
            style={inputStyle}
            onFocus={(e) => e.target.style.borderColor = '#667eea'}
            onBlur={(e) => e.target.style.borderColor = '#e0e0e0'}
          />
          <small style={{ color: '#666', fontSize: '12px', marginTop: '5px', display: 'block' }}>
            Normal: 90-120 mmHg
          </small>
        </div>

        <div className="slide-in" style={{ animationDelay: '0.5s' }}>
          <label style={labelStyle}>❤️ Heart Rate</label>
          <input
            type="number"
            name="heart_rate"
            value={formData.heart_rate}
            onChange={handleChange}
            required
            min="40"
            max="200"
            placeholder="bpm (e.g., 72)"
            style={inputStyle}
            onFocus={(e) => e.target.style.borderColor = '#667eea'}
            onBlur={(e) => e.target.style.borderColor = '#e0e0e0'}
          />
          <small style={{ color: '#666', fontSize: '12px', marginTop: '5px', display: 'block' }}>
            Normal: 60-100 bpm
          </small>
        </div>

        <div className="slide-in" style={{ animationDelay: '0.6s' }}>
          <label style={labelStyle}>🧪 Cholesterol</label>
          <input
            type="number"
            name="cholesterol"
            value={formData.cholesterol}
            onChange={handleChange}
            required
            min="100"
            max="400"
            placeholder="mg/dL (e.g., 200)"
            style={inputStyle}
            onFocus={(e) => e.target.style.borderColor = '#667eea'}
            onBlur={(e) => e.target.style.borderColor = '#e0e0e0'}
          />
          <small style={{ color: '#666', fontSize: '12px', marginTop: '5px', display: 'block' }}>
            Desirable: Below 200 mg/dL
          </small>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="btn"
          style={{
            padding: '16px',
            background: loading ? '#ccc' : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            color: 'white',
            border: 'none',
            borderRadius: '12px',
            cursor: loading ? 'not-allowed' : 'pointer',
            fontSize: '16px',
            fontWeight: '700',
            textTransform: 'uppercase',
            letterSpacing: '1px',
            marginTop: '10px',
            transition: 'all 0.3s ease',
            boxShadow: loading ? 'none' : '0 8px 20px rgba(102, 126, 234, 0.3)'
          }}
          onMouseEnter={(e) => {
            if (!loading) {
              e.target.style.transform = 'translateY(-2px)';
              e.target.style.boxShadow = '0 12px 30px rgba(102, 126, 234, 0.4)';
            }
          }}
          onMouseLeave={(e) => {
            e.target.style.transform = 'translateY(0)';
            e.target.style.boxShadow = loading ? 'none' : '0 8px 20px rgba(102, 126, 234, 0.3)';
          }}
        >
          {loading ? (
            <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}>
              <div style={{
                border: '3px solid rgba(255,255,255,0.3)',
                borderTop: '3px solid white',
                borderRadius: '50%',
                width: '20px',
                height: '20px',
                animation: 'spin 1s linear infinite'
              }}></div>
              Analyzing...
            </span>
          ) : (
            '🔍 Analyze Risk'
          )}
        </button>
      </form>
    </div>
  );
};

export default PatientForm;