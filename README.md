# RehaBot AI - Rehabilitation Assistant

> AI-powered rehabilitation assistant that generates personalized recovery routines using Google Gemini API

## Live demo

- **Website:** https://rehabot.rajmahajan.qzz.io/
- **Demo ID:** `demo@rehabot.app`
- **Demo password:** `rehabot123`

The demo login is intentionally public for recruiters. A sample routine is shown after login; use **Generate New Routine** with your own inputs for a fresh AI-generated 3-day plan. Generated routines are general wellness guidance, not medical advice.

## Deployment (one free Vercel project)

Only **one** Vercel deployment is needed. The `frontend/` folder is the Vercel project root: Vite serves the UI and `frontend/api/` contains serverless functions (`/api/generate`, `/api/health`, `/api/save`), so there is no separate backend deployment and no database is required for the demo. Routines persist in the browser via `localStorage`.

Set one environment variable in the Vercel project (Production):

```env
GEMINI_API_KEY=your_free_gemini_api_key
```

The key stays server-side; never prefix it with `VITE_` and never commit it. The older Express + MongoDB app in `backend/` is kept for reference and local development.

## 🎯 Overview

RehaBot is a full-stack web application that helps users create personalized rehabilitation routines. It uses AI to generate tailored exercise, motivational, and cognitive activities based on user input such as injury type, mobility level, and goals.

## 🏗️ Project Structure

This project is separated into two independent applications:

```
RehaBotAI/
├── backend/          # Node.js + Express + MongoDB backend
│   ├── src/
│   ├── Dockerfile
│   ├── package.json
│   └── README.md
│
├── frontend/         # React + Vite frontend
│   ├── src/
│   ├── vercel.json
│   ├── package.json
│   └── README.md
│
└── README.md        # This file
```

## ✨ Features

### Backend
- RESTful API with Express.js
- MongoDB Cloud database integration
- Google Gemini AI for routine generation
- Dockerized for Google Cloud Run deployment
- Health check and monitoring endpoints
- CORS-enabled for cross-origin requests

### Frontend
- Modern React 18 with TypeScript
- Responsive design with Tailwind CSS
- Interactive routine editor and runner
- Progress tracking and voice cues
- Export to PDF and JSON
- Dark/Light theme support
- Optimized for Vercel deployment

## 🚀 Quick Start

### Prerequisites

- Node.js 20+
- MongoDB Atlas account
- Google Gemini API key
- Google Cloud account (for backend deployment)
- Vercel account (for frontend deployment)

### Backend Setup

```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your configuration
npm run dev
```

See [backend/README.md](backend/README.md) for detailed instructions.

### Frontend Setup

```bash
cd frontend
npm install
cp .env.example .env
# Edit .env with your backend URL
npm run dev
```

See [frontend/README.md](frontend/README.md) for detailed instructions.

## 🌐 Deployment

### Backend → Google Cloud Run

The backend is containerized with Docker and deployed to Google Cloud Run:

```bash
cd backend

# Build and deploy
gcloud builds submit --tag gcr.io/YOUR_PROJECT_ID/rehabot-backend
gcloud run deploy rehabot-backend \
  --image gcr.io/YOUR_PROJECT_ID/rehabot-backend \
  --platform managed \
  --region us-central1 \
  --allow-unauthenticated
```

**Key Benefits:**
- Auto-scaling (scales to zero when not in use)
- Pay only for actual usage
- Automatic HTTPS
- Global availability
- Container-based deployment

### Frontend → Vercel

The frontend is optimized for Vercel deployment:

```bash
cd frontend

# Deploy via CLI
vercel

# Or connect GitHub repo to Vercel dashboard
```

**Key Benefits:**
- Automatic deployments on git push
- Global CDN
- Instant cache invalidation
- Preview deployments for PRs
- Zero configuration

## 🔧 Environment Variables

### Backend (.env)
```env
PORT=8080
NODE_ENV=production
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/rehabot
GEMINI_API_KEY=your_gemini_api_key
FRONTEND_URL=https://your-frontend.vercel.app
```

### Frontend (.env)
```env
VITE_API_URL=https://your-backend-url.run.app
```

## 📡 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/health` | Health check |
| POST | `/api/generate` | Generate AI routine |
| POST | `/api/save` | Save routine to database |
| GET | `/api/load/:id` | Load routine by ID |
| GET | `/api/routines` | Get all routines |
| DELETE | `/api/delete/:id` | Delete routine |

## 🛠️ Technology Stack

### Backend
- **Runtime**: Node.js 20
- **Framework**: Express.js
- **Database**: MongoDB Atlas
- **AI**: Google Gemini API
- **Language**: TypeScript
- **Container**: Docker
- **Deployment**: Google Cloud Run

### Frontend
- **Framework**: React 18
- **Build Tool**: Vite
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Library**: Radix UI + shadcn/ui
- **State**: TanStack Query
- **Animation**: Framer Motion
- **Deployment**: Vercel

## 📦 Database Schema

```typescript
{
  routine: {
    days: [
      {
        day: number,
        blocks: [
          {
            id: string,
            type: "motivational" | "exercise" | "cognitive",
            title: string,
            durationMinutes: number,
            difficulty: "easy" | "medium" | "hard",
            progress: number,
            steps: [
              {
                title: string,
                duration: number,
                voiceCue?: string
              }
            ]
          }
        ]
      }
    ]
  },
  metadata: {
    name: string,
    createdAt: Date,
    updatedAt: Date
  }
}
```

## 🔐 Security Best Practices

- ✅ Environment variables for sensitive data
- ✅ CORS configuration for API access
- ✅ MongoDB Atlas with network restrictions
- ✅ Non-root Docker user
- ✅ HTTPS-only in production
- ✅ Input validation with Zod
- ✅ Rate limiting (recommended to add)
- ✅ API key rotation (recommended)

## 📊 Monitoring

### Backend (Cloud Run)
```bash
# View logs
gcloud run logs tail rehabot-backend

# Monitor metrics
gcloud run services describe rehabot-backend
```

### Frontend (Vercel)
- Built-in analytics dashboard
- Real-time deployment logs
- Performance metrics

## 🧪 Testing

### Backend
```bash
cd backend
npm run check  # TypeScript type checking
```

### Frontend
```bash
cd frontend
npm run check  # TypeScript type checking
npm run build  # Production build test
```

## 🔄 CI/CD Pipeline

### Recommended Setup

1. **GitHub Actions** for automated testing
2. **Cloud Build** for backend Docker builds
3. **Vercel** automatic deployments for frontend

Example workflow:
- Push to `main` → Deploy to production
- Push to `develop` → Deploy to staging
- Open PR → Create preview deployment

## 💰 Cost Estimation

### Backend (Google Cloud Run)
- **Free tier**: 2 million requests/month
- **Pay-as-you-go**: $0.00002400 per request
- **Memory**: $0.0000025 per GB-second
- **Estimated**: $5-20/month for moderate traffic

### Frontend (Vercel)
- **Hobby tier**: Free for personal projects
- **Pro tier**: $20/month for commercial use
- **Bandwidth**: 100GB included

### Database (MongoDB Atlas)
- **Free tier**: M0 (512MB storage, shared)
- **Paid tier**: Starts at $9/month (M10)

### AI (Google Gemini)
- **Free tier**: Available with limits
- **Pay-as-you-go**: Check current pricing

**Total estimated cost**: $0-50/month depending on usage

## 🐛 Troubleshooting

### Common Issues

**Backend not connecting to MongoDB**
- Verify MongoDB URI format
- Check network access in MongoDB Atlas
- Ensure IP whitelist includes Cloud Run IPs

**Frontend can't reach backend**
- Verify `VITE_API_URL` is set correctly
- Check CORS settings in backend
- Ensure backend is deployed and running

**Docker build fails**
- Check Dockerfile syntax
- Verify all dependencies in package.json
- Review Cloud Build logs

## 📝 Development Workflow

1. **Clone repository**
   ```bash
   git clone https://github.com/yourusername/rehabotai.git
   cd rehabotai
   ```

2. **Setup backend**
   ```bash
   cd backend
   npm install
   cp .env.example .env
   # Configure .env
   npm run dev
   ```

3. **Setup frontend** (new terminal)
   ```bash
   cd frontend
   npm install
   cp .env.example .env
   # Configure .env
   npm run dev
   ```

4. **Make changes and test**

5. **Deploy**
   ```bash
   # Backend
   cd backend
   gcloud run deploy

   # Frontend
   cd frontend
   vercel --prod
   ```

## 🤝 Contributing

Contributions are welcome! Please:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

MIT License - see LICENSE file for details

## 🙏 Acknowledgments

- Google Gemini AI for intelligent routine generation
- MongoDB Atlas for cloud database
- Vercel for frontend hosting
- Google Cloud Run for backend hosting
- shadcn/ui for beautiful UI components

## 📞 Support

- 📧 Email: support@rehabot.com
- 🐛 Issues: [GitHub Issues](https://github.com/yourusername/rehabotai/issues)
- 📚 Docs: See README files in backend/ and frontend/

## 🗺️ Roadmap

- [ ] Add user authentication
- [ ] Implement routine sharing
- [ ] Mobile app (React Native)
- [ ] Video demonstrations for exercises
- [ ] Progress analytics and insights
- [ ] Multi-language support
- [ ] Integration with wearables

---

Made with ❤️ for recovery and rehabilitation
