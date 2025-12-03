# RehaBot Backend

Backend API for RehaBot - AI-powered Rehabilitation Assistant

## Tech Stack

- **Runtime**: Node.js 20
- **Framework**: Express.js
- **Database**: MongoDB Cloud (Atlas)
- **AI**: Google Gemini API
- **Language**: TypeScript
- **Deployment**: Docker + Google Cloud Run

## Features

- RESTful API for rehabilitation routine management
- AI-powered routine generation using Gemini
- MongoDB Cloud database for persistent storage
- CORS-enabled for cross-origin requests
- Health check endpoint for monitoring
- Dockerized for easy deployment

## Prerequisites

- Node.js 20 or higher
- MongoDB Atlas account
- Google Cloud account (for deployment)
- Gemini API key

## Local Development Setup

### 1. Install Dependencies

```bash
cd backend
npm install
```

### 2. Environment Configuration

Create a `.env` file in the backend directory:

```env
PORT=8080
NODE_ENV=development
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/rehabot?retryWrites=true&w=majority
GEMINI_API_KEY=your_gemini_api_key_here
FRONTEND_URL=http://localhost:3000
```

### 3. MongoDB Cloud Setup

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a new cluster (free tier available)
3. Create a database user with password
4. Whitelist your IP address (or use 0.0.0.0/0 for development)
5. Get your connection string and add it to `.env`

### 4. Get Gemini API Key

1. Visit [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Create a new API key
3. Add it to your `.env` file

### 5. Run Development Server

```bash
npm run dev
```

The server will start on `http://localhost:8080`

## API Endpoints

### Health Check
```
GET /api/health
```

### Generate Routine
```
POST /api/generate
Content-Type: application/json

{
  "injuryType": "string",
  "mobilityLevel": "string",
  "dailyTime": "string",
  "intensity": "string",
  "goals": "string"
}
```

### Save Routine
```
POST /api/save
Content-Type: application/json

{
  "routine": {...},
  "metadata": {
    "name": "string"
  }
}
```

### Load Routine
```
GET /api/load/:id
```

### Get All Routines
```
GET /api/routines
```

### Delete Routine
```
DELETE /api/delete/:id
```

## Docker Build

### Build Image

```bash
docker build -t rehabot-backend .
```

### Run Container Locally

```bash
docker run -p 8080:8080 \
  -e MONGODB_URI="your_mongodb_uri" \
  -e GEMINI_API_KEY="your_api_key" \
  -e FRONTEND_URL="http://localhost:3000" \
  rehabot-backend
```

## Google Cloud Run Deployment

### Prerequisites

1. Install [Google Cloud SDK](https://cloud.google.com/sdk/docs/install)
2. Authenticate: `gcloud auth login`
3. Set project: `gcloud config set project YOUR_PROJECT_ID`

### Deployment Steps

#### 1. Enable Required APIs

```bash
gcloud services enable run.googleapis.com
gcloud services enable containerregistry.googleapis.com
```

#### 2. Build and Push to Google Container Registry

```bash
# Set your project ID
export PROJECT_ID=your-project-id

# Build the image
gcloud builds submit --tag gcr.io/$PROJECT_ID/rehabot-backend

# Or build locally and push
docker build -t gcr.io/$PROJECT_ID/rehabot-backend .
docker push gcr.io/$PROJECT_ID/rehabot-backend
```

#### 3. Deploy to Cloud Run

```bash
gcloud run deploy rehabot-backend \
  --image gcr.io/$PROJECT_ID/rehabot-backend \
  --platform managed \
  --region us-central1 \
  --allow-unauthenticated \
  --set-env-vars "NODE_ENV=production" \
  --set-env-vars "MONGODB_URI=your_mongodb_uri" \
  --set-env-vars "GEMINI_API_KEY=your_gemini_api_key" \
  --set-env-vars "FRONTEND_URL=https://your-frontend.vercel.app" \
  --port 8080 \
  --memory 512Mi \
  --cpu 1 \
  --max-instances 10
```

#### 4. Set Environment Variables via Console (Alternative)

Instead of passing env vars in the command, you can set them in the Cloud Run console:

1. Go to Cloud Run in Google Cloud Console
2. Select your service
3. Click "Edit & Deploy New Revision"
4. Go to "Variables & Secrets" tab
5. Add your environment variables:
   - `MONGODB_URI`
   - `GEMINI_API_KEY`
   - `FRONTEND_URL`
   - `NODE_ENV=production`

#### 5. Get Your Service URL

After deployment, Cloud Run will provide a URL like:
```
https://rehabot-backend-xxxxx-uc.a.run.app
```

Use this URL in your frontend's `VITE_API_URL` environment variable.

### Continuous Deployment with GitHub Actions

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to Cloud Run

on:
  push:
    branches:
      - main
    paths:
      - 'backend/**'

jobs:
  deploy:
    runs-on: ubuntu-latest
    
    steps:
      - uses: actions/checkout@v3
      
      - id: 'auth'
        uses: 'google-github-actions/auth@v1'
        with:
          credentials_json: '${{ secrets.GCP_SA_KEY }}'
      
      - name: 'Set up Cloud SDK'
        uses: 'google-github-actions/setup-gcloud@v1'
      
      - name: 'Build and Push'
        run: |
          gcloud builds submit --tag gcr.io/${{ secrets.GCP_PROJECT_ID }}/rehabot-backend ./backend
      
      - name: 'Deploy to Cloud Run'
        run: |
          gcloud run deploy rehabot-backend \
            --image gcr.io/${{ secrets.GCP_PROJECT_ID }}/rehabot-backend \
            --platform managed \
            --region us-central1 \
            --allow-unauthenticated
```

## Monitoring and Logs

### View Logs

```bash
# Tail logs
gcloud run logs tail rehabot-backend --region us-central1

# Read recent logs
gcloud run logs read rehabot-backend --region us-central1 --limit 50
```

### Health Check

```bash
curl https://your-backend-url.run.app/api/health
```

## Scaling Configuration

Cloud Run auto-scales based on traffic. Configure in deployment:

```bash
--min-instances 0        # Scale to zero when no traffic
--max-instances 10       # Maximum concurrent instances
--concurrency 80         # Requests per instance
--cpu 1                  # CPU allocation
--memory 512Mi           # Memory allocation
```

## Security Best Practices

1. **Environment Variables**: Never commit `.env` files
2. **API Keys**: Use Google Secret Manager for production
3. **CORS**: Restrict `FRONTEND_URL` to your actual frontend domain
4. **MongoDB**: Use IP whitelist and strong passwords
5. **IAM**: Use least-privilege service accounts

## Troubleshooting

### Connection Issues
- Verify MongoDB URI is correct
- Check MongoDB network access settings
- Ensure Cloud Run has outbound internet access

### API Key Issues
- Verify Gemini API key is active
- Check API quotas and limits
- Ensure proper environment variable format

### Deployment Failures
- Check Cloud Build logs: `gcloud builds log`
- Verify Dockerfile syntax
- Ensure all dependencies are in package.json

## Project Structure

```
backend/
├── src/
│   ├── config/
│   │   └── database.ts      # MongoDB connection
│   ├── models/
│   │   └── Routine.ts       # Mongoose schemas
│   ├── routes/
│   │   └── api.ts           # API endpoints
│   ├── services/
│   │   ├── gemini.ts        # AI integration
│   │   └── storage.ts       # Database operations
│   ├── types/
│   │   └── schema.ts        # TypeScript types
│   └── index.ts             # Express server
├── Dockerfile               # Container configuration
├── .dockerignore
├── .env.example
├── package.json
└── tsconfig.json
```

## Support

For issues or questions, please create an issue in the repository.

## License

MIT
