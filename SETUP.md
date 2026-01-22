# Quick Setup Guide

## Step-by-Step Installation

### 1. Install Dependencies

```bash
# Install all dependencies
npm run install-all
```

Or manually:
```bash
npm install
cd server && npm install
cd ../client && npm install
```

### 2. Configure Environment

Create `server/.env` file:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/plantidentifier
JWT_SECRET=change-this-to-a-random-secret-key
NODE_ENV=development
```

### 3. Start MongoDB

**Windows:**
```bash
# If MongoDB is installed as a service, it should start automatically
# Or run manually:
"C:\Program Files\MongoDB\Server\6.0\bin\mongod.exe"
```

**macOS (with Homebrew):**
```bash
brew services start mongodb-community
```

**Linux:**
```bash
sudo systemctl start mongod
```

### 4. Create Admin User

After starting the server, create an admin user:

**Using curl:**
```bash
curl -X POST http://localhost:5000/api/auth/register -H "Content-Type: application/json" -d "{\"username\":\"admin\",\"password\":\"admin123\",\"role\":\"admin\"}"
```

**Using Postman or similar:**
- Method: POST
- URL: `http://localhost:5000/api/auth/register`
- Body (JSON):
```json
{
  "username": "admin",
  "password": "admin123",
  "role": "admin"
}
```

### 5. Run the Application

**Development (both server and client):**
```bash
npm run dev
```

**Or separately:**

Terminal 1:
```bash
cd server
npm run dev
```

Terminal 2:
```bash
cd client
npm start
```

### 6. Access the Application

- **User Interface**: http://localhost:3000
- **Admin Panel**: http://localhost:3000/admin
- **API**: http://localhost:5000/api

## First Steps After Setup

1. **Login to Admin Panel**
   - Go to http://localhost:3000/admin
   - Login with the credentials you created

2. **Add Your First Plant**
   - Click "Add New Plant"
   - Fill in English information
   - Add translations (optional)
   - Upload leaf images
   - Save

3. **Test Plant Identification**
   - Go to the home page
   - Allow camera access
   - Capture a leaf photo
   - View results

## Troubleshooting

### MongoDB Connection Issues

If you see "MongoDB connection error":
1. Verify MongoDB is running: `mongosh` or `mongo`
2. Check the connection string in `server/.env`
3. Try: `mongodb://127.0.0.1:27017/plantidentifier`

### Port Already in Use

If port 5000 or 3000 is in use:
- Change `PORT` in `server/.env`
- Or change React port: `PORT=3001 npm start` in client directory

### Camera Not Working

- Use HTTPS or localhost (required for getUserMedia)
- Check browser permissions
- Try Chrome or Firefox
- On mobile, ensure you're using HTTPS

### Image Upload Fails

- Ensure `server/uploads` directory exists
- Check file permissions
- Verify file size is under 10MB

## Production Deployment

1. Set `NODE_ENV=production` in `server/.env`
2. Build React app: `cd client && npm run build`
3. Use MongoDB Atlas or production MongoDB
4. Use PM2 or similar: `pm2 start server/index.js`
5. Set up reverse proxy (nginx) for HTTPS
6. Configure environment variables securely
