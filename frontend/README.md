# RehaBot Frontend

Frontend application for RehaBot - AI-powered Rehabilitation Assistant

## Tech Stack

- **Framework**: React 18
- **Build Tool**: Vite
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: Radix UI + shadcn/ui
- **State Management**: TanStack Query
- **Animations**: Framer Motion
- **Routing**: Wouter
- **Deployment**: Vercel

## Features

- AI-powered rehabilitation routine generation
- Interactive routine editor and runner
- Progress tracking
- Export to PDF and JSON
- Dark/Light theme support
- Responsive design
- Real-time routine execution with voice cues

## Prerequisites

- Node.js 18 or higher
- npm or yarn
- Backend API deployed (see backend README)

## Local Development Setup

### 1. Install Dependencies

```bash
cd frontend
npm install
```

### 2. Environment Configuration

Create a `.env` file in the frontend directory:

```env
VITE_API_URL=http://localhost:8080
```

For production, use your Cloud Run backend URL:
```env
VITE_API_URL=https://your-backend-url.run.app
```

### 3. Run Development Server

```bash
npm run dev
```

The application will start on `http://localhost:3000`

### 4. Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Project Structure

```
frontend/
├── src/
│   ├── components/
│   │   ├── ui/              # Reusable UI components (shadcn/ui)
│   │   ├── Header.tsx       # App header
│   │   ├── OnboardingModal.tsx  # User input form
│   │   ├── RoutineCard.tsx  # Routine display card
│   │   ├── EditorModal.tsx  # Routine editor
│   │   ├── RunMode.tsx      # Interactive routine runner
│   │   └── EmptyState.tsx   # Empty state UI
│   ├── pages/
│   │   ├── Home.tsx         # Main application page
│   │   └── not-found.tsx    # 404 page
│   ├── lib/
│   │   ├── api.ts           # API configuration
│   │   ├── queryClient.ts   # TanStack Query setup
│   │   └── utils.ts         # Utility functions
│   ├── hooks/
│   │   ├── use-toast.ts     # Toast notifications
│   │   └── use-mobile.tsx   # Mobile detection
│   ├── App.tsx              # Root component
│   ├── main.tsx             # Entry point
│   └── index.css            # Global styles
├── public/                  # Static assets
├── index.html               # HTML template
├── vite.config.ts           # Vite configuration
├── tailwind.config.ts       # Tailwind CSS config
├── tsconfig.json            # TypeScript config
├── vercel.json              # Vercel deployment config
├── package.json
└── .env.example
```

## Vercel Deployment

### Option 1: Deploy via Vercel CLI

#### 1. Install Vercel CLI

```bash
npm install -g vercel
```

#### 2. Login to Vercel

```bash
vercel login
```

#### 3. Deploy

```bash
cd frontend
vercel
```

Follow the prompts:
- Set up and deploy? **Y**
- Which scope? Select your account
- Link to existing project? **N**
- What's your project's name? **rehabot-frontend**
- In which directory is your code located? **.**
- Want to override the settings? **N**

#### 4. Set Environment Variables

```bash
vercel env add VITE_API_URL production
```

Enter your backend URL when prompted: `https://your-backend-url.run.app`

#### 5. Deploy to Production

```bash
vercel --prod
```

### Option 2: Deploy via Vercel Dashboard

#### 1. Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/yourusername/rehabot-frontend.git
git push -u origin main
```

#### 2. Import to Vercel

1. Go to [Vercel Dashboard](https://vercel.com/dashboard)
2. Click "Add New Project"
3. Import your GitHub repository
4. Configure project:
   - **Framework Preset**: Vite
   - **Root Directory**: `frontend` (if in monorepo) or `.` (if standalone)
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
   - **Install Command**: `npm install`

#### 3. Set Environment Variables

In the Vercel project settings:
1. Go to "Settings" → "Environment Variables"
2. Add variable:
   - **Name**: `VITE_API_URL`
   - **Value**: `https://your-backend-url.run.app`
   - **Environment**: Production, Preview, Development

#### 4. Deploy

Click "Deploy" and Vercel will build and deploy your application.

Your app will be available at: `https://your-project-name.vercel.app`

### Option 3: Automatic Deployments

Vercel automatically deploys when you push to your repository:

- **Push to main**: Deploys to production
- **Push to other branches**: Creates preview deployments
- **Pull requests**: Automatic preview deployments

## Environment Variables

### Development
```env
VITE_API_URL=http://localhost:8080
```

### Production
```env
VITE_API_URL=https://your-backend-url.run.app
```

**Important**: 
- Environment variables must be prefixed with `VITE_` to be accessible in the browser
- Set these in Vercel dashboard or `.env` file (never commit `.env` to git)
- Rebuild and redeploy after changing environment variables

## Custom Domain

### Add Custom Domain in Vercel

1. Go to your project in Vercel Dashboard
2. Navigate to "Settings" → "Domains"
3. Add your domain
4. Update DNS records as instructed:
   - Add A record or CNAME pointing to Vercel
5. SSL certificate will be automatically provisioned

## Build Configuration

The `vercel.json` file configures the deployment:

```json
{
  "version": 2,
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "installCommand": "npm install",
  "framework": "vite",
  "rewrites": [
    {
      "source": "/(.*)",
      "destination": "/index.html"
    }
  ]
}
```

This ensures:
- Vite build process is used
- SPA routing works correctly
- All routes serve `index.html`

## Performance Optimization

### Implemented Optimizations

1. **Code Splitting**: Vite automatically splits code by routes
2. **Tree Shaking**: Unused code is removed
3. **Minification**: Production builds are minified
4. **Image Optimization**: Vercel optimizes images automatically
5. **Edge Network**: Vercel serves from global CDN

### Further Optimizations

```typescript
// Lazy load routes
const Home = lazy(() => import('./pages/Home'));

// Memoize expensive components
const MemoizedCard = memo(RoutineCard);

// Use React Query for data caching
const { data } = useQuery({
  queryKey: ['routine', id],
  queryFn: fetchRoutine,
  staleTime: 5 * 60 * 1000, // 5 minutes
});
```

## Monitoring and Analytics

### Add Vercel Analytics

```bash
npm install @vercel/analytics
```

```typescript
// main.tsx
import { Analytics } from '@vercel/analytics/react';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <>
    <App />
    <Analytics />
  </>
);
```

### View Analytics

Go to your Vercel project → "Analytics" tab

## CI/CD with GitHub Actions

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to Vercel

on:
  push:
    branches:
      - main
    paths:
      - 'frontend/**'

jobs:
  deploy:
    runs-on: ubuntu-latest
    
    steps:
      - uses: actions/checkout@v3
      
      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '20'
          cache: 'npm'
          cache-dependency-path: frontend/package-lock.json
      
      - name: Install dependencies
        working-directory: frontend
        run: npm ci
      
      - name: Build
        working-directory: frontend
        run: npm run build
        env:
          VITE_API_URL: ${{ secrets.VITE_API_URL }}
      
      - name: Deploy to Vercel
        uses: amondnet/vercel-action@v25
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.VERCEL_ORG_ID }}
          vercel-project-id: ${{ secrets.VERCEL_PROJECT_ID }}
          working-directory: frontend
```

## Troubleshooting

### Build Failures

**Error**: "Module not found"
- Solution: Run `npm install` and ensure all dependencies are in `package.json`

**Error**: Environment variable not defined
- Solution: Check that `VITE_API_URL` is set in Vercel environment variables

### API Connection Issues

**Error**: CORS errors
- Solution: Ensure backend has correct `FRONTEND_URL` in environment variables
- Backend must allow your Vercel domain in CORS settings

**Error**: 404 on API calls
- Solution: Verify `VITE_API_URL` points to correct backend URL
- Check backend is deployed and running

### Routing Issues

**Error**: 404 on page refresh
- Solution: Ensure `vercel.json` has correct rewrites configuration
- All routes should redirect to `index.html`

## Development Tips

### Hot Module Replacement

Vite provides instant HMR. Changes appear immediately without full page reload.

### TypeScript Checking

```bash
npm run check
```

### VS Code Setup

Recommended extensions:
- ESLint
- Prettier
- Tailwind CSS IntelliSense
- TypeScript Vue Plugin (Volar)

## Testing

### Run Tests

```bash
npm run test
```

### Component Testing

Use React Testing Library:

```typescript
import { render, screen } from '@testing-library/react';
import { Header } from './Header';

test('renders header', () => {
  render(<Header />);
  expect(screen.getByText(/RehaBot/i)).toBeInTheDocument();
});
```

## Accessibility

- Semantic HTML
- ARIA labels on interactive elements
- Keyboard navigation support
- Screen reader friendly
- Color contrast compliance

## Browser Support

- Chrome/Edge (last 2 versions)
- Firefox (last 2 versions)
- Safari (last 2 versions)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Contributing

1. Fork the repository
2. Create feature branch: `git checkout -b feature/amazing-feature`
3. Commit changes: `git commit -m 'Add amazing feature'`
4. Push to branch: `git push origin feature/amazing-feature`
5. Open Pull Request

## Support

For issues or questions, please create an issue in the repository.

## License

MIT
