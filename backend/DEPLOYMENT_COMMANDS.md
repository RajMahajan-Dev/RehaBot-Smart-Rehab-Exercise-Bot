# Backend Deployment Commands for Google Cloud Run

## Your Configuration
- **Project**: paymitra-backend
- **Region**: asia-south1
- **Repository**: rehebot
- **Artifact Registry**: asia-south1-docker.pkg.dev/paymitra-backend/rehebot

## Prerequisites

```bash
# 1. Set your project
gcloud config set project paymitra-backend

# 2. Set default region
gcloud config set run/region asia-south1

# 3. Enable required APIs (if not already enabled)
gcloud services enable run.googleapis.com
gcloud services enable cloudbuild.googleapis.com
gcloud services enable artifactregistry.googleapis.com

# 4. Authenticate Docker with Artifact Registry
gcloud auth configure-docker asia-south1-docker.pkg.dev
```

## Deployment Commands

### Option 1: Build with Cloud Build (Recommended)

```bash
# Navigate to backend directory
cd backend

# Build and push using Cloud Build
gcloud builds submit --tag asia-south1-docker.pkg.dev/paymitra-backend/rehebot/rehabot-backend

# Deploy to Cloud Run
gcloud run deploy rehabot-backend \
  --image asia-south1-docker.pkg.dev/paymitra-backend/rehebot/rehabot-backend \
  --platform managed \
  --region asia-south1 \
  --allow-unauthenticated \
  --port 8080 \
  --memory 512Mi \
  --cpu 1 \
  --max-instances 10 \
  --min-instances 0 \
  --set-env-vars "NODE_ENV=production" \
  --set-env-vars "MONGODB_URI=YOUR_MONGODB_URI" \
  --set-env-vars "GEMINI_API_KEY=YOUR_GEMINI_API_KEY" \
  --set-env-vars "FRONTEND_URL=https://rehabot-25lfl1hj2-raj-mahajans-projects.vercel.app"
```

### Option 2: Build Locally and Push

```bash
# Navigate to backend directory
cd backend

# Build Docker image locally
docker build -t asia-south1-docker.pkg.dev/paymitra-backend/rehebot/rehabot-backend .

# Push to Artifact Registry
docker push asia-south1-docker.pkg.dev/paymitra-backend/rehebot/rehabot-backend

# Deploy to Cloud Run
gcloud run deploy rehabot-backend \
  --image asia-south1-docker.pkg.dev/paymitra-backend/rehebot/rehabot-backend \
  --platform managed \
  --region asia-south1 \
  --allow-unauthenticated \
  --port 8080 \
  --memory 1Gi \
  --cpu 1 \
  --max-instances 20 \
  --min-instances 5
```

## Set Environment Variables

### Method 1: During Deployment (Above)
Already included in the deploy command with `--set-env-vars`

### Method 2: Update Existing Service

```bash
gcloud run services update rehabot-backend \
  --region asia-south1 \
  --set-env-vars "NODE_ENV=production,MONGODB_URI=YOUR_MONGODB_URI,GEMINI_API_KEY=YOUR_GEMINI_API_KEY,FRONTEND_URL=https://rehabot-25lfl1hj2-raj-mahajans-projects.vercel.app"
```

### Method 3: Via Console
1. Go to Cloud Run console
2. Select `rehabot-backend` service
3. Click "Edit & Deploy New Revision"
4. Go to "Variables & Secrets" tab
5. Add environment variables:
   - `NODE_ENV` = `production`
   - `MONGODB_URI` = Your MongoDB connection string
   - `GEMINI_API_KEY` = Your Gemini API key
   - `FRONTEND_URL` = `https://rehabot-25lfl1hj2-raj-mahajans-projects.vercel.app`

## Complete Deployment Script

```bash
#!/bin/bash

# Set variables
PROJECT_ID="paymitra-backend"
REGION="asia-south1"
SERVICE_NAME="rehabot-backend"
IMAGE="asia-south1-docker.pkg.dev/paymitra-backend/rehebot/rehabot-backend"

# IMPORTANT: Set your actual values here
MONGODB_URI="mongodb+srv://username:password@cluster.mongodb.net/rehabot?retryWrites=true&w=majority"
GEMINI_API_KEY="your_gemini_api_key_here"
FRONTEND_URL="https://rehabot-25lfl1hj2-raj-mahajans-projects.vercel.app"

# Set project
gcloud config set project $PROJECT_ID

# Navigate to backend
cd backend

# Build and submit
echo "Building Docker image..."
gcloud builds submit --tag $IMAGE

# Deploy
echo "Deploying to Cloud Run..."
gcloud run deploy $SERVICE_NAME \
  --image $IMAGE \
  --platform managed \
  --region $REGION \
  --allow-unauthenticated \
  --port 8080 \
  --memory 512Mi \
  --cpu 1 \
  --max-instances 10 \
  --min-instances 0 \
  --set-env-vars "NODE_ENV=production" \
  --set-env-vars "MONGODB_URI=$MONGODB_URI" \
  --set-env-vars "GEMINI_API_KEY=$GEMINI_API_KEY" \
  --set-env-vars "FRONTEND_URL=$FRONTEND_URL"

echo "Deployment complete!"
echo "Getting service URL..."
gcloud run services describe $SERVICE_NAME --region $REGION --format 'value(status.url)'
```

## After Deployment

### 1. Get Your Backend URL

```bash
gcloud run services describe rehabot-backend \
  --region asia-south1 \
  --format 'value(status.url)'
```

### 2. Test the Backend

```bash
# Health check
curl https://YOUR_SERVICE_URL/api/health

# Should return:
# {"status":"ok","timestamp":"...","service":"RehaBot AI Backend"}
```

### 3. Update Frontend Environment Variable

```bash
cd ../frontend

# Set backend URL in Vercel
vercel env add VITE_API_URL production

# Enter your Cloud Run URL when prompted
# Example: https://rehabot-backend-xxxxx-el.a.run.app

# Redeploy frontend
vercel --prod
```

### 4. Update Backend CORS

Once frontend is redeployed, update backend with frontend URL:

```bash
gcloud run services update rehabot-backend \
  --region asia-south1 \
  --update-env-vars "FRONTEND_URL=https://rehabot-25lfl1hj2-raj-mahajans-projects.vercel.app"
```

## Useful Commands

### View Logs
```bash
gcloud run logs tail rehabot-backend --region asia-south1
```

### View Service Details
```bash
gcloud run services describe rehabot-backend --region asia-south1
```

### List Revisions
```bash
gcloud run revisions list --service rehabot-backend --region asia-south1
```

### Update Traffic (Rollback)
```bash
gcloud run services update-traffic rehabot-backend \
  --region asia-south1 \
  --to-revisions REVISION_NAME=100
```

### Delete Service
```bash
gcloud run services delete rehabot-backend --region asia-south1
```

## Troubleshooting

### Build Fails
```bash
# Check build logs
gcloud builds log --region asia-south1

# Try local build first
cd backend
docker build -t test-image .
```

### Deployment Fails
```bash
# Check service logs
gcloud run logs read rehabot-backend --region asia-south1 --limit 100

# Common issues:
# - Missing environment variables
# - Invalid MongoDB URI
# - Port not set to 8080
```

### Container Won't Start
```bash
# Check container logs
gcloud run logs tail rehabot-backend --region asia-south1

# Verify environment variables
gcloud run services describe rehabot-backend --region asia-south1
```

## Cost Optimization

```bash
# Set concurrency for better resource usage
gcloud run services update rehabot-backend \
  --region asia-south1 \
  --concurrency 80

# Set request timeout
gcloud run services update rehabot-backend \
  --region asia-south1 \
  --timeout 60s

# Enable CPU allocation only during requests
gcloud run services update rehabot-backend \
  --region asia-south1 \
  --cpu-throttling
```

## Your Next Steps

1. Copy the deployment script above
2. Replace `YOUR_MONGODB_URI` and `YOUR_GEMINI_API_KEY` with actual values
3. Run the script or execute commands manually
4. Note the backend URL from output
5. Update frontend `VITE_API_URL` with backend URL
6. Redeploy frontend
7. Test the full application

---

**Ready to deploy!** Run the commands above in your terminal.
