import React, { useState, useRef, useEffect } from 'react';
import LanguageSelector from './LanguageSelector';
import CameraCapture from './CameraCapture';
import PlantResult from './PlantResult';
import { identifyPlant } from '../services/api';

function Home() {
  const [language, setLanguage] = useState('english');
  const [capturedImage, setCapturedImage] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleLanguageChange = (newLanguage) => {
    setLanguage(newLanguage);
  };

  const handleImageCapture = async (imageData) => {
    setCapturedImage(imageData);
    setResult(null);
    setError(null);
    setLoading(true);

    try {
      // Process image with TensorFlow.js to extract features
      const features = await processImageForML(imageData);
      
      // Send to backend for identification
      const response = await identifyPlant(features, 0.3);
      setResult(response);
    } catch (err) {
      setError(err.message || 'Failed to identify plant');
      console.error('Identification error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setCapturedImage(null);
    setResult(null);
    setError(null);
  };

  return (
    <div className="App">
      <LanguageSelector language={language} onLanguageChange={handleLanguageChange} />
      
      <div className="camera-container">
        {!capturedImage ? (
          <CameraCapture onCapture={handleImageCapture} />
        ) : (
          <div>
            <div className="camera-preview">
              <img 
                src={capturedImage} 
                alt="Captured leaf" 
                style={{ width: '100%', borderRadius: '12px', marginBottom: '20px' }}
              />
              <div className="camera-controls">
                <button className="btn btn-danger" onClick={handleReset}>
                  Take Another Photo
                </button>
              </div>
            </div>

            {loading && (
              <div className="loading">
                <div className="spinner"></div>
                <p>Identifying plant...</p>
              </div>
            )}

            {error && (
              <div className="result-card">
                <div className="not-found">
                  <p style={{ color: '#f44336' }}>{error}</p>
                </div>
              </div>
            )}

            {result && !loading && (
              <PlantResult result={result} language={language} />
            )}
          </div>
        )}
      </div>
    </div>
  );
}

// Process image for ML model (simplified - in production, use proper TensorFlow.js model)
async function processImageForML(imageData) {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      // Create canvas to process image
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      
      // Resize to standard size for model
      canvas.width = 224;
      canvas.height = 224;
      ctx.drawImage(img, 0, 0, 224, 224);
      
      // Get image data
      const imageData = ctx.getImageData(0, 0, 224, 224);
      const pixels = imageData.data;
      
      // Extract features (simplified - in production, use actual ML model)
      // This is a placeholder that creates a feature vector
      const features = [];
      for (let i = 0; i < 128; i++) {
        // Simple feature extraction (replace with actual model inference)
        let sum = 0;
        for (let j = 0; j < pixels.length; j += 4) {
          sum += pixels[j] * (i + 1) / 1000;
        }
        features.push(Math.sin(sum / 1000));
      }
      
      resolve(features);
    };
    img.src = imageData;
  });
}

export default Home;
