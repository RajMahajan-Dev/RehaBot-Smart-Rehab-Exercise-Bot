# 🚀 Deployment Checklist

Use this checklist to ensure a smooth deployment of RehaBot AI.

## Pre-Deployment

### 1. MongoDB Setup
- [ ] Created MongoDB Atlas account
- [ ] Created a cluster (M0 free tier or higher)
- [ ] Created database user with credentials
- [ ] Configured network access (0.0.0.0/0 for Cloud Run)
- [ ] Obtained connection string
- [ ] Tested connection locally
- [ ] Created `rehabot` database

### 2. API Keys
- [ ] Obtained Google Gemini API key
- [ ] Tested API key with sample request
- [ ] Documented API key in secure location

### 3. Google Cloud Setup
- [ ] Created/selected Google Cloud project
- [ ] Enabled billing on project
- [ ] Installed gcloud CLI
- [ ] Authenticated with `gcloud auth login`
- [ ] Set project: `gcloud config set project PROJECT_ID`
- [ ] Enabled required APIs:
  - [ ] Cloud Run API
  - [ ] Cloud Build API
  - [ ] Container Registry API

### 4. Code Preparation
- [ ] All code committed to git
- [ ] `.env` files excluded from git
- [ ] Dependencies updated: `npm audit fix`
- [ ] TypeScript checks passing: `npm run check`
- [ ] Local testing completed

## Backend Deployment

### 5. Backend Configuration
- [ ] Created `backend/.env` from `.env.example`
- [ ] Set `MONGODB_URI` in `.env`
- [ ] Set `GEMINI_API_KEY` in `.env`
- [ ] Set `NODE_ENV=production`
- [ ] Set `PORT=8080`
- [ ] Tested backend locally: `npm run dev`

### 6. Docker Build
- [ ] Reviewed `Dockerfile` for correctness
- [ ] Tested Docker build locally:
  ```bash
  cd backend
  docker build -t rehabot-backend .
  ```
- [ ] Tested Docker run locally:
  ```bash
  docker run -p 8080:8080 \
    -e MONGODB_URI="..." \
    -e GEMINI_API_KEY="..." \
    rehabot-backend
  ```
- [ ] Verified health endpoint: `http://localhost:8080/api/health`

### 7. Cloud Run Deployment
- [ ] Build image with Cloud Build:
  ```bash
  gcloud builds submit --tag gcr.io/PROJECT_ID/rehabot-backend
  ```
- [ ] Deploy to Cloud Run:
  ```bash
  gcloud run deploy rehabot-backend \
    --image gcr.io/PROJECT_ID/rehabot-backend \
    --platform managed \
    --region us-central1 \
    --allow-unauthenticated
  ```
- [ ] Set environment variables in Cloud Run console
- [ ] Noted the service URL
- [ ] Tested health endpoint: `https://SERVICE_URL/api/health`
- [ ] Tested generate endpoint with curl/Postman

### 8. Backend Verification
- [ ] Service is running
- [ ] Health check returns 200 OK
- [ ] MongoDB connection successful
- [ ] Gemini API integration working
- [ ] Can generate a test routine
- [ ] Can save a test routine
- [ ] Can load saved routine
- [ ] Logs show no errors

## Frontend Deployment

### 9. Frontend Configuration
- [ ] Created `frontend/.env` from `.env.example`
- [ ] Set `VITE_API_URL` to Cloud Run service URL
- [ ] Tested frontend locally: `npm run dev`
- [ ] Verified API calls work with deployed backend
- [ ] Tested build: `npm run build`
- [ ] Previewed build: `npx vite preview`

### 10. Vercel Setup
- [ ] Created Vercel account
- [ ] Installed Vercel CLI: `npm install -g vercel`
- [ ] Logged in: `vercel login`

### 11. Vercel Deployment (CLI)
- [ ] Deployed to Vercel: `vercel`
- [ ] Set environment variable:
  ```bash
  vercel env add VITE_API_URL production
  ```
- [ ] Deployed to production: `vercel --prod`
- [ ] Noted the deployment URL

### 12. Vercel Deployment (Dashboard)
- [ ] Pushed code to GitHub
- [ ] Imported project in Vercel dashboard
- [ ] Configured build settings:
  - Framework: Vite
  - Root Directory: `frontend`
  - Build Command: `npm run build`
  - Output Directory: `dist`
- [ ] Added environment variables:
  - `VITE_API_URL` = Cloud Run service URL
- [ ] Deployed successfully

### 13. Frontend Verification
- [ ] Site loads without errors
- [ ] Can navigate all pages
- [ ] Theme switcher works
- [ ] Onboarding modal opens
- [ ] Can fill out form
- [ ] Can generate routine (tests backend integration)
- [ ] Can edit routine
- [ ] Can run routine
- [ ] Can export to JSON
- [ ] Can export to PDF
- [ ] Mobile responsive
- [ ] No console errors

## Post-Deployment

### 14. CORS Configuration
- [ ] Updated backend `FRONTEND_URL` with Vercel domain
- [ ] Redeployed backend with updated CORS
- [ ] Verified CORS works from frontend

### 15. Integration Testing
- [ ] Generated multiple routines
- [ ] Saved routines to database
- [ ] Loaded routines from database
- [ ] Edited existing routines
- [ ] Deleted routines
- [ ] Exported routines
- [ ] Tested all difficulty levels
- [ ] Tested all routine types
- [ ] Tested error handling

### 16. Performance Testing
- [ ] Backend responds within 2 seconds
- [ ] Frontend loads within 3 seconds
- [ ] AI generation completes within 30 seconds
- [ ] No memory leaks
- [ ] Cloud Run auto-scales correctly

### 17. Security Audit
- [ ] API keys not exposed in client
- [ ] Environment variables secured
- [ ] CORS properly configured
- [ ] MongoDB network restricted
- [ ] HTTPS enforced
- [ ] No sensitive data in logs

### 18. Monitoring Setup
- [ ] Cloud Run monitoring enabled
- [ ] Vercel analytics enabled
- [ ] Error tracking configured
- [ ] Alerts set up for:
  - [ ] Service downtime
  - [ ] High error rates
  - [ ] Quota limits
  - [ ] Cost thresholds

### 19. Documentation
- [ ] Environment variables documented
- [ ] Deployment process documented
- [ ] API endpoints documented
- [ ] Known issues documented
- [ ] Rollback procedure documented

### 20. Backup Strategy
- [ ] MongoDB automated backups enabled
- [ ] Code backed up in GitHub
- [ ] Environment variables documented securely
- [ ] Database export tested
- [ ] Restore procedure tested

## Optional Enhancements

### 21. Custom Domains
- [ ] Purchased domain name
- [ ] Configured DNS for frontend (Vercel)
- [ ] Configured DNS for backend (Cloud Run)
- [ ] SSL certificates issued
- [ ] Verified HTTPS works

### 22. CI/CD Pipeline
- [ ] Created GitHub Actions workflow
- [ ] Automated testing on PR
- [ ] Automated deployment on merge
- [ ] Preview deployments for branches
- [ ] Rollback capability

### 23. Advanced Monitoring
- [ ] Uptime monitoring (e.g., UptimeRobot)
- [ ] Error tracking (e.g., Sentry)
- [ ] Performance monitoring (e.g., Lighthouse CI)
- [ ] User analytics (e.g., Google Analytics)

### 24. Scaling Preparation
- [ ] Load testing completed
- [ ] Scaling limits configured
- [ ] Cost optimization reviewed
- [ ] CDN configured for assets
- [ ] Database indexes optimized

## Maintenance

### 25. Regular Tasks
- [ ] Weekly log review
- [ ] Monthly dependency updates
- [ ] Quarterly security audit
- [ ] Backup verification
- [ ] Cost review and optimization

### 26. Emergency Procedures
- [ ] Incident response plan documented
- [ ] Contact list maintained
- [ ] Rollback procedure tested
- [ ] Backup restore procedure tested
- [ ] Communication plan for downtime

## Sign-Off

### Project Team
- [ ] Developer: _____________________ Date: _______
- [ ] QA: _____________________ Date: _______
- [ ] DevOps: _____________________ Date: _______
- [ ] Project Manager: _____________________ Date: _______

### Production Readiness
- [ ] All critical items completed
- [ ] All team members notified
- [ ] Documentation complete
- [ ] Support team briefed
- [ ] Go-live date confirmed: _________________

---

## Quick Reference

### Important URLs
```
Frontend: https://_____________.vercel.app
Backend: https://_____________.run.app
MongoDB: https://cloud.mongodb.com/
GitHub: https://github.com/______________
```

### Support Contacts
```
MongoDB Support: https://support.mongodb.com/
Google Cloud Support: https://cloud.google.com/support
Vercel Support: https://vercel.com/support
Gemini API: https://ai.google.dev/support
```

### Emergency Commands
```bash
# View backend logs
gcloud run logs tail rehabot-backend --region us-central1

# Rollback backend
gcloud run services update-traffic rehabot-backend \
  --to-revisions REVISION_NAME=100 --region us-central1

# Rollback frontend
# Go to Vercel dashboard → Deployments → Promote previous

# Test health
curl https://your-backend.run.app/api/health
```

---

**Status**: [ ] Not Started  [ ] In Progress  [ ] Completed  [ ] Production Ready

**Last Updated**: ___________________

**Notes**: 
_________________________________________________________________
_________________________________________________________________
_________________________________________________________________
