# Plant Identification Web Application

A responsive web application that allows users to scan leaves using their device camera and identify plants using a custom database. Features multi-language support for 7 Indian languages and includes an admin panel for managing plant data.

## Features

- 📸 **Camera Access**: Use device camera (mobile & desktop) to capture leaf images
- 🌿 **Plant Identification**: ML-based plant identification with confidence scoring
- 🌍 **Multi-language Support**: Support for 7 Indian languages (English, Tamil, Telugu, Hindi, Kannada, Malayalam, Bengali, Marathi)
- 🔐 **Admin Panel**: Secure admin interface for uploading and managing plant data
- 📱 **PWA Ready**: Progressive Web App with offline support
- 🎨 **Mobile-First Design**: Responsive, agriculture-friendly UI

## Tech Stack

- **Frontend**: React, HTML5 Camera API, TensorFlow.js
- **Backend**: Node.js, Express
- **Database**: MongoDB
- **Image Processing**: TensorFlow.js (client-side)

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas)
- npm or yarn

## Installation

### 1. Clone and Install Dependencies

```bash
# Install root dependencies
npm install

# Install all dependencies (root, server, and client)
npm run install-all
```

### 2. Set Up Environment Variables

Create a `.env` file in the `server` directory:

```bash
cd server
cp .env.example .env
```

Edit `server/.env`:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/plantidentifier
JWT_SECRET=your-secret-key-change-this-in-production
NODE_ENV=development
```

### 3. Start MongoDB

Make sure MongoDB is running on your system:

```bash
# On Windows
mongod

# On macOS/Linux
sudo systemctl start mongod
# or
mongod
```

### 4. Create Initial Admin User

You can create an admin user by making a POST request to `/api/auth/register`:

```bash
curl -X POST http://localhost:5000/api/auth/register -H "Content-Type: application/json" -d "{\"username\":\"admin\",\"password\":\"admin123\",\"role\":\"admin\"}"
```

Or use the registration endpoint through your API client (Postman, etc.).

### 5. Run the Application

#### Development Mode (runs both server and client):

```bash
npm run dev
```

This will start:
- Backend server on `http://localhost:5000`
- React frontend on `http://localhost:3000`

#### Or run separately:

**Terminal 1 - Backend:**
```bash
cd server
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd client
npm start
```

## Usage

### User Interface

1. Open `http://localhost:3000` in your browser
2. Allow camera access when prompted
3. Capture a photo of a leaf
4. View plant identification results
5. Switch languages using the language selector

### Admin Panel

1. Navigate to `http://localhost:3000/admin`
2. Login with admin credentials
3. Add new plants with:
   - English base information
   - Translations in multiple languages
   - Leaf images
4. Edit or delete existing plants

## Project Structure

```
plant-identifier-app/
├── client/                 # React frontend
│   ├── public/
│   ├── src/
│   │   ├── components/     # React components
│   │   ├── services/       # API services
│   │   └── App.js
│   └── package.json
├── server/                 # Node.js backend
│   ├── models/            # MongoDB models
│   ├── routes/            # API routes
│   ├── middleware/        # Auth middleware
│   ├── uploads/           # Uploaded images
│   └── index.js
├── package.json
└── README.md
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login
- `GET /api/auth/verify` - Verify token

### Plants (Public)
- `GET /api/plants` - Get all plants
- `GET /api/plants/:id` - Get plant by ID
- `GET /api/plants/search/:query` - Search plants
- `POST /api/plants/identify` - Identify plant from features

### Admin (Protected)
- `GET /api/admin/plants` - Get all plants (admin)
- `POST /api/admin/plants` - Create new plant
- `PUT /api/admin/plants/:id` - Update plant
- `DELETE /api/admin/plants/:id` - Delete plant

## Plant Data Structure

```json
{
  "name": "Tulsi",
  "scientificName": "Ocimum tenuiflorum",
  "description": "Sacred basil...",
  "medicinalUses": "Used for...",
  "growingConditions": "Requires...",
  "region": "Throughout India",
  "translations": {
    "tamil": {
      "name": "துளசி",
      "scientificName": "Ocimum tenuiflorum",
      "description": "...",
      "medicinalUses": "...",
      "growingConditions": "...",
      "region": "..."
    }
  },
  "images": ["/uploads/plant-123.jpg"]
}
```

## ML Model Integration

The current implementation uses a simplified feature extraction method. To improve accuracy:

1. Train a custom TensorFlow.js model for plant identification
2. Replace the `processImageForML` function in `client/src/components/Home.js`
3. Update the feature extraction to use the trained model
4. Improve the matching algorithm in `server/routes/plants.js`

## PWA Configuration

The app is configured as a PWA. To enable full offline support:

1. Build the React app: `cd client && npm run build`
2. Serve the build folder
3. The service worker will cache assets for offline use

## Production Deployment

For detailed step-by-step deployment instructions, see **[DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md)**

Quick overview:
1. Set `NODE_ENV=production` in server `.env`
2. Build React app: `cd client && npm run build`
3. Deploy to Heroku, AWS, Vercel, or DigitalOcean
4. Set up MongoDB Atlas (free tier available)
5. Configure HTTPS (required for camera access)
6. Set environment variables securely

**Recommended for beginners:** Heroku + MongoDB Atlas (see DEPLOYMENT_GUIDE.md for complete instructions)

## Security Notes

- Change `JWT_SECRET` in production
- Use HTTPS in production
- Implement rate limiting
- Validate and sanitize all inputs
- Secure file uploads (validate file types and sizes)

## Troubleshooting

### Camera not working
- Ensure HTTPS or localhost (required for getUserMedia)
- Check browser permissions
- Try different browsers

### MongoDB connection error
- Verify MongoDB is running
- Check connection string in `.env`
- Ensure MongoDB port (27017) is accessible

### Image upload fails
- Check `server/uploads` directory exists
- Verify file size limits
- Check file permissions

## License

MIT

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.
