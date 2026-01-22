import React from 'react';

function PlantResult({ result, language }) {
  if (!result.found) {
    return (
      <div className="result-card">
        <div className="not-found">
          <div className="not-found-icon">🌿</div>
          <h2>Plant Not Found</h2>
          <p>{result.message || 'This plant is not in our database.'}</p>
          {result.confidence && (
            <p style={{ marginTop: '10px', fontSize: '14px' }}>
              Confidence: {(result.confidence * 100).toFixed(1)}%
            </p>
          )}
        </div>
      </div>
    );
  }

  const plant = result.plant;
  const confidence = result.confidence;

  // Get translated content based on selected language
  const getTranslatedContent = () => {
    if (language === 'english' || !plant.translations || !plant.translations[language]) {
      return {
        name: plant.name,
        scientificName: plant.scientificName,
        description: plant.description,
        medicinalUses: plant.medicinalUses,
        growingConditions: plant.growingConditions,
        region: plant.region
      };
    }

    const translation = plant.translations[language];
    return {
      name: translation.name || plant.name,
      scientificName: translation.scientificName || plant.scientificName,
      description: translation.description || plant.description,
      medicinalUses: translation.medicinalUses || plant.medicinalUses,
      growingConditions: translation.growingConditions || plant.growingConditions,
      region: translation.region || plant.region
    };
  };

  const content = getTranslatedContent();

  return (
    <div className="result-card">
      <div className="result-header">
        <h2 className="result-title">{content.name}</h2>
        <span className={`confidence-badge ${confidence < 0.7 ? 'confidence-low' : ''}`}>
          {Math.round(confidence * 100)}% Match
        </span>
      </div>

      {plant.images && plant.images.length > 0 && (
        <img 
          src={`${process.env.REACT_APP_API_URL?.replace('/api', '') || 'http://localhost:5000'}${plant.images[0]}`} 
          alt={content.name}
          className="result-image"
          onError={(e) => {
            e.target.style.display = 'none';
          }}
        />
      )}

      <div className="result-section">
        <div className="result-label">Scientific Name</div>
        <div className="result-value"><em>{content.scientificName}</em></div>
      </div>

      <div className="result-section">
        <div className="result-label">Description</div>
        <div className="result-value">{content.description}</div>
      </div>

      <div className="result-section">
        <div className="result-label">Medicinal Uses</div>
        <div className="result-value">{content.medicinalUses}</div>
      </div>

      <div className="result-section">
        <div className="result-label">Growing Conditions</div>
        <div className="result-value">{content.growingConditions}</div>
      </div>

      <div className="result-section">
        <div className="result-label">Region in India</div>
        <div className="result-value">{content.region}</div>
      </div>

      {result.alternatives && result.alternatives.length > 0 && (
        <div className="result-section">
          <div className="result-label">Alternative Matches</div>
          <div className="result-value" style={{ fontSize: '14px', color: '#666' }}>
            {result.alternatives.map((alt, idx) => (
              <div key={idx} style={{ marginTop: '5px' }}>
                Match {idx + 2}: {(alt.confidence * 100).toFixed(1)}% confidence
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default PlantResult;
