const mongoose = require('mongoose');

const translationSchema = new mongoose.Schema({
  name: String,
  scientificName: String,
  description: String,
  medicinalUses: String,
  growingConditions: String,
  region: String
});

const plantSchema = new mongoose.Schema({
  // English is the default/base language
  name: {
    type: String,
    required: true,
    index: true
  },
  scientificName: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  medicinalUses: {
    type: String,
    required: true
  },
  growingConditions: {
    type: String,
    required: true
  },
  region: {
    type: String,
    required: true
  },
  // Translations for other languages
  translations: {
    tamil: translationSchema,
    telugu: translationSchema,
    hindi: translationSchema,
    kannada: translationSchema,
    malayalam: translationSchema,
    bengali: translationSchema,
    marathi: translationSchema
  },
  // Image paths
  images: [{
    type: String,
    required: true
  }],
  // ML model features/embeddings (for matching)
  features: [{
    type: Number
  }],
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

plantSchema.index({ name: 'text', scientificName: 'text' });

module.exports = mongoose.model('Plant', plantSchema);
