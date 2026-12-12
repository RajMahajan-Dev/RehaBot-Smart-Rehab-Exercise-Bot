<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:14532d,100:65a30d&height=180&section=header&text=RehaBot&fontSize=64&fontColor=ffffff&animation=fadeIn&fontAlignY=38&desc=AI%20for%20Recovery&descAlignY=58&descSize=20" alt="RehaBot banner" />

<img src="https://readme-typing-svg.demolab.com?font=Space+Grotesk&size=20&pause=900&color=65A30D&center=true&vCenter=true&width=720&lines=AI-generated+3-day+rehab+routines;Guided+timer+with+voice+cues;React+%2B+TypeScript+%2B+Gemini+API" alt="RehaBot typing animation" />

<br/>

[![Live Demo](https://img.shields.io/badge/Live%20Demo-rehabot.rajmahajan.qzz.io-65a30d?style=for-the-badge&logo=vercel&logoColor=white)](https://rehabot.rajmahajan.qzz.io/)
[![GitHub](https://img.shields.io/badge/GitHub-RajMahajan--Dev-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/RajMahajan-Dev/RehaBot-Smart-Rehab-Exercise-Bot)
[![Gemini](https://img.shields.io/badge/AI-Google%20Gemini-4285F4?style=for-the-badge&logo=googlegemini&logoColor=white)](https://ai.google.dev/)
[![Health](https://img.shields.io/badge/API-Health%20Check-0ea5e9?style=for-the-badge&logo=fastapi&logoColor=white)](https://rehabot.rajmahajan.qzz.io/api/health)

<img src="https://skillicons.dev/icons?i=react,ts,vite,tailwind,nodejs,express,mongodb,vercel,github&perline=9" alt="Tech stack icons" />

</div>


AI-powered rehabilitation assistant that generates a personalised 3-day recovery plan from your injury, mobility level, available time, intensity and goals, then guides you through it with a step-by-step timer and voice cues.

![RehaBot routines dashboard](docs/screenshot.svg)

## 🔗 Links

| | |
|---|---|
| **Live demo** | https://rehabot.rajmahajan.qzz.io/ |
| **GitHub** | https://github.com/RajMahajan-Dev/RehaBot-Smart-Rehab-Exercise-Bot |
| **Health check** | https://rehabot.rajmahajan.qzz.io/api/health |

## 🎮 Try the demo

Open the live demo and sign in with the public demo account shown on the login screen:

- **Demo ID:** `demo@rehabot.app`
- **Password:** `rehabot123`

A sample routine is loaded after login so the output is visible immediately. Click **Generate New Routine**, answer the five questions (demo answer chips like Knee, Shoulder and Walk without pain fill each field in one tap), and Gemini generates a fresh plan from your inputs.

## ✨ What it does

- **AI routine generation:** Google Gemini (`gemini-2.5-flash`) creates exactly 3 days, each with a motivational, an exercise and a cognitive block, sized to your daily time budget. Input and AI output are both validated server-side before anything reaches the UI.
- **Guided flow:** a numbered flow line (generate, start, follow the timer, mark complete, move to the next card, export) plus Step badges on every card, so the order is always obvious.
- **Run mode:** circular ring timer per step, tappable step chips, previous/next step, restart step, spoken voice cues, mark complete, and a Next routine button that walks the whole plan.
- **Routine management:** edit, delete and progress tracking on equal-size aligned cards, persisted in the browser.
- **Import / export:** download routines as JSON or a formatted PDF, or import a JSON routine back in.
- **Light and dark mode:** full theme support with readable contrast, visible borders and layered shadows in both.

## ⚙️ How it works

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

## 📡 API

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/health` | Service status and whether AI is configured |
| `POST` | `/api/generate` | Generate a 3-day routine from the five onboarding answers |
| `POST` | `/api/save` | Validate and acknowledge a generated routine |

## 🛠️ Skills and tech used

<div align="center">

![React](https://img.shields.io/badge/React-20232A?style=flat-square&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat-square&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?style=flat-square&logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=flat-square&logo=mongodb&logoColor=white)
![Google Gemini](https://img.shields.io/badge/Google%20Gemini-4285F4?style=flat-square&logo=googlegemini&logoColor=white)
![Vercel](https://img.shields.io/badge/Vercel-000000?style=flat-square&logo=vercel&logoColor=white)
![GitHub](https://img.shields.io/badge/GitHub-181717?style=flat-square&logo=github&logoColor=white)

</div>

| Area | Skills |
|---|---|
| 🎨 Frontend | React 18, TypeScript, Vite, Tailwind CSS, shadcn/ui, Radix UI, Framer Motion, TanStack Query, Wouter |
| 🤖 AI | Google Gemini API, prompt engineering, structured JSON output, response validation and normalisation |
| 🔌 Backend | Node.js, Vercel serverless functions, REST API design, Express (original backend) |
| 🗄️ Data | Browser `localStorage` persistence, MongoDB + Mongoose (original backend), Zod schemas |
| 🌐 Browser APIs | Web Speech API for voice cues, jsPDF for PDF export, File API for JSON import/export |
| 🚀 Deployment | Vercel (single deployment, serverless + static), environment-variable secret management, GitHub |
| 💡 UX | Demo login for recruiters, guided flow design, dark/light theming, responsive layout |

## 🗂️ Project structure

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

## 📝 Notes

- The demo login is intentionally public for recruiters; it is a demo gate, not account security.
- The Gemini API key lives only in a server-side environment variable and is never exposed to the browser.
- Generated routines are general wellness guidance, not medical advice.

<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:65a30d,100:14532d&height=90&section=footer" alt="footer wave" />

Built by [Raj Mahajan](https://github.com/RajMahajan-Dev) · [Live demo](https://rehabot.rajmahajan.qzz.io/)

</div>
