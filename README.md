# Helplytics AI

A community help-exchange platform built for the SMIT Grand Coding Night (April 2026) hackathon.

## Tech Stack

- **Frontend:** Next.js 16 (App Router), TypeScript, Tailwind CSS v4
- **Backend:** Python FastAPI (REST API)
- **Database:** NeonDB (serverless Postgres) via Prisma
- **Auth:** Clerk (email/password + role selection)
- **ORM:** Prisma (frontend) + SQLAlchemy (backend)

## Architecture

```
helpytics-ai/
├── frontend/          # Next.js app
│   ├── src/
│   │   ├── app/       # App Router pages
│   │   ├── components/# Reusable UI components
│   │   └── lib/       # API client, utils
│   └── prisma/        # Prisma schema
└── backend/           # FastAPI backend
    ├── main.py        # FastAPI app + routes
    ├── models.py      # SQLAlchemy models
    ├── schemas.py     # Pydantic schemas
    ├── ai_features.py # Rule-based AI logic
    ├── database.py    # DB connection
    └── seed.py        # Seed script
```

## AI Features

All AI features are implemented as rule-based/keyword-based logic in the FastAPI backend:

1. **Auto-Categorization** (`POST /api/ai/categorize`) — Matches description against category taxonomy
2. **Tag Suggestions** (`POST /api/ai/suggest-tags`) — Extracts relevant keywords from content
3. **Urgency Detection** (`POST /api/ai/detect-urgency`) — Scans for urgency keywords and patterns
4. **Description Rewriting** (`POST /api/ai/rewrite`) — Reformats into problem/context/ask structure
5. **Skill Suggestions** (`POST /api/ai/suggest-skills`) — Matches against skill graph for adjacent skills
6. **AI Insights** (`GET /api/ai/insights`) — Aggregated community analytics

## Setup

### Frontend
```bash
cd frontend
npm install
cp .env.example .env  # Fill in Clerk keys and DATABASE_URL
npx prisma generate
npm run dev
```

### Backend
```bash
cd backend
python -m venv venv
source venv/bin/activate  # or venv\Scripts\activate on Windows
pip install -r requirements.txt
cp .env.example .env  # Fill in DATABASE_URL
python seed.py  # Seed demo data
uvicorn main:app --reload --port 8000
```

### Environment Variables

**Frontend (.env)**
- `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` — From Clerk dashboard
- `CLERK_SECRET_KEY` — From Clerk dashboard
- `DATABASE_URL` — NeonDB connection string
- `NEXT_PUBLIC_API_URL` — Backend URL (default: http://localhost:8000/api)

**Backend (.env)**
- `DATABASE_URL` — Same NeonDB connection string

## Pages

| Route | Description |
|-------|-------------|
| `/` | Landing page with hero, features, CTA |
| `/sign-in`, `/sign-up` | Clerk-powered auth |
| `/onboarding` | Role selection, skills, interests, location |
| `/dashboard` | Stats, recent requests, AI insights |
| `/explore` | Browse all open requests with filters |
| `/requests/new` | Create a new help request with AI tools |
| `/requests/[id]` | Request detail, helpers, actions |
| `/messages` | Conversation list + messaging thread |
| `/leaderboard` | Ranked helpers by trust score |
| `/ai-center` | Aggregated AI insights dashboard |
| `/notifications` | Notification feed |
| `/profile/[id]` | User profile, badges, history |
| `/admin` | Admin panel (analytics, moderation) |

## Bonus Features

- **Trust Score System** — Increment on solved requests, positive ratings, account age
- **Leaderboard** — Ranked by trust score with badge display
- **AI Suggestion Feature** — Skill/interest suggestions during onboarding
- **Dark Mode** — Full dark mode support from day one
- **Responsive Design** — Mobile-first with sidebar + mobile nav

## License

MIT
