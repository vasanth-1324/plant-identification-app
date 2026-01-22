const express = require('express');
const Plant = require('../models/Plant');

const router = express.Router();

// Get all plants
router.get('/', async (req, res) => {
  try {
    const plants = await Plant.find().select('-features');
    res.json(plants);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get plant by ID
router.get('/:id', async (req, res) => {
  try {
    const plant = await Plant.findById(req.params.id).select('-features');
    if (!plant) {
      return res.status(404).json({ message: 'Plant not found' });
    }
    res.json(plant);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Search plants by name
router.get('/search/:query', async (req, res) => {
  try {
    const query = req.params.query;
    const plants = await Plant.find({
      $or: [
        { name: { $regex: query, $options: 'i' } },
        { scientificName: { $regex: query, $options: 'i' } }
      ]
    }).select('-features').limit(20);
    res.json(plants);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Identify plant (simplified - in production, use ML model)
router.post('/identify', async (req, res) => {
  try {
    // This is a placeholder - in production, you'd:
    // 1. Process the image with TensorFlow.js on client
    // 2. Extract features/embeddings
    // 3. Send features to server
    // 4. Match against database using cosine similarity or similar
    // 5. Return best matches with confidence scores

    const { features, confidence } = req.body;

    if (!features || features.length === 0) {
      return res.status(400).json({ message: 'Features required' });
    }

    // Simple matching (in production, use proper ML matching)
    const plants = await Plant.find();
    
    // Calculate similarity (simplified - use proper distance metric in production)
    const matches = plants.map(plant => {
      if (!plant.features || plant.features.length === 0) return null;
      
      // Simple cosine similarity (simplified)
      const dotProduct = features.reduce((sum, val, i) => sum + val * (plant.features[i] || 0), 0);
      const magnitudeA = Math.sqrt(features.reduce((sum, val) => sum + val * val, 0));
      const magnitudeB = Math.sqrt(plant.features.reduce((sum, val) => sum + val * val, 0));
      const similarity = magnitudeA && magnitudeB ? dotProduct / (magnitudeA * magnitudeB) : 0;
      
      return {
        plant: plant._id,
        confidence: Math.max(0, Math.min(1, similarity))
      };
    }).filter(m => m !== null).sort((a, b) => b.confidence - a.confidence);

    if (matches.length === 0 || matches[0].confidence < (confidence || 0.3)) {
      return res.json({ 
        found: false, 
        message: 'Plant not found in database',
        confidence: matches[0]?.confidence || 0
      });
    }

    const bestMatch = await Plant.findById(matches[0].plant).select('-features');
    res.json({
      found: true,
      plant: bestMatch,
      confidence: matches[0].confidence,
      alternatives: matches.slice(1, 4).map(m => ({
        plantId: m.plant,
        confidence: m.confidence
      }))
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;
