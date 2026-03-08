import React, { useState } from 'react';

const PredictionResult = ({ prediction, patient }) => {
  const [hoveredFeature, setHoveredFeature] = useState(null);

  if (!prediction) return null;

  const getRiskColor = (riskLevel) => {
    switch (riskLevel) {
      case 'High': return '#dc3545';
      case 'Medium': return '#ffc107';
      case 'Low': return '#28a745';
      default: return '#6c757d';
    }
  };

  const getHealthStatus = (value, type) => {
    switch(type) {
      case 'blood_pressure':
        if (value < 120) return { status: 'Normal', color: '#28a745' };
        if (value < 130) return { status: 'Elevated', color: '#ffc107' };
        if (value < 140) return { status: 'High (Stage 1)', color: '#fd7e14' };
        return { status: 'High (Stage 2)', color: '#dc3545' };
      case 'cholesterol':
        if (value < 200) return { status: 'Desirable', color: '#28a745' };
        if (value < 240) return { status: 'Borderline High', color: '#ffc107' };
        return { status: 'High', color: '#dc3545' };
      case 'heart_rate':
        if (value >= 60 && value <= 100) return { status: 'Normal', color: '#28a745' };
        if (value < 60) return { status: 'Low (Bradycardia)', color: '#ffc107' };
        return { status: 'High (Tachycardia)', color: '#dc3545' };
      case 'age':
        if (value < 40) return { status: 'Young Adult', color: '#28a745' };
        if (value < 60) return { status: 'Middle Age', color: '#17a2b8' };
        return { status: 'Senior', color: '#6c757d' };
      default:
        return { status: 'Unknown', color: '#6c757d' };
    }
  };

  const getFeatureExplanation = (feature, value, patientData) => {
    const isPositive = value > 0;
    const impact = Math.abs(value);
    const impactLevel = impact > 0.1 ? 'significant' : impact > 0.05 ? 'moderate' : 'minor';
    
    const explanations = {
      age: {
        title: '🎂 Age Factor',
        description: `Your age (${patientData?.age} years) ${isPositive ? 'increases' : 'decreases'} your cardiovascular risk.`,
        details: patientData?.age >= 60 
          ? 'Age is a major risk factor. Cardiovascular disease risk increases significantly after 60. Regular screenings and preventive care are crucial.'
          : patientData?.age >= 45
          ? 'Middle age brings increased risk. Focus on maintaining healthy habits and regular check-ups to prevent future complications.'
          : 'Your younger age is protective. This is the ideal time to establish healthy lifestyle habits for long-term cardiovascular health.',
        impact: `${impactLevel.toUpperCase()} impact on risk prediction`
      },
      blood_pressure: {
        title: '💉 Blood Pressure Impact',
        description: `Your blood pressure (${patientData?.blood_pressure} mmHg) ${isPositive ? 'elevates' : 'reduces'} your risk.`,
        details: patientData?.blood_pressure >= 140
          ? 'Hypertension (high blood pressure) damages arteries over time, increasing heart attack and stroke risk. Immediate lifestyle changes and possible medication are needed.'
          : patientData?.blood_pressure >= 130
          ? 'Elevated blood pressure is a warning sign. Without intervention, it can progress to hypertension. Dietary changes and exercise can help.'
          : 'Your blood pressure is in a healthy range, which protects your cardiovascular system. Continue maintaining this through healthy lifestyle choices.',
        impact: `${impactLevel.toUpperCase()} impact on risk prediction`
      },
      heart_rate: {
        title: '❤️ Heart Rate Analysis',
        description: `Your resting heart rate (${patientData?.heart_rate} bpm) ${isPositive ? 'contributes to' : 'helps reduce'} your risk.`,
        details: patientData?.heart_rate > 100
          ? 'Elevated resting heart rate (tachycardia) may indicate poor cardiovascular fitness, stress, or underlying conditions. The heart works harder, increasing wear and tear.'
          : patientData?.heart_rate < 60
          ? 'Low heart rate can be normal for athletes but may indicate issues in others. If you experience dizziness or fatigue, consult a doctor.'
          : 'Your heart rate is in the normal range (60-100 bpm), indicating good cardiovascular fitness and efficient heart function.',
        impact: `${impactLevel.toUpperCase()} impact on risk prediction`
      },
      cholesterol: {
        title: '🧪 Cholesterol Level',
        description: `Your cholesterol (${patientData?.cholesterol} mg/dL) ${isPositive ? 'increases' : 'decreases'} cardiovascular risk.`,
        details: patientData?.cholesterol >= 240
          ? 'High cholesterol leads to plaque buildup in arteries (atherosclerosis), restricting blood flow and increasing heart attack/stroke risk. Diet changes and statins may be needed.'
          : patientData?.cholesterol >= 200
          ? 'Borderline high cholesterol is a warning. Reduce saturated fats, increase fiber, and exercise regularly to prevent progression to high cholesterol.'
          : 'Your cholesterol is at a desirable level, reducing your risk of arterial plaque buildup. Maintain this through a heart-healthy diet and regular exercise.',
        impact: `${impactLevel.toUpperCase()} impact on risk prediction`
      },
      gender: {
        title: '⚧ Gender Factor',
        description: `Gender ${isPositive ? 'increases' : 'decreases'} your cardiovascular risk profile.`,
        details: patientData?.gender === 'Male'
          ? 'Men generally have higher cardiovascular risk at younger ages compared to women. This is partly due to hormonal differences and lifestyle factors. Regular screening is important.'
          : 'Women have some protection from estrogen before menopause, but risk increases significantly after menopause. Post-menopausal women should be especially vigilant about heart health.',
        impact: `${impactLevel.toUpperCase()} impact on risk prediction`
      }
    };

    return explanations[feature] || {
      title: feature.toUpperCase(),
      description: `This feature ${isPositive ? 'increases' : 'decreases'} your risk.`,
      details: 'This factor contributes to the overall risk assessment based on machine learning analysis.',
      impact: `${impactLevel.toUpperCase()} impact`
    };
  };

  const getPersonalizedRecommendations = (riskLevel, patient) => {
    const recommendations = [];
    
    // Risk-based urgent actions
    if (riskLevel === 'High') {
      recommendations.push({
        icon: '🚨',
        priority: 'URGENT',
        title: 'Immediate Medical Consultation',
        description: 'Schedule an appointment with a cardiologist within 48 hours for comprehensive evaluation.',
        color: '#dc3545'
      });
    } else if (riskLevel === 'Medium') {
      recommendations.push({
        icon: '⚕️',
        priority: 'IMPORTANT',
        title: 'Medical Check-up',
        description: 'Schedule a check-up with your primary care physician within 2 weeks.',
        color: '#ffc107'
      });
    }

    // Blood pressure specific recommendations
    if (patient?.blood_pressure >= 140) {
      recommendations.push({
        icon: '💊',
        priority: riskLevel === 'High' ? 'URGENT' : 'IMPORTANT',
        title: 'Blood Pressure Management',
        description: `Your blood pressure (${patient.blood_pressure} mmHg) is in the hypertensive range. Reduce sodium intake to less than 2,300mg/day, avoid processed foods, and consider the DASH diet. Monitor BP daily.`,
        color: '#dc3545'
      });
    } else if (patient?.blood_pressure >= 130) {
      recommendations.push({
        icon: '🧂',
        priority: 'MODERATE',
        title: 'Blood Pressure Control',
        description: `Your blood pressure (${patient.blood_pressure} mmHg) is elevated. Limit salt intake, increase potassium-rich foods (bananas, spinach), and monitor weekly.`,
        color: '#fd7e14'
      });
    }

    // Cholesterol specific recommendations
    if (patient?.cholesterol >= 240) {
      recommendations.push({
        icon: '🥗',
        priority: riskLevel === 'High' ? 'URGENT' : 'IMPORTANT',
        title: 'Cholesterol Reduction Plan',
        description: `Your cholesterol (${patient.cholesterol} mg/dL) is high. Adopt a low-fat diet, increase fiber intake (oats, beans), consume omega-3 fatty acids (salmon, walnuts), and consider statin therapy with your doctor.`,
        color: '#dc3545'
      });
    } else if (patient?.cholesterol >= 200) {
      recommendations.push({
        icon: '🍎',
        priority: 'MODERATE',
        title: 'Cholesterol Management',
        description: `Your cholesterol (${patient.cholesterol} mg/dL) is borderline high. Reduce saturated fats, eat more fruits and vegetables, and include nuts and whole grains in your diet.`,
        color: '#ffc107'
      });
    }

    // Heart rate specific recommendations
    if (patient?.heart_rate > 100) {
      recommendations.push({
        icon: '❤️',
        priority: 'IMPORTANT',
        title: 'Heart Rate Management',
        description: `Your resting heart rate (${patient.heart_rate} bpm) is elevated. Practice deep breathing exercises, reduce caffeine intake, ensure adequate sleep (7-9 hours), and consider stress management techniques.`,
        color: '#fd7e14'
      });
    } else if (patient?.heart_rate < 60 && patient?.heart_rate > 0) {
      recommendations.push({
        icon: '💓',
        priority: 'MODERATE',
        title: 'Heart Rate Monitoring',
        description: `Your resting heart rate (${patient.heart_rate} bpm) is low. If you're not an athlete, consult your doctor. Monitor for dizziness or fatigue.`,
        color: '#17a2b8'
      });
    }

    // Age-based recommendations
    if (patient?.age >= 60) {
      recommendations.push({
        icon: '🏃',
        priority: 'MODERATE',
        title: 'Age-Appropriate Exercise',
        description: 'Engage in low-impact exercises like walking, swimming, or tai chi for 30 minutes daily. Include strength training twice weekly to maintain bone density.',
        color: '#28a745'
      });
    } else if (patient?.age >= 40) {
      recommendations.push({
        icon: '🏋️',
        priority: 'MODERATE',
        title: 'Preventive Exercise Routine',
        description: 'Maintain 150 minutes of moderate aerobic activity weekly. Include strength training and flexibility exercises to prevent age-related decline.',
        color: '#28a745'
      });
    } else {
      recommendations.push({
        icon: '⚡',
        priority: 'MODERATE',
        title: 'Active Lifestyle',
        description: 'Maintain an active lifestyle with varied exercises including cardio, strength training, and flexibility work. Build healthy habits now for long-term benefits.',
        color: '#28a745'
      });
    }

    // General lifestyle recommendations
    recommendations.push({
      icon: '🍽️',
      priority: 'MODERATE',
      title: 'Nutrition Plan',
      description: 'Follow a Mediterranean-style diet rich in vegetables, fruits, whole grains, lean proteins, and healthy fats. Limit red meat, sugar, and processed foods.',
      color: '#17a2b8'
    });

    recommendations.push({
      icon: '😴',
      priority: 'MODERATE',
      title: 'Sleep Hygiene',
      description: 'Aim for 7-9 hours of quality sleep nightly. Maintain consistent sleep schedule, avoid screens before bed, and create a cool, dark sleeping environment.',
      color: '#6c757d'
    });

    recommendations.push({
      icon: '🧘',
      priority: 'MODERATE',
      title: 'Stress Management',
      description: 'Practice stress-reduction techniques: meditation (10-15 min daily), yoga, deep breathing exercises, or mindfulness. Chronic stress significantly impacts cardiovascular health.',
      color: '#6f42c1'
    });

    // Monitoring recommendations
    if (riskLevel === 'High') {
      recommendations.push({
        icon: '📊',
        priority: 'IMPORTANT',
        title: 'Daily Health Monitoring',
        description: 'Track blood pressure, heart rate, and weight daily. Keep a health journal noting symptoms, diet, and activities. Share this data with your healthcare provider.',
        color: '#fd7e14'
      });
    } else if (riskLevel === 'Medium') {
      recommendations.push({
        icon: '📈',
        priority: 'MODERATE',
        title: 'Weekly Health Tracking',
        description: 'Monitor vital signs weekly. Track your progress and note any concerning changes. Schedule follow-up assessments every 3 months.',
        color: '#17a2b8'
      });
    }

    // Smoking/alcohol (general advice)
    recommendations.push({
      icon: '🚭',
      priority: riskLevel === 'High' ? 'URGENT' : 'IMPORTANT',
      title: 'Lifestyle Modifications',
      description: 'If you smoke, seek cessation support immediately. Limit alcohol to moderate levels (1 drink/day for women, 2 for men). Avoid recreational drugs.',
      color: riskLevel === 'High' ? '#dc3545' : '#ffc107'
    });

    return recommendations;
  };

  return (
    <div style={{ maxWidth: '800px', margin: '20px auto', padding: '20px', border: '1px solid #ddd', borderRadius: '8px', backgroundColor: '#fff' }}>
      <h3 style={{ borderBottom: '2px solid #007bff', paddingBottom: '10px' }}>
        Clinical Risk Report for {patient?.name}
      </h3>
      
      {/* Patient Information */}
      <div style={{ backgroundColor: '#f8f9fa', padding: '15px', borderRadius: '8px', marginBottom: '20px' }}>
        <h4 style={{ marginTop: 0 }}>Patient Information</h4>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
          <div><strong>Age:</strong> {patient?.age} years</div>
          <div><strong>Gender:</strong> {patient?.gender}</div>
          <div><strong>Blood Pressure:</strong> {patient?.blood_pressure} mmHg</div>
          <div><strong>Heart Rate:</strong> {patient?.heart_rate} bpm</div>
          <div><strong>Cholesterol:</strong> {patient?.cholesterol} mg/dL</div>
        </div>
      </div>

      {/* Risk Assessment */}
      <div style={{ marginBottom: '20px' }}>
        <h4>Risk Assessment</h4>
        <div style={{ 
          padding: '20px', 
          backgroundColor: getRiskColor(prediction.risk_level), 
          color: 'white', 
          borderRadius: '8px',
          textAlign: 'center'
        }}>
          <div style={{ fontSize: '28px', fontWeight: 'bold' }}>
            {prediction.risk_level} Risk
          </div>
          <div style={{ fontSize: '20px', marginTop: '10px' }}>
            Probability: {(prediction.probability * 100).toFixed(1)}%
          </div>
        </div>
      </div>

      {/* Health Metrics Analysis */}
      <div style={{ marginBottom: '20px' }}>
        <h4>Health Metrics Analysis</h4>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {patient && (
            <>
              <div style={{ 
                padding: '10px', 
                backgroundColor: '#f8f9fa', 
                borderRadius: '4px',
                borderLeft: `4px solid ${getHealthStatus(patient.blood_pressure, 'blood_pressure').color}`
              }}>
                <strong>Blood Pressure:</strong> {patient.blood_pressure} mmHg - 
                <span style={{ color: getHealthStatus(patient.blood_pressure, 'blood_pressure').color, fontWeight: 'bold' }}>
                  {' '}{getHealthStatus(patient.blood_pressure, 'blood_pressure').status}
                </span>
              </div>
              <div style={{ 
                padding: '10px', 
                backgroundColor: '#f8f9fa', 
                borderRadius: '4px',
                borderLeft: `4px solid ${getHealthStatus(patient.cholesterol, 'cholesterol').color}`
              }}>
                <strong>Cholesterol:</strong> {patient.cholesterol} mg/dL - 
                <span style={{ color: getHealthStatus(patient.cholesterol, 'cholesterol').color, fontWeight: 'bold' }}>
                  {' '}{getHealthStatus(patient.cholesterol, 'cholesterol').status}
                </span>
              </div>
              <div style={{ 
                padding: '10px', 
                backgroundColor: '#f8f9fa', 
                borderRadius: '4px',
                borderLeft: `4px solid ${getHealthStatus(patient.heart_rate, 'heart_rate').color}`
              }}>
                <strong>Heart Rate:</strong> {patient.heart_rate} bpm - 
                <span style={{ color: getHealthStatus(patient.heart_rate, 'heart_rate').color, fontWeight: 'bold' }}>
                  {' '}{getHealthStatus(patient.heart_rate, 'heart_rate').status}
                </span>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Top Contributing Factors */}
      <div style={{ marginBottom: '20px' }}>
        <h4>Top Contributing Factors</h4>
        <p style={{ fontSize: '14px', color: '#666' }}>
          These factors have the most significant impact on your risk assessment:
        </p>
        <ul style={{ listStyle: 'none', padding: 0 }}>
          {prediction.top_features?.map((feature, index) => (
            <li key={index} style={{ 
              padding: '10px', 
              margin: '5px 0', 
              backgroundColor: '#e7f3ff', 
              borderRadius: '4px',
              border: '1px solid #007bff',
              display: 'flex',
              alignItems: 'center'
            }}>
              <span style={{ 
                backgroundColor: '#007bff', 
                color: 'white', 
                borderRadius: '50%', 
                width: '24px', 
                height: '24px', 
                display: 'inline-flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                marginRight: '10px',
                fontWeight: 'bold'
              }}>
                {index + 1}
              </span>
              {feature.replace('_', ' ').toUpperCase()}
            </li>
          ))}
        </ul>
      </div>

      {/* Personalized Recommendations */}
      <div style={{ marginBottom: '20px' }}>
        <h4 style={{ marginBottom: '15px', fontSize: '20px' }}>
          💡 Personalized Health Recommendations
        </h4>
        <p style={{ fontSize: '14px', color: '#666', marginBottom: '20px' }}>
          Based on your health metrics and risk assessment, here are tailored recommendations:
        </p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          {getPersonalizedRecommendations(prediction.risk_level, patient).map((rec, index) => (
            <div 
              key={index}
              className="slide-in"
              style={{ 
                animationDelay: `${index * 0.1}s`,
                padding: '20px',
                background: 'white',
                borderRadius: '12px',
                border: `2px solid ${rec.color}`,
                boxShadow: '0 4px 12px rgba(0, 0, 0, 0.08)',
                transition: 'all 0.3s ease',
                cursor: 'pointer'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateX(5px)';
                e.currentTarget.style.boxShadow = '0 6px 20px rgba(0, 0, 0, 0.12)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateX(0)';
                e.currentTarget.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.08)';
              }}
            >
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '15px' }}>
                <div style={{ 
                  fontSize: '32px',
                  flexShrink: 0
                }}>
                  {rec.icon}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
                    <span style={{
                      fontSize: '11px',
                      fontWeight: '700',
                      color: 'white',
                      background: rec.color,
                      padding: '4px 10px',
                      borderRadius: '12px',
                      textTransform: 'uppercase',
                      letterSpacing: '0.5px'
                    }}>
                      {rec.priority}
                    </span>
                    <h5 style={{ 
                      margin: 0,
                      fontSize: '16px',
                      fontWeight: '700',
                      color: '#333'
                    }}>
                      {rec.title}
                    </h5>
                  </div>
                  <p style={{ 
                    margin: 0,
                    fontSize: '14px',
                    color: '#555',
                    lineHeight: '1.6'
                  }}>
                    {rec.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Feature Contributions with Interactive Tooltips */}
      {prediction.shap_values && (
        <div style={{ marginTop: '20px' }}>
          <h4>Feature Contributions (AI Explanation)</h4>
          <div style={{ fontSize: '12px', color: '#666', marginBottom: '10px' }}>
            Positive values increase risk, negative values decrease risk. <strong>Hover over each feature for detailed explanation.</strong>
          </div>
          {Object.entries(prediction.shap_values.shap_values).map(([feature, value]) => {
            const explanation = getFeatureExplanation(feature, value, patient);
            const isHovered = hoveredFeature === feature;
            
            return (
              <div 
                key={feature} 
                style={{ 
                  position: 'relative',
                  display: 'flex', 
                  justifyContent: 'space-between', 
                  padding: '12px',
                  marginBottom: '8px',
                  backgroundColor: isHovered ? '#fff' : '#f8f9fa',
                  borderRadius: '8px',
                  borderLeft: `4px solid ${value > 0 ? '#dc3545' : '#28a745'}`,
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  boxShadow: isHovered ? '0 4px 12px rgba(0, 0, 0, 0.15)' : '0 2px 4px rgba(0, 0, 0, 0.05)',
                  transform: isHovered ? 'translateX(5px)' : 'translateX(0)'
                }}
                onMouseEnter={() => setHoveredFeature(feature)}
                onMouseLeave={() => setHoveredFeature(null)}
              >
                <span style={{ fontWeight: '600', fontSize: '14px' }}>
                  {feature.replace('_', ' ').toUpperCase()}
                </span>
                <span style={{ 
                  color: value > 0 ? '#dc3545' : '#28a745',
                  fontWeight: 'bold',
                  fontSize: '14px'
                }}>
                  {value > 0 ? '+' : ''}{value.toFixed(3)}
                </span>
                
                {/* Tooltip with backdrop */}
                {isHovered && (
                  <>
                    {/* Backdrop */}
                    <div 
                      style={{
                        position: 'fixed',
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        backgroundColor: 'rgba(0, 0, 0, 0.5)',
                        zIndex: 9999,
                        backdropFilter: 'blur(2px)'
                      }}
                      onClick={() => setHoveredFeature(null)}
                    />
                    
                    {/* Tooltip */}
                    <div 
                      className="fade-in"
                      style={{
                        position: 'fixed',
                        left: '50%',
                        top: '50%',
                        transform: 'translate(-50%, -50%)',
                        maxWidth: '500px',
                        width: '90%',
                        padding: '20px',
                        backgroundColor: 'white',
                        borderRadius: '16px',
                        boxShadow: '0 20px 60px rgba(0, 0, 0, 0.3)',
                        zIndex: 10000,
                        border: `3px solid ${value > 0 ? '#dc3545' : '#28a745'}`
                      }}
                    >
                    <div style={{ marginBottom: '10px' }}>
                      <h5 style={{ 
                        margin: '0 0 8px 0', 
                        fontSize: '16px',
                        color: '#333',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px'
                      }}>
                        {explanation.title}
                      </h5>
                      <p style={{ 
                        margin: '0 0 12px 0', 
                        fontSize: '14px',
                        color: '#555',
                        fontWeight: '500'
                      }}>
                        {explanation.description}
                      </p>
                      <p style={{ 
                        margin: '0 0 12px 0', 
                        fontSize: '13px',
                        color: '#666',
                        lineHeight: '1.6',
                        borderLeft: '3px solid #007bff',
                        paddingLeft: '12px'
                      }}>
                        {explanation.details}
                      </p>
                      <div style={{
                        display: 'inline-block',
                        padding: '6px 12px',
                        backgroundColor: value > 0 ? '#ffe6e6' : '#e6ffe6',
                        color: value > 0 ? '#dc3545' : '#28a745',
                        borderRadius: '6px',
                        fontSize: '11px',
                        fontWeight: '700',
                        textTransform: 'uppercase',
                        letterSpacing: '0.5px'
                      }}>
                        {explanation.impact}
                      </div>
                    </div>
                    </div>
                  </>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Disclaimer */}
      <div style={{ marginTop: '20px', padding: '10px', backgroundColor: '#f8f9fa', borderRadius: '4px', fontSize: '12px', color: '#6c757d' }}>
        <strong>Disclaimer:</strong> This is an AI-generated risk assessment and should not replace professional medical advice. 
        Please consult with a qualified healthcare provider for proper diagnosis and treatment.
      </div>
    </div>
  );
};

export default PredictionResult;
