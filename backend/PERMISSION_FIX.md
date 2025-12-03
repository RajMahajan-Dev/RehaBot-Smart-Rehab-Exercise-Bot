# Permission Fix for Cloud Build

## Issue
You don't have permission to use Cloud Build API with your account.

## Quick Fix Options

### Option 1: Add IAM Roles via Console (Recommended)

1. Go to [IAM & Admin Console](https://console.cloud.google.com/iam-admin/iam?project=paymitra-backend)
2. Find your email: `rajmahajan2151.rm@gmail.com`
3. Click "Edit" (pencil icon)
4. Click "Add Another Role"
5. Add these roles:
   - **Cloud Build Editor** (`roles/cloudbuild.builds.editor`)
   - **Cloud Run Admin** (`roles/run.admin`)
   - **Artifact Registry Writer** (`roles/artifactregistry.writer`)
   - **Service Account User** (`roles/iam.serviceAccountUser`)
6. Click "Save"

### Option 2: Grant Permissions via gcloud (If you're owner)

```bash
# Set variables
export PROJECT_ID="paymitra-backend"
export USER_EMAIL="rajmahajan2151.rm@gmail.com"

# Grant Cloud Build Editor role
gcloud projects add-iam-policy-binding $PROJECT_ID \
  --member="user:$USER_EMAIL" \
  --role="roles/cloudbuild.builds.editor"

# Grant Cloud Run Admin role
gcloud projects add-iam-policy-binding $PROJECT_ID \
  --member="user:$USER_EMAIL" \
  --role="roles/run.admin"

# Grant Artifact Registry Writer role
gcloud projects add-iam-policy-binding $PROJECT_ID \
  --member="user:$USER_EMAIL" \
  --role="roles/artifactregistry.writer"

# Grant Service Account User role
gcloud projects add-iam-policy-binding $PROJECT_ID \
  --member="user:$USER_EMAIL" \
  --role="roles/iam.serviceAccountUser"

# Grant Storage Admin (for build artifacts)
gcloud projects add-iam-policy-binding $PROJECT_ID \
  --member="user:$USER_EMAIL" \
  --role="roles/storage.admin"
```

### Option 3: Use Local Docker Build (Workaround)

If you can't get permissions immediately, build locally and push:

```bash
# 1. Authenticate Docker with Artifact Registry
gcloud auth configure-docker asia-south1-docker.pkg.dev

# 2. Build locally
docker build -t asia-south1-docker.pkg.dev/paymitra-backend/rehebot/rehabot-backend .

# 3. Push to registry
docker push asia-south1-docker.pkg.dev/paymitra-backend/rehebot/rehabot-backend

# 4. Deploy
gcloud run deploy rehabot-backend \
  --image asia-south1-docker.pkg.dev/paymitra-backend/rehebot/rehabot-backend \
  --platform managed \
  --region asia-south1 \
  --allow-unauthenticated \
  --port 8080 \
  --memory 512Mi
```

## Required IAM Roles

For full deployment access, you need:

| Role | Purpose |
|------|---------|
| Cloud Build Editor | Build Docker images |
| Cloud Run Admin | Deploy services |
| Artifact Registry Writer | Push images |
| Service Account User | Deploy with service account |
| Storage Admin | Access build artifacts |

## Contact Project Owner

If you're not the project owner, ask them to:
1. Go to IAM console
2. Add your email with the roles above
3. Or make you a **Project Owner**: `roles/owner`

## After Getting Permissions

Once permissions are granted, retry:

```bash
cd d:\RehaBotAI\RehaBotAI\backend

# Build and push
gcloud builds submit --tag asia-south1-docker.pkg.dev/paymitra-backend/rehebot/rehabot-backend

# Deploy
gcloud run deploy rehabot-backend \
  --image asia-south1-docker.pkg.dev/paymitra-backend/rehebot/rehabot-backend \
  --platform managed \
  --region asia-south1 \
  --allow-unauthenticated \
  --port 8080
```

---

**Action Required**: Either get permissions from project owner OR use Option 3 (local build).
