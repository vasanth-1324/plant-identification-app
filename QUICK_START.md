# Quick Start Guide

## 🚀 Get Started in 5 Minutes

### Prerequisites Check
- ✅ Node.js installed (v14+)
- ✅ MongoDB installed and running
- ✅ Terminal/Command Prompt ready

### Step 1: Install Everything
```bash
npm run install-all
```

### Step 2: Configure
Create `server/.env`:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/plantidentifier
JWT_SECRET=my-secret-key-123
NODE_ENV=development
```

### Step 3: Start MongoDB
**Windows:**
```bash
mongod
```

**macOS/Linux:**
```bash
sudo systemctl start mongod
# or
mongod
```

### Step 4: Create Admin User
Start the server first, then:
```bash
curl -X POST http://localhost:5000/api/auth/register -H "Content-Type: application/json" -d "{\"username\":\"admin\",\"password\":\"admin123\",\"role\":\"admin\"}"
```

### Step 5: Run App
```bash
npm run dev
```

### Step 6: Open Browser
- **App**: http://localhost:3000
- **Admin**: http://localhost:3000/admin

## 🎯 First Actions

1. **Login to Admin** (username: `admin`, password: `admin123`)
2. **Add a Plant** with images and translations
3. **Test Identification** by scanning a leaf

## 📝 Notes

- Camera requires HTTPS or localhost
- First identification may be slow (ML processing)
- Add more plants for better results

## ❓ Troubleshooting

**MongoDB Error?**
- Check if MongoDB is running: `mongosh`
- Verify connection string in `.env`

**Port in Use?**
- Change `PORT` in `server/.env`
- Or kill process using port 5000/3000

**Camera Not Working?**
- Use Chrome or Firefox
- Ensure you're on localhost or HTTPS
- Check browser permissions

## 📚 Next Steps

- Read `README.md` for full documentation
- Check `ML_MODEL_GUIDE.md` for ML integration
- See `SETUP.md` for detailed setup
