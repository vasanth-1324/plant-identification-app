const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const { body, validationResult } = require('express-validator');
const Plant = require('../models/Plant');
const { adminAuth } = require('../middleware/auth');

const router = express.Router();

// Ensure uploads directory exists
const uploadsDir = path.join(__dirname, '../uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

// Configure multer for image uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadsDir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, 'plant-' + uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({
  storage: storage,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB
  fileFilter: (req, file, cb) => {
    const allowedTypes = /jpeg|jpg|png|gif|webp/;
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = allowedTypes.test(file.mimetype);
    
    if (mimetype && extname) {
      return cb(null, true);
    } else {
      cb(new Error('Only image files are allowed'));
    }
  }
});

// Get all plants (admin view)
router.get('/plants', adminAuth, async (req, res) => {
  try {
    const plants = await Plant.find().sort({ createdAt: -1 });
    res.json(plants);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Create new plant
router.post('/plants', adminAuth, upload.array('images', 10), [
  body('name').trim().notEmpty(),
  body('scientificName').trim().notEmpty(),
  body('description').trim().notEmpty(),
  body('medicinalUses').trim().notEmpty(),
  body('growingConditions').trim().notEmpty(),
  body('region').trim().notEmpty()
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const {
      name,
      scientificName,
      description,
      medicinalUses,
      growingConditions,
      region,
      translations
    } = req.body;

    const imagePaths = req.files ? req.files.map(file => `/uploads/${file.filename}`) : [];

    let translationsObj = {};
    if (translations) {
      try {
        translationsObj = typeof translations === 'string' ? JSON.parse(translations) : translations;
      } catch (e) {
        return res.status(400).json({ message: 'Invalid translations format' });
      }
    }

    const plant = new Plant({
      name,
      scientificName,
      description,
      medicinalUses,
      growingConditions,
      region,
      translations: translationsObj,
      images: imagePaths,
      features: [] // Will be populated by ML model processing
    });

    await plant.save();
    res.status(201).json(plant);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Update plant
router.put('/plants/:id', adminAuth, upload.array('images', 10), async (req, res) => {
  try {
    const plant = await Plant.findById(req.params.id);
    if (!plant) {
      return res.status(404).json({ message: 'Plant not found' });
    }

    const {
      name,
      scientificName,
      description,
      medicinalUses,
      growingConditions,
      region,
      translations
    } = req.body;

    if (name) plant.name = name;
    if (scientificName) plant.scientificName = scientificName;
    if (description) plant.description = description;
    if (medicinalUses) plant.medicinalUses = medicinalUses;
    if (growingConditions) plant.growingConditions = growingConditions;
    if (region) plant.region = region;

    if (translations) {
      try {
        plant.translations = typeof translations === 'string' ? JSON.parse(translations) : translations;
      } catch (e) {
        return res.status(400).json({ message: 'Invalid translations format' });
      }
    }

    if (req.files && req.files.length > 0) {
      const newImagePaths = req.files.map(file => `/uploads/${file.filename}`);
      plant.images = [...plant.images, ...newImagePaths];
    }

    plant.updatedAt = Date.now();
    await plant.save();

    res.json(plant);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Delete plant
router.delete('/plants/:id', adminAuth, async (req, res) => {
  try {
    const plant = await Plant.findById(req.params.id);
    if (!plant) {
      return res.status(404).json({ message: 'Plant not found' });
    }

    // Delete associated images
    plant.images.forEach(imagePath => {
      const fullPath = path.join(__dirname, '../', imagePath);
      if (fs.existsSync(fullPath)) {
        fs.unlinkSync(fullPath);
      }
    });

    await plant.deleteOne();
    res.json({ message: 'Plant deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;
