import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const ExplanationChart = ({ prediction }) => {
  if (!prediction?.shap_values?.shap_values) return null;

  const chartData = Object.entries(prediction.shap_values.shap_values).map(([feature, value]) => ({
    feature: feature.replace('_', ' ').toUpperCase(),
    value: parseFloat(value.toFixed(3)),
    color: value > 0 ? '#dc3545' : '#28a745'
  }));

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      const data = payload[0];
      return (
        <div style={{ 
          backgroundColor: 'white', 
          padding: '10px', 
          border: '1px solid #ccc',
          borderRadius: '4px'
        }}>
          <p style={{ margin: 0 }}>{`${label}: ${data.value}`}</p>
          <p style={{ margin: 0, fontSize: '12px', color: '#666' }}>
            {data.value > 0 ? 'Increases risk' : 'Decreases risk'}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div style={{ maxWidth: '800px', margin: '20px auto', padding: '20px' }}>
      <h3>Feature Contribution Analysis</h3>
      <div style={{ height: '400px' }}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 60 }}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis 
              dataKey="feature" 
              angle={-45}
              textAnchor="end"
              height={80}
              fontSize={12}
            />
            <YAxis />
            <Tooltip content={<CustomTooltip />} />
            <Bar 
              dataKey="value" 
              fill={(entry) => entry.color}
              name="SHAP Value"
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
      <div style={{ marginTop: '10px', fontSize: '12px', color: '#666' }}>
        <p>SHAP (SHapley Additive exPlanations) values show how each feature contributes to the prediction.</p>
        <p>Red bars increase risk probability, green bars decrease it.</p>
      </div>
    </div>
  );
};

export default ExplanationChart;