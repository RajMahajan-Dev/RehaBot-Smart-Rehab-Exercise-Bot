# ⚡ Quick Start Guide

Get RehaBot AI running locally in under 10 minutes!

## 🎯 Prerequisites

- Node.js 20+ installed
- MongoDB Atlas account (free tier)
- Google Gemini API key (free tier)

## 🚀 Steps

### 1. Clone & Setup (2 minutes)

```bash
# Clone repository
git clone https://github.com/yourusername/rehabot.git
cd rehabot

# Or if you already have it
cd RehaBotAI
```

### 2. Setup MongoDB (3 minutes)

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas/register)
2. Create free cluster (M0)
3. Create user: `rehabot_admin` with password
4. Network Access → "Allow Access from Anywhere"
5. Get connection string from "Connect" → "Connect your application"

Your connection string looks like:
```
mongodb+srv://rehabot_admin:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/rehabot?retryWrites=true&w=majority
```

### 3. Get Gemini API Key (1 minute)

1. Visit [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Sign in
3. Click "Create API Key"
4. Copy the key

### 4. Configure Backend (1 minute)

```bash
cd backend

# Copy environment template
cp .env.example .env

# Edit .env file with your credentials
# Windows: notepad .env
# Mac/Linux: nano .env
```

Add your credentials:
```env
PORT=8080
NODE_ENV=development
MONGODB_URI=mongodb+srv://rehabot_admin:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/rehabot?retryWrites=true&w=majority
GEMINI_API_KEY=your_gemini_api_key_here
FRONTEND_URL=http://localhost:3000
```

Install and run:
```bash
npm install
npm run dev
```

✅ Backend running on http://localhost:8080

### 5. Configure Frontend (1 minute)

Open a new terminal:

```bash
cd frontend

# Copy environment template
cp .env.example .env

# Edit .env
# Windows: notepad .env
# Mac/Linux: nano .env
```

Add backend URL:
```env
VITE_API_URL=http://localhost:8080
```

Install and run:
```bash
npm install
npm run dev
```

✅ Frontend running on http://localhost:3000

### 6. Test It! (2 minutes)

1. Open browser: http://localhost:3000
2. Click "Get Started"
3. Fill the form:
   - Recovery Type: "Knee Injury"
   - Mobility Level: "Limited"
   - Daily Time: "15-30 minutes"
   - Intensity: "Gentle"
   - Goals: "Improve mobility"
4. Click "Generate My Routine"
5. Wait 10-15 seconds
6. 🎉 You should see your personalized routine!

## 🐳 Alternative: Docker Compose (5 minutes)

If you prefer Docker:

```bash
# Create .env file in root directory
echo "GEMINI_API_KEY=your_api_key_here" > .env

# Start everything
docker-compose up

# Access:
# Frontend: http://localhost:3000
# Backend: http://localhost:8080
# MongoDB: localhost:27017
```

## 🔧 Troubleshooting

### Backend won't start

**Error: MongoDB connection failed**
```bash
# Check your connection string format
# Ensure password doesn't have special characters
# Or URL-encode special characters
```

**Error: Cannot find module**
```bash
cd backend
rm -rf node_modules
npm install
```

### Frontend won't start

**Error: Failed to fetch**
```bash
# Make sure backend is running
# Check VITE_API_URL in frontend/.env
curl http://localhost:8080/api/health
```

**Error: Port 3000 already in use**
```bash
# Kill process on port 3000
# Windows:
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Mac/Linux:
lsof -ti:3000 | xargs kill -9
```

### Can't generate routines

**Check Gemini API Key**
```bash
# Test your key
curl -X POST \
  'https://generativelanguage.googleapis.com/v1/models/gemini-2.5-flash:generateContent?key=YOUR_KEY' \
  -H 'Content-Type: application/json' \
  -d '{"contents":[{"parts":[{"text":"Hello"}]}]}'
```

**Check Backend Logs**
```bash
# Look for errors in the terminal where backend is running
# Common issues:
# - Invalid API key
# - API quota exceeded
# - Network connectivity
```

## 📱 Test on Mobile

```bash
# Find your local IP
# Windows:
ipconfig

# Mac/Linux:
ifconfig | grep inet

# Update frontend/.env
VITE_API_URL=http://YOUR_LOCAL_IP:8080

# Access from phone
http://YOUR_LOCAL_IP:3000
```

## 🎨 Customize

### Change Theme
Edit `frontend/src/components/ThemeProvider.tsx`

### Modify AI Prompt
Edit `backend/src/services/gemini.ts`

### Add New Routine Type
Edit `backend/src/types/schema.ts`

## 📚 Next Steps

- **Deploy to Production**: See [DEPLOYMENT.md](DEPLOYMENT.md)
- **Backend Details**: See [backend/README.md](backend/README.md)
- **Frontend Details**: See [frontend/README.md](frontend/README.md)
- **Full Checklist**: See [CHECKLIST.md](CHECKLIST.md)

## 🆘 Still Stuck?

1. Check detailed README:
   - [backend/README.md](backend/README.md)
   - [frontend/README.md](frontend/README.md)

2. Check environment variables:
   ```bash
   # Backend
   cat backend/.env
   
   # Frontend
   cat frontend/.env
   ```

3. Check service status:
   ```bash
   # Backend
   curl http://localhost:8080/api/health
   
   # MongoDB
   # Try connecting with MongoDB Compass
   ```

4. Create an issue on GitHub with:
   - Your OS and Node version
   - Error messages
   - Steps you've tried

## ✨ Features to Try

Once running, try these features:

- **Generate Routine**: AI-powered personalized plans
- **Edit Routine**: Customize steps and durations
- **Run Mode**: Interactive routine runner with voice cues
- **Export PDF**: Download your routine
- **Export JSON**: Backup your data
- **Dark/Light Theme**: Toggle in header
- **Progress Tracking**: Mark routines as complete

## 🎯 Success Indicators

You're all set when:

✅ Backend health check returns OK
✅ Frontend loads without errors  
✅ Can generate a routine
✅ Routine saves to database
✅ Can edit and run routines
✅ Can export to PDF/JSON

---

**Happy Coding!** 🚀

Need help? Check the other documentation files or create an issue.
