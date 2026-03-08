import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div style={{ 
      minHeight: '100vh', 
      display: 'flex', 
      flexDirection: 'column', 
      justifyContent: 'center', 
      alignItems: 'center',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      padding: '20px',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Animated background circles */}
      <div style={{
        position: 'absolute',
        width: '500px',
        height: '500px',
        background: 'rgba(255, 255, 255, 0.1)',
        borderRadius: '50%',
        top: '-200px',
        right: '-200px',
        animation: 'pulse 4s ease-in-out infinite'
      }}></div>
      <div style={{
        position: 'absolute',
        width: '400px',
        height: '400px',
        background: 'rgba(255, 255, 255, 0.1)',
        borderRadius: '50%',
        bottom: '-150px',
        left: '-150px',
        animation: 'pulse 5s ease-in-out infinite'
      }}></div>

      <div className="fade-in" style={{ 
        textAlign: 'center', 
        maxWidth: '800px', 
        padding: '40px',
        background: 'rgba(255, 255, 255, 0.95)',
        borderRadius: '30px',
        boxShadow: '0 30px 80px rgba(0, 0, 0, 0.2)',
        backdropFilter: 'blur(10px)',
        position: 'relative',
        zIndex: 1
      }}>
        <div style={{ marginBottom: '30px' }}>
          <div style={{ 
            fontSize: '80px', 
            marginBottom: '20px',
            animation: 'pulse 2s ease-in-out infinite'
          }}>
            🏥
          </div>
          <h1 style={{ 
            fontSize: '48px', 
            marginBottom: '20px', 
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            fontWeight: '800',
            letterSpacing: '-1px'
          }}>
            Clinical Risk AI
          </h1>
          <p style={{ 
            fontSize: '20px', 
            marginBottom: '30px', 
            color: '#666',
            lineHeight: '1.6',
            fontWeight: '400'
          }}>
            Explainable AI Framework for Clinical Risk Prediction in Healthcare
          </p>
        </div>
        
        <div style={{ 
          marginBottom: '40px',
          padding: '30px',
          background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(118, 75, 162, 0.1) 100%)',
          borderRadius: '20px',
          border: '2px solid rgba(102, 126, 234, 0.2)'
        }}>
          <h3 style={{ 
            marginBottom: '20px', 
            color: '#333',
            fontSize: '22px',
            fontWeight: '700'
          }}>
            ✨ Key Features
          </h3>
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '20px',
            textAlign: 'left'
          }}>
            <div className="slide-in" style={{ animationDelay: '0.1s' }}>
              <div style={{ fontSize: '32px', marginBottom: '10px' }}>👤</div>
              <strong style={{ color: '#667eea' }}>Patient Management</strong>
              <p style={{ fontSize: '14px', color: '#666', margin: '5px 0 0 0' }}>
                Comprehensive patient data tracking
              </p>
            </div>
            <div className="slide-in" style={{ animationDelay: '0.2s' }}>
              <div style={{ fontSize: '32px', marginBottom: '10px' }}>🤖</div>
              <strong style={{ color: '#667eea' }}>ML-Powered Prediction</strong>
              <p style={{ fontSize: '14px', color: '#666', margin: '5px 0 0 0' }}>
                Advanced XGBoost algorithms
              </p>
            </div>
            <div className="slide-in" style={{ animationDelay: '0.3s' }}>
              <div style={{ fontSize: '32px', marginBottom: '10px' }}>📊</div>
              <strong style={{ color: '#667eea' }}>Explainable AI</strong>
              <p style={{ fontSize: '14px', color: '#666', margin: '5px 0 0 0' }}>
                Transparent feature analysis
              </p>
            </div>
            <div className="slide-in" style={{ animationDelay: '0.4s' }}>
              <div style={{ fontSize: '32px', marginBottom: '10px' }}>📈</div>
              <strong style={{ color: '#667eea' }}>Visual Insights</strong>
              <p style={{ fontSize: '14px', color: '#666', margin: '5px 0 0 0' }}>
                Interactive charts & reports
              </p>
            </div>
            <div className="slide-in" style={{ animationDelay: '0.5s' }}>
              <div style={{ fontSize: '32px', marginBottom: '10px' }}>📝</div>
              <strong style={{ color: '#667eea' }}>History Tracking</strong>
              <p style={{ fontSize: '14px', color: '#666', margin: '5px 0 0 0' }}>
                Complete prediction records
              </p>
            </div>
            <div className="slide-in" style={{ animationDelay: '0.6s' }}>
              <div style={{ fontSize: '32px', marginBottom: '10px' }}>💡</div>
              <strong style={{ color: '#667eea' }}>Smart Recommendations</strong>
              <p style={{ fontSize: '14px', color: '#666', margin: '5px 0 0 0' }}>
                Personalized health advice
              </p>
            </div>
          </div>
        </div>

        <Link 
          to="/prediction" 
          className="btn"
          style={{
            display: 'inline-block',
            padding: '18px 48px',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            color: 'white',
            textDecoration: 'none',
            borderRadius: '15px',
            fontSize: '18px',
            fontWeight: '700',
            textTransform: 'uppercase',
            letterSpacing: '1px',
            boxShadow: '0 10px 30px rgba(102, 126, 234, 0.4)',
            transition: 'all 0.3s ease',
            border: 'none'
          }}
          onMouseEnter={(e) => {
            e.target.style.transform = 'translateY(-3px)';
            e.target.style.boxShadow = '0 15px 40px rgba(102, 126, 234, 0.5)';
          }}
          onMouseLeave={(e) => {
            e.target.style.transform = 'translateY(0)';
            e.target.style.boxShadow = '0 10px 30px rgba(102, 126, 234, 0.4)';
          }}
        >
          🚀 Start Risk Assessment
        </Link>

        <div style={{ 
          marginTop: '40px', 
          padding: '20px',
          background: 'rgba(255, 243, 205, 0.5)',
          borderRadius: '12px',
          border: '1px solid rgba(255, 193, 7, 0.3)'
        }}>
          <p style={{ 
            fontSize: '13px', 
            color: '#856404',
            margin: 0,
            lineHeight: '1.6'
          }}>
            <strong>⚕️ Medical Disclaimer:</strong> This AI system is designed for educational and research purposes. 
            Always consult qualified healthcare professionals for medical advice and diagnosis.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Home;