# Quick Deployment Guide

This guide will help you deploy RehaBot AI in production.

## Prerequisites Checklist

- [ ] MongoDB Atlas account created
- [ ] Google Gemini API key obtained
- [ ] Google Cloud account with billing enabled
- [ ] Vercel account created
- [ ] gcloud CLI installed
- [ ] Node.js 20+ installed

## Step-by-Step Deployment

### 1. Setup MongoDB Cloud Database (5 minutes)

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas/register)
2. Create a free cluster:
   - Click "Build a Database"
   - Choose "Free" (M0 Sandbox)
   - Select a cloud provider and region
   - Name your cluster (e.g., "rehabot-cluster")

3. Create a database user:
   - Go to "Database Access"
   - Click "Add New Database User"
   - Choose "Password" authentication
   - Username: `rehabot_admin`
   - Password: Generate a strong password
   - Database User Privileges: "Atlas admin"

4. Configure network access:
   - Go to "Network Access"
   - Click "Add IP Address"
   - Click "Allow Access from Anywhere" (0.0.0.0/0)
   - Confirm

5. Get connection string:
   - Go to "Database" → "Connect"
   - Choose "Connect your application"
   - Copy the connection string
   - Replace `<password>` with your user password
   - Replace `<database>` with `rehabot`

   Example:
   ```
   mongodb+srv://rehabot_admin:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/rehabot?retryWrites=true&w=majority
   ```

### 2. Get Google Gemini API Key (2 minutes)

1. Visit [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Sign in with your Google account
3. Click "Create API Key"
4. Select or create a Google Cloud project
5. Copy the API key

### 3. Deploy Backend to Google Cloud Run (10 minutes)

#### Initial Setup

```bash
# Install Google Cloud SDK (if not installed)
# Visit: https://cloud.google.com/sdk/docs/install

# Authenticate
gcloud auth login

# Create new project (or use existing)
gcloud projects create rehabot-backend --name="RehaBot Backend"
gcloud config set project rehabot-backend

# Enable required APIs
gcloud services enable run.googleapis.com
gcloud services enable cloudbuild.googleapis.com
```

#### Deploy Backend

```bash
# Navigate to backend directory
cd backend

# Build and submit to Cloud Build
gcloud builds submit --tag gcr.io/rehabot-backend/rehabot-backend

# Deploy to Cloud Run
gcloud run deploy rehabot-backend \
  --image gcr.io/rehabot-backend/rehabot-backend \
  --platform managed \
  --region us-central1 \
  --allow-unauthenticated \
  --set-env-vars "NODE_ENV=production" \
  --set-env-vars "MONGODB_URI=YOUR_MONGODB_URI" \
  --set-env-vars "GEMINI_API_KEY=YOUR_GEMINI_API_KEY" \
  --set-env-vars "FRONTEND_URL=*" \
  --port 8080 \
  --memory 512Mi \
  --cpu 1 \
  --max-instances 10 \
  --min-instances 0
```

Replace:
- `YOUR_MONGODB_URI` with your MongoDB connection string
- `YOUR_GEMINI_API_KEY` with your Gemini API key

#### Get Backend URL

After deployment, you'll see:
```
Service URL: https://rehabot-backend-xxxxx-uc.a.run.app
```

**Save this URL** - you'll need it for frontend deployment.

#### Test Backend

```bash
curl https://rehabot-backend-xxxxx-uc.a.run.app/api/health
```

Should return:
```json
{
  "status": "ok",
  "timestamp": "2024-12-03T...",
  "service": "RehaBot AI Backend"
}
```

### 4. Deploy Frontend to Vercel (5 minutes)

#### Option A: Deploy via Vercel CLI

```bash
# Install Vercel CLI
npm install -g vercel

# Navigate to frontend directory
cd frontend

# Login to Vercel
vercel login

# Deploy
vercel

# When prompted:
# - Set up and deploy? Y
# - Which scope? (Select your account)
# - Link to existing project? N
# - Project name? rehabot-frontend
# - In which directory is your code located? ./
# - Want to override settings? N

# Set environment variable
vercel env add VITE_API_URL production
# Enter your Cloud Run backend URL when prompted

# Deploy to production
vercel --prod
```

#### Option B: Deploy via Vercel Dashboard (Recommended)

1. **Push code to GitHub:**
   ```bash
   # From project root
   git init
   git add .
   git commit -m "Initial deployment"
   git remote add origin https://github.com/yourusername/rehabot.git
   git push -u origin main
   ```

2. **Import to Vercel:**
   - Go to [Vercel Dashboard](https://vercel.com/new)
   - Click "Import Project"
   - Select your GitHub repository
   - Configure:
     - **Framework Preset**: Vite
     - **Root Directory**: `frontend`
     - **Build Command**: `npm run build`
     - **Output Directory**: `dist`

3. **Add Environment Variables:**
   - In project settings → Environment Variables
   - Add:
     - Name: `VITE_API_URL`
     - Value: `https://rehabot-backend-xxxxx-uc.a.run.app` (your Cloud Run URL)
     - Environments: Production, Preview, Development

4. **Deploy:**
   - Click "Deploy"
   - Wait 1-2 minutes for build

Your frontend will be live at: `https://rehabot-frontend.vercel.app`

### 5. Update CORS Configuration

Now that frontend is deployed, update backend CORS:

```bash
# Update Cloud Run service with frontend URL
gcloud run services update rehabot-backend \
  --region us-central1 \
  --set-env-vars "FRONTEND_URL=https://rehabot-frontend.vercel.app"
```

### 6. Test Everything (2 minutes)

1. **Visit your frontend**: `https://rehabot-frontend.vercel.app`
2. **Click "Get Started"**
3. **Fill out the form** with test data:
   - Recovery Type: "Knee Injury"
   - Mobility Level: "Limited - I can walk with support"
   - Daily Time: "15-30 minutes"
   - Intensity: "Gentle"
   - Goals: "Improve mobility and reduce pain"
4. **Click "Generate My Routine"**
5. **Verify routine is generated** and displayed

## Post-Deployment Configuration

### Custom Domain (Optional)

#### Frontend Custom Domain
1. Go to Vercel project settings
2. Navigate to "Domains"
3. Add your domain (e.g., `rehabot.com`)
4. Update DNS records as instructed
5. SSL will be automatically configured

#### Backend Custom Domain
1. Map domain in Google Cloud:
   ```bash
   gcloud run domain-mappings create \
     --service rehabot-backend \
     --domain api.rehabot.com \
     --region us-central1
   ```
2. Update DNS with provided records
3. Update frontend `VITE_API_URL` to new domain

### Monitoring Setup

#### Backend Monitoring
```bash
# Enable Cloud Monitoring
gcloud services enable monitoring.googleapis.com

# View metrics
gcloud run services describe rehabot-backend --region us-central1
```

#### Frontend Monitoring
1. Go to Vercel project
2. Navigate to "Analytics"
3. Enable Web Analytics

### Security Hardening

1. **Restrict MongoDB Network Access:**
   - Get Cloud Run IP ranges
   - Update MongoDB Network Access to specific IPs

2. **Enable API Key Rotation:**
   - Set up Secret Manager for API keys
   - Rotate Gemini API key monthly

3. **Add Rate Limiting:**
   - Consider adding rate limiting middleware to backend
   - Use Vercel's built-in DDoS protection

## Costs Summary

| Service | Free Tier | Expected Cost |
|---------|-----------|---------------|
| MongoDB Atlas | 512MB free | $0-9/month |
| Google Cloud Run | 2M requests free | $0-10/month |
| Google Gemini API | Limited free | $0-5/month |
| Vercel | Hobby plan free | $0-20/month |
| **Total** | | **$0-44/month** |

## Troubleshooting

### Backend Issues

**Error: MongoDB connection failed**
```bash
# Check connection string format
# Ensure password doesn't have special characters or URL-encode them
# Verify network access is configured

# Test connection locally:
cd backend
npm install
# Create .env with MongoDB URI
npm run dev
```

**Error: Container failed to start**
```bash
# Check logs
gcloud run logs read rehabot-backend --region us-central1 --limit 50

# Common issues:
# - Missing environment variables
# - Invalid MongoDB URI
# - Port not set to 8080
```

### Frontend Issues

**Error: Failed to fetch from API**
- Verify `VITE_API_URL` is set correctly in Vercel
- Check backend CORS configuration includes frontend URL
- Ensure backend is running and accessible

**Error: Build failed**
```bash
# Check build locally
cd frontend
npm install
npm run build

# Check Vercel build logs
# Common issues:
# - Missing dependencies
# - TypeScript errors
# - Environment variables not set
```

## Rollback Procedure

### Rollback Backend
```bash
# List revisions
gcloud run revisions list --service rehabot-backend --region us-central1

# Rollback to specific revision
gcloud run services update-traffic rehabot-backend \
  --region us-central1 \
  --to-revisions REVISION_NAME=100
```

### Rollback Frontend
1. Go to Vercel project → Deployments
2. Find previous working deployment
3. Click menu → "Promote to Production"

## Next Steps

- [ ] Set up monitoring alerts
- [ ] Configure backup strategy for MongoDB
- [ ] Add user authentication
- [ ] Set up CI/CD pipeline
- [ ] Configure custom domains
- [ ] Enable SSL certificates
- [ ] Set up log aggregation
- [ ] Create staging environment

## Support

If you encounter issues:
1. Check the detailed README files in `backend/` and `frontend/`
2. Review Cloud Run logs: `gcloud run logs tail rehabot-backend`
3. Check Vercel deployment logs in dashboard
4. Create an issue on GitHub

---

Congratulations! 🎉 Your RehaBot AI application is now live in production!
