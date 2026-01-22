import React, { useState, useEffect } from 'react';
import { createPlant, updatePlant } from '../services/api';

const languages = ['tamil', 'telugu', 'hindi', 'kannada', 'malayalam', 'bengali', 'marathi'];
const languageNames = {
  tamil: 'Tamil',
  telugu: 'Telugu',
  hindi: 'Hindi',
  kannada: 'Kannada',
  malayalam: 'Malayalam',
  bengali: 'Bengali',
  marathi: 'Marathi'
};

function PlantForm({ plant, onSubmit, onCancel }) {
  const [formData, setFormData] = useState({
    name: '',
    scientificName: '',
    description: '',
    medicinalUses: '',
    growingConditions: '',
    region: ''
  });

  const [translations, setTranslations] = useState({});
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (plant) {
      setFormData({
        name: plant.name || '',
        scientificName: plant.scientificName || '',
        description: plant.description || '',
        medicinalUses: plant.medicinalUses || '',
        growingConditions: plant.growingConditions || '',
        region: plant.region || ''
      });
      setTranslations(plant.translations || {});
    }
  }, [plant]);

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleTranslationChange = (lang, field, value) => {
    setTranslations({
      ...translations,
      [lang]: {
        ...translations[lang],
        [field]: value
      }
    });
  };

  const handleImageChange = (e) => {
    setImages(Array.from(e.target.files));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const formDataToSend = new FormData();
      
      // Add English data
      Object.keys(formData).forEach(key => {
        formDataToSend.append(key, formData[key]);
      });

      // Add translations
      formDataToSend.append('translations', JSON.stringify(translations));

      // Add images
      images.forEach(image => {
        formDataToSend.append('images', image);
      });

      if (plant) {
        await updatePlant(plant._id, formDataToSend);
      } else {
        await createPlant(formDataToSend);
      }

      onSubmit();
    } catch (err) {
      setError(err.response?.data?.message || 'Error saving plant');
      console.error('Error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ background: 'white', padding: '30px', borderRadius: '12px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' }}>
      <h2 style={{ marginBottom: '30px', color: '#333' }}>
        {plant ? 'Edit Plant' : 'Add New Plant'}
      </h2>

      {error && (
        <div style={{ color: '#f44336', marginBottom: '20px', padding: '10px', background: '#ffebee', borderRadius: '6px' }}>
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <h3 style={{ marginBottom: '15px', color: '#666' }}>English (Base Language)</h3>
        
        <div className="form-group">
          <label>Plant Name *</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleInputChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Scientific Name *</label>
          <input
            type="text"
            name="scientificName"
            value={formData.scientificName}
            onChange={handleInputChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Description *</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleInputChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Medicinal Uses *</label>
          <textarea
            name="medicinalUses"
            value={formData.medicinalUses}
            onChange={handleInputChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Growing Conditions *</label>
          <textarea
            name="growingConditions"
            value={formData.growingConditions}
            onChange={handleInputChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Region in India *</label>
          <input
            type="text"
            name="region"
            value={formData.region}
            onChange={handleInputChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Leaf Images *</label>
          <input
            type="file"
            accept="image/*"
            multiple
            onChange={handleImageChange}
            required={!plant}
          />
          {images.length > 0 && (
            <div style={{ marginTop: '10px', fontSize: '14px', color: '#666' }}>
              {images.length} file(s) selected
            </div>
          )}
        </div>

        <h3 style={{ marginTop: '30px', marginBottom: '15px', color: '#666' }}>
          Translations (Optional)
        </h3>

        {languages.map(lang => (
          <div key={lang} style={{ marginBottom: '25px', padding: '15px', background: '#f9f9f9', borderRadius: '8px' }}>
            <h4 style={{ marginBottom: '15px', color: '#333' }}>{languageNames[lang]}</h4>
            
            <div className="form-group">
              <label>Name</label>
              <input
                type="text"
                value={translations[lang]?.name || ''}
                onChange={(e) => handleTranslationChange(lang, 'name', e.target.value)}
              />
            </div>

            <div className="form-group">
              <label>Scientific Name</label>
              <input
                type="text"
                value={translations[lang]?.scientificName || ''}
                onChange={(e) => handleTranslationChange(lang, 'scientificName', e.target.value)}
              />
            </div>

            <div className="form-group">
              <label>Description</label>
              <textarea
                value={translations[lang]?.description || ''}
                onChange={(e) => handleTranslationChange(lang, 'description', e.target.value)}
              />
            </div>

            <div className="form-group">
              <label>Medicinal Uses</label>
              <textarea
                value={translations[lang]?.medicinalUses || ''}
                onChange={(e) => handleTranslationChange(lang, 'medicinalUses', e.target.value)}
              />
            </div>

            <div className="form-group">
              <label>Growing Conditions</label>
              <textarea
                value={translations[lang]?.growingConditions || ''}
                onChange={(e) => handleTranslationChange(lang, 'growingConditions', e.target.value)}
              />
            </div>

            <div className="form-group">
              <label>Region</label>
              <input
                type="text"
                value={translations[lang]?.region || ''}
                onChange={(e) => handleTranslationChange(lang, 'region', e.target.value)}
              />
            </div>
          </div>
        ))}

        <div style={{ display: 'flex', gap: '10px', marginTop: '30px' }}>
          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? 'Saving...' : (plant ? 'Update Plant' : 'Create Plant')}
          </button>
          <button type="button" className="btn btn-secondary" onClick={onCancel}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}

export default PlantForm;
