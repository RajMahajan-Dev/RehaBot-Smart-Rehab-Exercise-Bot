# RehaBot: AI for Recovery

AI-powered rehabilitation assistant that generates a personalised 3-day recovery plan from your injury, mobility level, available time, intensity and goals, then guides you through it with a step-by-step timer and voice cues.

![RehaBot routines dashboard](docs/screenshot.svg)

## Links

| | |
|---|---|
| **Live demo** | https://rehabot.rajmahajan.qzz.io/ |
| **GitHub** | https://github.com/RajMahajan-Dev/RehaBot-Smart-Rehab-Exercise-Bot |
| **Health check** | https://rehabot.rajmahajan.qzz.io/api/health |

## Try the demo

Open the live demo and sign in with the public demo account shown on the login screen:

- **Demo ID:** `demo@rehabot.app`
- **Password:** `rehabot123`

A sample routine is loaded after login so the output is visible immediately. Click **Generate New Routine**, answer the five questions (demo answer chips like Knee, Shoulder and Walk without pain fill each field in one tap), and Gemini generates a fresh plan from your inputs.

## What it does

- **AI routine generation:** Google Gemini (`gemini-2.5-flash`) creates exactly 3 days, each with a motivational, an exercise and a cognitive block, sized to your daily time budget. Input and AI output are both validated server-side before anything reaches the UI.
- **Guided flow:** a numbered flow line (generate, start, follow the timer, mark complete, move to the next card, export) plus Step badges on every card, so the order is always obvious.
- **Run mode:** circular ring timer per step, tappable step chips, previous/next step, restart step, spoken voice cues, mark complete, and a Next routine button that walks the whole plan.
- **Routine management:** edit, delete and progress tracking on equal-size aligned cards, persisted in the browser.
- **Import / export:** download routines as JSON or a formatted PDF, or import a JSON routine back in.
- **Light and dark mode:** full theme support with readable contrast, visible borders and layered shadows in both.

## How it works

One free Vercel deployment serves everything. The React app and the AI backend share the same domain, so there is no separate backend server and no database to maintain.

```text
Browser (React + Vite)
   |
   |  POST /api/generate  { injuryType, mobilityLevel, dailyTime, intensity, goals }
   v
Vercel serverless function (frontend/api/generate.js)
   |  prompt + schema validation, GEMINI_API_KEY stays server-side
   v
Google Gemini API  ->  3-day routine JSON  ->  validated  ->  routine cards
```

Routines persist in `localStorage`. The older Express + MongoDB backend in `backend/` is kept in the repo as the original full-stack version.

## API

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/health` | Service status and whether AI is configured |
| `POST` | `/api/generate` | Generate a 3-day routine from the five onboarding answers |
| `POST` | `/api/save` | Validate and acknowledge a generated routine |

## Skills and tech used

| Area | Skills |
|---|---|
| Frontend | React 18, TypeScript, Vite, Tailwind CSS, shadcn/ui, Radix UI, Framer Motion, TanStack Query, Wouter |
| AI | Google Gemini API, prompt engineering, structured JSON output, response validation and normalisation |
| Backend | Node.js, Vercel serverless functions, REST API design, Express (original backend) |
| Data | Browser `localStorage` persistence, MongoDB + Mongoose (original backend), Zod schemas |
| Browser APIs | Web Speech API for voice cues, jsPDF for PDF export, File API for JSON import/export |
| Deployment | Vercel (single deployment, serverless + static), environment-variable secret management, GitHub |
| UX | Demo login for recruiters, guided flow design, dark/light theming, responsive layout |

## Project structure

```text
RehaBot-Smart-Rehab-Exercise-Bot/
├── README.md
├── docs/
│   └── screenshot.svg            # Dashboard screenshot shown above
├── frontend/                     # Live app, Vercel project root
│   ├── api/
│   │   ├── generate.js           # Gemini routine generation (serverless)
│   │   ├── health.js             # Health + AI-configured check
│   │   └── save.js               # Routine save acknowledgement
│   ├── src/
│   │   ├── components/
│   │   │   ├── DemoLogin.tsx     # Public demo login gate
│   │   │   ├── OnboardingModal.tsx  # 5-step input flow with demo chips
│   │   │   ├── RoutineCard.tsx   # Aligned routine cards with Step badges
│   │   │   ├── RunMode.tsx       # Ring timer, voice cues, next routine
│   │   │   ├── EditorModal.tsx   # Edit a routine block
│   │   │   ├── Header.tsx        # Title, theme switch, logout
│   │   │   └── ui/               # shadcn/ui primitives
│   │   ├── lib/
│   │   │   ├── api.ts            # Same-origin /api endpoints
│   │   │   └── sampleRoutine.ts  # Sample output shown on first login
│   │   ├── pages/
│   │   │   └── Home.tsx          # Dashboard, flow line, import/export
│   │   ├── App.tsx               # Demo gate + routing
│   │   └── index.css             # Light/dark theme tokens and shadows
│   ├── vercel.json               # SPA rewrite that excludes /api
│   └── package.json
├── backend/                      # Original Express + MongoDB backend
│   └── src/
│       ├── routes/api.ts         # generate / save / load / routines
│       ├── services/gemini.ts    # Original Gemini prompt and call
│       ├── services/storage.ts   # MongoDB routine storage
│       └── models/Routine.ts     # Mongoose routine schema
├── client/ + server/ + shared/   # Original Replit version, kept for reference
└── data/routines/                # Sample generated routines (JSON)
```

## Notes

- The demo login is intentionally public for recruiters; it is a demo gate, not account security.
- The Gemini API key lives only in a server-side environment variable and is never exposed to the browser.
- Generated routines are general wellness guidance, not medical advice.
