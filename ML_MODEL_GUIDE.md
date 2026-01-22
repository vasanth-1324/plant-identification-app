# ML Model Integration Guide

## Current Implementation

The current implementation uses a simplified feature extraction method for demonstration purposes. For production use, you'll need to integrate a proper machine learning model.

## Option 1: TensorFlow.js Model (Recommended)

### Training a Custom Model

1. **Collect Training Data**
   - Gather leaf images for each plant in your database
   - Ensure good quality, consistent lighting
   - Recommended: 50-100 images per plant

2. **Train Model Using TensorFlow**
   ```python
   # Example using TensorFlow/Keras
   import tensorflow as tf
   from tensorflow import keras
   
   # Load and preprocess images
   # Create model (MobileNetV2 or custom CNN)
   # Train model
   # Convert to TensorFlow.js format
   ```

3. **Convert to TensorFlow.js**
   ```bash
   tensorflowjs_converter --input_format keras model.h5 ./tfjs_model/
   ```

4. **Integrate in React App**
   - Place model files in `client/public/models/`
   - Update `processImageForML` in `client/src/components/Home.js`
   - Use `@tensorflow/tfjs` to load and run inference

### Example Integration

```javascript
import * as tf from '@tensorflow/tfjs';

let model = null;

async function loadModel() {
  model = await tf.loadLayersModel('/models/plant-model.json');
}

async function processImageForML(imageData) {
  if (!model) await loadModel();
  
  const img = new Image();
  img.src = imageData;
  
  await new Promise(resolve => {
    img.onload = resolve;
  });
  
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  canvas.width = 224;
  canvas.height = 224;
  ctx.drawImage(img, 0, 0, 224, 224);
  
  const imageData = ctx.getImageData(0, 0, 224, 224);
  const tensor = tf.browser.fromPixels(imageData)
    .resizeNearestNeighbor([224, 224])
    .expandDims(0)
    .div(255.0);
  
  const prediction = await model.predict(tensor).data();
  return Array.from(prediction);
}
```

## Option 2: Feature Extraction + Matching

Instead of classification, extract features and match against database:

1. **Use Pre-trained Feature Extractor**
   - MobileNet, ResNet, or similar
   - Extract feature vectors (embeddings)
   - Store in database with plant records

2. **Matching Algorithm**
   - Calculate cosine similarity
   - Return top matches with confidence scores
   - Threshold for "not found"

### Example Feature Extraction

```javascript
import * as mobilenet from '@tensorflow-models/mobilenet';

let net = null;

async function loadFeatureExtractor() {
  net = await mobilenet.load();
}

async function extractFeatures(imageData) {
  if (!net) await loadFeatureExtractor();
  
  const img = new Image();
  img.src = imageData;
  
  const embedding = await net.infer(img, true);
  return Array.from(embedding);
}
```

## Option 3: Server-Side Processing

For better performance, process images on the server:

1. **Upload Image to Server**
   ```javascript
   const formData = new FormData();
   formData.append('image', imageBlob);
   const response = await fetch('/api/plants/identify-image', {
     method: 'POST',
     body: formData
   });
   ```

2. **Server-Side Processing**
   - Use TensorFlow.js Node.js or Python
   - Process image
   - Match against database
   - Return results

## Database Feature Storage

When adding plants via admin panel, extract and store features:

```javascript
// In admin route when creating/updating plant
const features = await extractFeaturesFromImage(imagePath);
plant.features = features;
await plant.save();
```

## Improving Accuracy

1. **Better Training Data**
   - More images per plant
   - Various angles, lighting conditions
   - Different leaf stages

2. **Data Augmentation**
   - Rotation, flipping, brightness adjustment
   - Helps model generalize better

3. **Fine-tuning**
   - Use transfer learning
   - Fine-tune pre-trained models on your dataset

4. **Ensemble Methods**
   - Combine multiple models
   - Average predictions for better accuracy

## Recommended Approach

For this application, I recommend:

1. **Start with MobileNet Feature Extraction**
   - Fast, lightweight
   - Good for mobile devices
   - Easy to implement

2. **Store Features in Database**
   - Extract features when uploading plants
   - Match using cosine similarity

3. **Gradually Improve**
   - Collect more data
   - Train custom model
   - Replace feature extraction with classification

## Resources

- [TensorFlow.js Documentation](https://www.tensorflow.org/js)
- [MobileNet Model](https://github.com/tensorflow/tfjs-models/tree/master/mobilenet)
- [Image Classification Tutorial](https://www.tensorflow.org/js/tutorials/transfer/image_classification)
