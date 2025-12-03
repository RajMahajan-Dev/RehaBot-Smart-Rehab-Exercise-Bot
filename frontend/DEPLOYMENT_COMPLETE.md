# Frontend Deployment - Post-Deploy Steps

## ✅ Deployment Successful!

Your frontend is deployed at:
- **Production**: https://rehabot-llj02z40d-raj-mahajans-projects.vercel.app
- **Inspect**: https://vercel.com/raj-mahajans-projects/rehabot/ChJxTinRCBCfjBqzJNV93QHwyiaA

## ⚠️ Important: Configure Environment Variables

Your frontend needs to know where the backend is. Follow these steps:

### Option 1: Via Vercel CLI (Recommended)

```bash
cd frontend

# Set the API URL environment variable
vercel env add VITE_API_URL

# When prompted:
# - Variable name: VITE_API_URL
# - Value: https://your-backend-url.run.app
# - Environments: Production, Preview, Development

# Redeploy to apply changes
vercel --prod
```

### Option 2: Via Vercel Dashboard

1. Go to: https://vercel.com/raj-mahajans-projects/rehabot
2. Click on **Settings** → **Environment Variables**
3. Add new variable:
   - **Name**: `VITE_API_URL`
   - **Value**: `https://your-backend-url.run.app` (or your backend URL)
   - **Environments**: ✓ Production ✓ Preview ✓ Development
4. Click **Save**
5. Go to **Deployments** tab
6. Click on the latest deployment menu → **Redeploy**

## 📋 Next Steps

### 1. Deploy Backend First (If Not Done)

```bash
cd backend

# Create .env file
cp .env.example .env

# Edit .env with your:
# - MONGODB_URI
# - GEMINI_API_KEY
# - FRONTEND_URL (use your Vercel URL above)

# Deploy to Cloud Run
gcloud builds submit --tag gcr.io/YOUR_PROJECT_ID/rehabot-backend
gcloud run deploy rehabot-backend \
  --image gcr.io/YOUR_PROJECT_ID/rehabot-backend \
  --set-env-vars "MONGODB_URI=..." \
  --set-env-vars "GEMINI_API_KEY=..." \
  --set-env-vars "FRONTEND_URL=https://rehabot-llj02z40d-raj-mahajans-projects.vercel.app" \
  --platform managed \
  --region us-central1 \
  --allow-unauthenticated
```

### 2. Update Frontend Environment Variable

Once backend is deployed, get the Cloud Run URL and set it:

```bash
vercel env add VITE_API_URL
# Enter your Cloud Run URL: https://rehabot-backend-xxxxx-uc.a.run.app

# Redeploy
vercel --prod
```

### 3. Test Your Application

Visit: https://rehabot-llj02z40d-raj-mahajans-projects.vercel.app

- Click "Get Started"
- Fill out the form
- Generate a routine
- Verify it works!

## 🔧 Troubleshooting

### Frontend Shows "Failed to Fetch"

**Cause**: Backend URL not configured or backend not deployed

**Fix**:
1. Check environment variable is set: `vercel env ls`
2. Verify backend is deployed and accessible
3. Check browser console for the API URL being called

### CORS Errors

**Cause**: Backend doesn't allow your frontend domain

**Fix**: Update backend `FRONTEND_URL` environment variable:
```bash
gcloud run services update rehabot-backend \
  --set-env-vars "FRONTEND_URL=https://rehabot-llj02z40d-raj-mahajans-projects.vercel.app" \
  --region us-central1
```

### Environment Variable Not Working

**Fix**: Redeploy after setting env vars:
```bash
vercel --prod
```

## 🎯 Current Status

- ✅ Frontend code deployed
- ✅ Build successful
- ⏳ Backend URL needs to be configured
- ⏳ Backend needs to be deployed
- ⏳ End-to-end testing needed

## 📚 Reference

- **Vercel Project**: https://vercel.com/raj-mahajans-projects/rehabot
- **Frontend URL**: https://rehabot-llj02z40d-raj-mahajans-projects.vercel.app
- **Deployment Docs**: See `/DEPLOYMENT.md`
- **Backend Setup**: See `/backend/README.md`

---

**Next**: Deploy your backend following `backend/README.md` → Set `VITE_API_URL` → Redeploy frontend
