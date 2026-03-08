import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import PredictionPage from './pages/PredictionPage';

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/prediction" element={<PredictionPage />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;