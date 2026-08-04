# Helplytics AI — How to Use

A complete guide to setting up, running, and using the Helplytics AI community help-exchange platform.

---

## Table of Contents

1. [Prerequisites](#prerequisites)
2. [Project Setup](#project-setup)
3. [Environment Configuration](#environment-configuration)
4. [Running the Application](#running-the-application)
5. [User Registration & Onboarding](#user-registration--onboarding)
6. [Core Features Walkthrough](#core-features-walkthrough)
7. [AI Features](#ai-features)
8. [Admin Panel](#admin-panel)
9. [API Reference](#api-reference)
10. [Deployment](#deployment)
11. [Troubleshooting](#troubleshooting)

---

## Prerequisites

Before you begin, ensure you have the following installed on your system:

| Tool | Minimum Version | Check Command |
|------|----------------|---------------|
| Node.js | 18.0+ | `node --version` |
| npm | 9.0+ | `npm --version` |
| Python | 3.10+ | `python --version` |
| pip | 22.0+ | `pip --version` |

You will also need:

- A **Clerk account** (free tier works) for authentication — [clerk.com](https://clerk.com)
- A **NeonDB account** (free tier works) for the database — [neon.tech](https://neon.tech)
- A **Google AI Studio account** (free tier works) for AI features — [aistudio.google.com](https://aistudio.google.com)
- Optionally, a **Vercel account** for frontend deployment — [vercel.com](https://vercel.com)

---

## Project Setup

### 1. Clone the Repository

```bash
git clone https://github.com/your-org/helplytics-ai.git
cd helplytics-ai
```

### 2. Install Frontend Dependencies

```bash
cd frontend
npm install
```

This installs:
- `next`, `react`, `react-dom` — Core framework
- `@clerk/nextjs`, `@clerk/themes` — Authentication
- `@prisma/client`, `prisma` — Database ORM
- `lucide-react` — Icons
- `clsx`, `tailwind-merge` — Utility CSS

### 3. Install Backend Dependencies

**Option A: Using a virtual environment (recommended)**

```bash
cd backend
python -m venv venv

# On macOS/Linux:
source venv/bin/activate

# On Windows:
venv\Scripts\activate

pip install -r requirements.txt
```

**Option B: Install globally**

```bash
cd backend
pip install -r requirements.txt
```

### 4. Set Up the Database

#### Option A: SQLite (local development — zero config)

No setup needed. The backend uses SQLite by default when no `DATABASE_URL` is provided. A `helplytics.db` file will be created automatically.

#### Option B: NeonDB (production)

1. Create a free account at [neon.tech](https://neon.tech)
2. Create a new project
3. Copy the connection string from the dashboard
4. It looks like: `postgresql://user:password@ep-xxx.us-east-2.aws.neon.tech/helplytics?sslmode=require`

---

## Environment Configuration

### Frontend `.env`

Navigate to `frontend/` and copy the example:

```bash
cp .env.example .env
```

Edit `frontend/.env` with your values:

```env
# Clerk Authentication
# Get these from https://dashboard.clerk.com → Your App → API Keys
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_xxxxxxxxxxxxxxxx
CLERK_SECRET_KEY=sk_test_xxxxxxxxxxxxxxxx

# Clerk Routes
NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up
NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL=/dashboard
NEXT_PUBLIC_CLERK_AFTER_SIGN_UP_URL=/onboarding

# Database
# For SQLite (local): leave empty or omit
# For NeonDB: paste your connection string
DATABASE_URL=postgresql://user:password@ep-xxx.us-east-2.aws.neon.tech/helplytics?sslmode=require

# Backend API URL
NEXT_PUBLIC_API_URL=http://localhost:8000/api
```

### Backend `.env`

Navigate to `backend/` and copy the example:

```bash
cp .env.example .env
```

Edit `backend/.env`:

```env
# For local SQLite development, leave DATABASE_URL empty or omit it
DATABASE_URL=

# For NeonDB:
# DATABASE_URL=postgresql://user:password@ep-xxx.us-east-2.aws.neon.tech/helplytics?sslmode=require

# Gemini AI API Key (required for AI features)
# Get yours free at: https://aistudio.google.com/apikey
GEMINI_API_KEY=your_gemini_api_key_here
```

### Setting Up Clerk

1. Go to [clerk.com](https://clerk.com) and create an account
2. Create a new application
3. Choose **Email** as the first authentication method
4. Copy the **Publishable Key** and **Secret Key** from the API Keys page
5. In Clerk Dashboard → **Configure** → **Webhooks**, add a new webhook:
   - URL: `http://localhost:3000/api/webhook`
   - Events: `user.created`, `user.updated`
6. Copy the **Signing Secret** and add it to your backend `.env` as `CLERK_WEBHOOK_SECRET`

### Setting Up Gemini AI

1. Go to [Google AI Studio](https://aistudio.google.com) and sign in with your Google account
2. Click **"Get API Key"** in the left sidebar
3. Click **"Create API Key"** to generate a new key
4. Copy the API key
5. Open `backend/.env` and add:
   ```
   GEMINI_API_KEY=your_copied_api_key_here
   ```
6. The AI features will now use Gemini `gemini-2.5-flash` for intelligent responses

**Note:** The free tier includes 15 RPM (requests per minute) and 1M tokens/day — more than enough for development. If no API key is set, AI features fall back to built-in rule-based logic.

---

## Running the Application

### Start Both Services

Open two terminal windows:

**Terminal 1 — Frontend (Next.js):**

```bash
cd frontend
npm run dev
```

The frontend starts at **http://localhost:3000**

**Terminal 2 — Backend (FastAPI):**

```bash
cd backend

# If using virtual environment:
source venv/bin/activate  # macOS/Linux
# or
venv\Scripts\activate     # Windows

uvicorn main:app --reload --port 8000
```

The backend API starts at **http://localhost:8000**

API docs are available at **http://localhost:8000/docs** (Swagger UI)

### Seed Demo Data

To populate the database with realistic demo data (10 users, 15 requests, 5 messages, 6 badges):

```bash
cd backend
python seed.py
```

This creates:
- 10 demo users with various skills and trust scores
- 15 help requests across categories (Programming, Data Science, Design, Math, Career, Writing)
- Helper responses and messages between users
- 6 achievement badges

### Verify Everything Works

1. Open **http://localhost:3000** in your browser
2. You should see the landing page
3. Click **"Get Started"** to begin registration
4. The backend API should respond at **http://localhost:8000/api/health**

---

## User Registration & Onboarding

### Step 1: Create an Account

1. Navigate to **http://localhost:3000**
2. Click **"Get Started"** in the navigation bar
3. On the sign-up page, enter your:
   - First name
   - Last name
   - Email address
   - Password
4. Click **"Continue"**
5. Check your email for a verification code
6. Enter the code to verify your account

### Step 2: Complete Onboarding

After email verification, you'll be redirected to the onboarding page:

**Step 2a — Choose Your Role:**

| Role | Description |
|------|-------------|
| **Need Help** | You want to find help for problems |
| **Can Help** | You want to offer help with your skills |
| **Both** | You want to help others and get help when needed |

Select your role and click **"Continue"**.

**Step 2b — Add Skills:**

- Type skills you can offer help with (e.g., "JavaScript", "Python", "UI/UX Design")
- Press **Enter** or click the **+** button to add each skill
- Click suggested skills from the quick-add list
- Optionally click **"Get AI Suggestions"** to receive AI-recommended skills based on what you've entered

**Step 2c — Add Interests:**

- Type topics you want help with or learn about
- Use the same tag input pattern as skills

**Step 2d — Set Location (Optional):**

- Enter your city/region (e.g., "Islamabad, Pakistan")
- This helps find local help requests

Click **"Complete Setup"** to finish and go to your dashboard.

---

## Core Features Walkthrough

### Dashboard (`/dashboard`)

Your home screen after login. It shows:

- **Welcome message** with your name
- **Stats cards**: Requests Posted, Requests Helped, Trust Score, Active Chats
- **Recent Requests**: The 5 most recent requests in the community
- **Quick Actions**: Create Request, Browse Requests, Messages
- **AI Insights**: Personalized suggestions based on your skills

**Quick Actions:**
- Click **"New Request"** to create a help request
- Click **"Browse Requests"** to go to the Explore page
- Click any request in the list to view its details

### Explore Page (`/explore`)

Browse all open help requests from the community.

**Using Filters:**

1. **Search**: Type keywords to filter requests by title or description
2. **Category**: Click category buttons (Programming, Data Science, Design, Math, Language, Career, Writing, Other) to filter
3. **Urgency**: Click Low, Medium, or High to filter by urgency level
4. **Sort By**: Choose "Newest First" or "Most Urgent"

**Viewing a Request:**

- Click any request card to open the full detail page
- Each card shows: title, urgency badge, category, tags, and time since posted

### Create Request (`/requests/new`)

Post a new help request to the community.

**Form Fields:**

| Field | Required | Description |
|-------|----------|-------------|
| Title | Yes | Brief description of what you need help with |
| Description | Yes | Detailed explanation of your problem |
| Category | Yes | Select from: Programming, Data Science, Design, Writing, Math, Language, Career, Other |
| Urgency | Yes | Click Low, Medium, or High |
| Tags | No | Add relevant tags (press Enter to add) |

**Using AI Tools:**

1. **Auto-fill with AI**: Click this button after entering a title and description. The AI will:
   - Automatically detect and set the category
   - Detect urgency from your language
   - Suggest relevant tags

2. **Rewrite for Clarity**: Click this button to get an AI-suggested restructured description formatted as Problem → Context → What I Need. Click **"Use This"** to accept the suggestion.

**Example:**

```
Title: "Need help with React useEffect cleanup"
Description: "My component keeps re-rendering and I'm not sure how to properly 
clean up subscriptions in useEffect. I've tried returning a cleanup function 
but it doesn't work with my async API calls."

Category: [AI sets to "Programming"]
Urgency: [AI sets to "High"]  
Tags: [AI suggests: React, Next.js, Hooks, JavaScript, Cleanup]
```

Click **"Post Request"** to publish.

### Request Detail (`/requests/[id]`)

View full details of a help request.

**Page Layout:**

- **AI Summary bar**: One-line AI-generated summary at the top
- **Request info**: Title, status badge, urgency badge, category, time posted
- **Description**: Full problem description
- **Tags**: Clickable tag badges
- **Requester info**: Name, avatar, trust score

**Actions:**

| Button | Who Sees It | What It Does |
|--------|-------------|--------------|
| **"I Can Help"** | Helpers (not the requester) | Adds you to the helper list and notifies the requester |
| **"Mark as Solved"** | Requester only | Marks the request as solved and updates stats |
| **"You offered to help"** | You (after offering) | Badge confirming your offer |

**Helpers List:**

Shows everyone who has offered to help, with their name, trust score, and offer status (offered/accepted).

### Messaging (`/messages`)

Communicate with helpers and requesters.

**Layout:**

- **Left panel**: Conversation list showing the other person's name, request title, last message preview, and unread count
- **Right panel**: Active chat thread with message bubbles

**Sending Messages:**

1. Select a conversation from the left panel
2. Type your message in the input field at the bottom
3. Press **Enter** or click the **Send** button (paper plane icon)

**Message Features:**

- Your messages appear on the right (indigo background)
- Other person's messages appear on the left (gray background)
- Each message shows a timestamp
- Unread conversations show a badge with the count

### Leaderboard (`/leaderboard`)

See the top helpers in the community.

**Podium View:**

- Top 3 helpers displayed in cards with rank icons (crown, medals)
- Shows name, avatar, trust score, and requests solved

**Full Rankings:**

- All helpers ranked by trust score
- Each entry shows: rank number, avatar, name, badges, trust score, requests solved
- Badges include: "10+ Solved", "5+ Solved", "Active Helper", "Top 3"

### Profile (`/profile/[id]`)

View any user's profile.

**Sections:**

1. **Header**: Name, role badge, location, join date
2. **Trust Score**: Visual progress bar from 0 to 500 with tier label (Bronze/Silver/Gold)
3. **Skills**: List of skills as accent-colored badges
4. **Interests**: List of interests as badges
5. **Badges Grid**: 6 achievement badges (First Request, First Helper, 5 Requests Solved, 10 Requests Solved, Community Star, Trusted Helper) — earned badges are highlighted, unearned are dimmed
6. **Request History**: List of the user's requests with status

### Notifications (`/notifications`)

Stay updated on community activity.

**Notification Types:**

| Type | Icon | Example |
|------|------|---------|
| Match | 🎯 | "3 new requests match your skills in JavaScript" |
| Help Offer | 🤝 | "Sara Ali offered to help with your React hooks request" |
| Status Change | ✅ | "Your Python data analysis request was marked as solved" |
| Message | 💬 | "New message from Usman Raza on 'AWS deployment help'" |

**Actions:**

- Click a notification to mark it as read
- Click **"Mark all read"** to clear all unread notifications
- Use **All** / **Unread** tabs to filter

### AI Center (`/ai-center`)

AI-powered insights about the community.

**Dashboard Cards:**

- **Requests Match Your Skills**: Count of open requests matching your skill set
- **Community Resolution Rate**: Percentage of requests marked as solved
- **Total Requests This Month**: Monthly request volume

**Sections:**

- **Personalized Suggestion**: AI-generated recommendation based on your skills
- **Trending Categories**: Top 5 categories ranked by request volume with progress bars
- **AI Features Active**: Status of all 6 AI features

---

## AI Features

All AI features are powered by **Google Gemini `gemini-2.5-flash`**. If no API key is configured, they fall back to built-in rule-based logic automatically.

### Setting Up Your Gemini API Key

1. Visit [Google AI Studio](https://aistudio.google.com)
2. Sign in with your Google account
3. Click **"Get API Key"** → **"Create API Key"**
4. Copy the key and add it to `backend/.env`:
   ```
   GEMINI_API_KEY=AIzaSy...your_key_here
   ```
5. Restart the backend server

**Free tier limits:** 15 requests/minute, 1 million tokens/day — sufficient for development and demo purposes.

### How It Works

Each AI function sends a structured prompt to Gemini `gemini-2.5-flash` and parses the JSON response. If the API call fails (missing key, rate limit, network error), the system automatically falls back to the built-in rule-based logic — so the app always works, even offline.

### 1. Auto-Categorization (`POST /api/ai/categorize`)

**What it does:** Analyzes the title and description to determine the most relevant category.

**How it works:**
- Maintains keyword taxonomies for 7 categories: Programming, Data Science, Design, Writing, Math, Language, Career
- Scores each category based on keyword matches
- Returns the highest-scoring category with a confidence score (0.0–1.0)

**Example:**
```json
Input: { "title": "React hooks cleanup", "description": "useEffect memory leak in Next.js" }
Output: { "category": "Programming", "confidence": 0.85 }
```

### 2. Tag Suggestions (`POST /api/ai/suggest-tags`)

**What it does:** Extracts relevant keywords from the description and suggests 3–5 tags.

**How it works:**
- Scans description for known skill/technology keywords
- Falls back to most common meaningful words if few matches found
- Returns 3–5 relevant tags

**Example:**
```json
Input: { "description": "Python pandas groupby aggregation on student grades" }
Output: { "tags": ["python", "pandas", "data", "analysis", "grades"] }
```

### 3. Urgency Detection (`POST /api/ai/detect-urgency`)

**What it does:** Scans language cues to detect urgency level.

**How it works:**
- Matches against urgency keyword lists (high: "urgent", "asap", "deadline"; medium: "soon", "important"; low: "whenever", "no rush")
- Factors in exclamation marks (!!) and ALL CAPS usage
- Returns urgency level with confidence score

**Example:**
```json
Input: { "title": "URGENT: AWS deployment ASAP", "description": "Need help before tomorrow's deadline" }
Output: { "urgency": "high", "confidence": 0.9 }
```

### 4. Description Rewriting (`POST /api/ai/rewrite`)

**What it does:** Restructures the description into a clearer format.

**How it works:**
- Takes the raw title and description
- Formats into a structured template: **Problem** → **Context** → **What I Need**
- Returns the restructured version

**Example:**
```json
Input: {
  "title": "React hooks help",
  "description": "My useEffect keeps re-rendering"
}
Output: {
  "rewritten": "**Problem:** React hooks help\n\n**Context:** My useEffect keeps re-rendering\n\n**What I need:** I'm looking for guidance..."
}
```

### 5. Skill Suggestions (`POST /api/ai/suggest-skills`)

**What it does:** Suggests additional skills and interests based on what the user has already entered.

**How it works:**
- Maintains a skill graph mapping each skill to related skills
- Maintains an interest graph mapping interests to related skills
- Traverses the graph to find adjacent, unlisted skills and interests
- Returns up to 6 suggested skills and 5 suggested interests

**Example:**
```json
Input: { "skills": ["JavaScript"], "interests": ["Web Development"] }
Output: {
  "suggested_skills": ["TypeScript", "React", "Node.js", "Vue.js", "Angular", "Next.js"],
  "suggested_interests": ["Mobile Development", "Data Science", "Cloud Computing"]
}
```

### 6. AI Insights (`GET /api/ai/insights`)

**What it does:** Aggregates community data for the AI Center dashboard.

**Returns:**
- `trending_categories`: Top 5 categories by request count
- `matched_requests`: Number of open requests matching the user's skills
- `personalized_suggestion`: AI-generated recommendation

---

## Admin Panel (`/admin`)

Access the admin panel from the sidebar navigation.

**Note:** The admin panel is visible to all users in this demo. In production, it should be gated behind an `isAdmin` flag on the user record.

**Tabs:**

### Requests Tab

- Lists all requests in the system
- Shows title, category, urgency, and status badges
- Actions: Flag (warning icon) or Delete (trash icon) — UI only in demo

### Users Tab

- Lists all registered users
- Shows name, email, role, and trust score
- Admin badge displayed for admin users
- Actions: Delete — UI only in demo

### Analytics Tab

- **Resolution Rate**: Percentage of solved requests with visual progress bar
- **Category Distribution**: Breakdown of requests by category

---

## API Reference

The backend runs at `http://localhost:8000` and exposes these endpoints:

### Users

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/users` | Create or update a user (upsert by clerk_id) |
| `GET` | `/api/users` | List all users |
| `GET` | `/api/users/{clerk_id}` | Get user by Clerk ID |
| `PATCH` | `/api/users/{user_id}` | Update user fields |

### Requests

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/requests` | Create a new help request |
| `GET` | `/api/requests` | List requests (supports `?category=`, `?urgency=`, `?status=`, `?user_id=`, `?limit=`) |
| `GET` | `/api/requests/{id}` | Get request by ID |
| `PATCH` | `/api/requests/{id}` | Update request (including status) |

### Helper Responses

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/helper-responses` | Offer help on a request |
| `GET` | `/api/helper-responses?requestId=` | List helpers for a request |

### Messages

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/messages` | Send a message |
| `GET` | `/api/messages?requestId=` | Get messages for a request |
| `GET` | `/api/conversations/{user_id}` | Get user's conversations |

### Notifications

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/notifications?userId=` | Get user's notifications |
| `PATCH` | `/api/notifications/{id}/read` | Mark notification as read |

### Leaderboard

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/leaderboard` | Get ranked helpers by trust score |

### Badges

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/badges` | List all available badges |

### AI Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/ai/categorize` | Auto-categorize a request |
| `POST` | `/api/ai/suggest-tags` | Suggest tags from description |
| `POST` | `/api/ai/detect-urgency` | Detect urgency level |
| `POST` | `/api/ai/rewrite` | Rewrite description for clarity |
| `POST` | `/api/ai/suggest-skills` | Suggest skills and interests |
| `GET` | `/api/ai/insights` | Get aggregated AI insights |

### Health Check

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/health` | Returns `{"status": "ok"}` |

### Example API Calls

**Create a user:**
```bash
curl -X POST http://localhost:8000/api/users \
  -H "Content-Type: application/json" \
  -d '{"clerk_id":"user_123","name":"John Doe","email":"john@example.com","role":"both","skills":["JavaScript","React"]}'
```

**Create a request:**
```bash
curl -X POST http://localhost:8000/api/requests \
  -H "Content-Type: application/json" \
  -d '{"user_id":"user_123","title":"React hooks help","description":"useEffect cleanup not working","category":"Programming","urgency":"high","tags":["React","Hooks"]}'
```

**Auto-categorize:**
```bash
curl -X POST http://localhost:8000/api/ai/categorize \
  -H "Content-Type: application/json" \
  -d '{"title":"React hooks help","description":"useEffect cleanup not working in Next.js app"}'
```

---

## Deployment

### Frontend (Vercel)

1. Push your code to a GitHub repository
2. Go to [vercel.com](https://vercel.com) and import the repository
3. Set the **Root Directory** to `frontend`
4. Add environment variables in the Vercel dashboard (same as your `.env`)
5. Deploy — Vercel auto-detects Next.js

**Vercel Environment Variables:**
```
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_...
CLERK_SECRET_KEY=sk_test_...
DATABASE_URL=postgresql://...
NEXT_PUBLIC_API_URL=https://your-backend-url.railway.app/api
```

### Backend (Railway or Render)

**Railway:**

1. Go to [railway.app](https://railway.app)
2. Create a new project from your GitHub repo
3. Set the **Root Directory** to `backend`
4. Railway auto-detects Python and installs `requirements.txt`
5. Set the start command: `uvicorn main:app --host 0.0.0.0 --port $PORT`
6. Add environment variables

**Render:**

1. Go to [render.com](https://render.com)
2. Create a new **Web Service**
3. Connect your GitHub repo
4. Set **Root Directory** to `backend`
5. **Build Command**: `pip install -r requirements.txt`
6. **Start Command**: `uvicorn main:app --host 0.0.0.0 --port $PORT`
7. Add environment variables

**Backend Environment Variables (production):**
```
DATABASE_URL=postgresql://user:password@ep-xxx.us-east-2.aws.neon.tech/helplytics?sslmode=require
GEMINI_API_KEY=AIzaSy...your_key_here
```

### Database (NeonDB)

1. Create a NeonDB account at [neon.tech](https://neon.tech)
2. Create a new project
3. Copy the connection string
4. Add it as `DATABASE_URL` in both frontend and backend environment variables
5. The database tables are created automatically on first startup

---

## Troubleshooting

### "Module not found" errors

```bash
cd frontend
npm install
```

### Backend won't start

Check that Python packages are installed:
```bash
pip install -r requirements.txt
```

If using a virtual environment, make sure it's activated:
```bash
source venv/bin/activate  # macOS/Linux
venv\Scripts\activate     # Windows
```

### Database connection errors

- **Local development**: Leave `DATABASE_URL` empty to use SQLite (no setup needed)
- **NeonDB**: Ensure your IP is whitelisted in NeonDB dashboard → Settings → IP Allow
- **Connection timeout**: NeonDB free tier pauses after inactivity. Visit the NeonDB dashboard to wake it up.

### Frontend can't reach backend

1. Ensure the backend is running on port 8000
2. Check `NEXT_PUBLIC_API_URL` in `frontend/.env` matches `http://localhost:8000/api`
3. Check CORS — the backend allows all origins by default

### Clerk authentication not working

1. Verify your Clerk API keys are correct
2. Ensure the webhook URL is set correctly in Clerk dashboard
3. Check that the webhook signing secret matches `CLERK_WEBHOOK_SECRET` in backend `.env`
4. Make sure the middleware file (`src/middleware.ts`) is present

### Gemini AI not working

1. Verify `GEMINI_API_KEY` is set in `backend/.env`
2. Ensure the key starts with `AIzaSy...`
3. Check you haven't exceeded the free tier limits (15 RPM)
4. Restart the backend server after adding the key
5. Test the key directly:
   ```bash
   curl -X POST http://localhost:8000/api/ai/categorize \
     -H "Content-Type: application/json" \
     -d '{"title":"test","description":"test Python code"}'
   ```
6. If the key is invalid or missing, AI features fall back to rule-based logic automatically

### Build fails

```bash
cd frontend
rm -rf node_modules .next
npm install
npm run build
```

### Pages show empty states

This is normal for a fresh database. Run the seed script to populate demo data:

```bash
cd backend
python seed.py
```

---

## Project Architecture

```
helpytics-ai/
│
├── frontend/                          # Next.js 16 (App Router)
│   ├── src/
│   │   ├── app/
│   │   │   ├── layout.tsx            # Root layout with Clerk provider
│   │   │   ├── page.tsx              # Landing page (public)
│   │   │   ├── globals.css           # Tailwind v4 + design tokens
│   │   │   ├── (auth)/
│   │   │   │   ├── sign-in/[[...sign-in]]/page.tsx
│   │   │   │   └── sign-up/[[...sign-up]]/page.tsx
│   │   │   ├── (main)/
│   │   │   │   ├── dashboard/page.tsx
│   │   │   │   ├── explore/page.tsx
│   │   │   │   ├── requests/
│   │   │   │   │   ├── new/page.tsx
│   │   │   │   │   └── [id]/page.tsx
│   │   │   │   ├── messages/page.tsx
│   │   │   │   ├── leaderboard/page.tsx
│   │   │   │   ├── ai-center/page.tsx
│   │   │   │   ├── notifications/page.tsx
│   │   │   │   ├── profile/[id]/page.tsx
│   │   │   │   ├── onboarding/page.tsx
│   │   │   │   └── admin/page.tsx
│   │   │   └── api/webhook/route.ts  # Clerk webhook handler
│   │   ├── components/
│   │   │   ├── ui.tsx                # Card, Button, Badge, Avatar, etc.
│   │   │   ├── nav.tsx               # Sidebar + mobile nav
│   │   │   ├── clerk-provider.tsx    # Clerk context wrapper
│   │   │   └── app-layout.tsx        # Authenticated layout
│   │   ├── lib/
│   │   │   ├── api.ts                # Typed API client
│   │   │   └── utils.ts              # cn(), formatDate(), etc.
│   │   └── middleware.ts            # Clerk auth middleware
│   └── prisma/
│       └── schema.prisma             # Database schema
│
├── backend/                           # FastAPI (Python)
│   ├── main.py                       # All API routes
│   ├── models.py                     # SQLAlchemy models
│   ├── schemas.py                    # Pydantic request/response schemas
│   ├── ai_features.py                # Gemini AI + rule-based fallbacks
│   ├── database.py                   # Engine + session management
│   ├── seed.py                       # Demo data seeder
│   ├── requirements.txt              # Python dependencies
│   └── .env                          # Environment variables
│
└── README.md                          # Project documentation
```

---

## Design System

The UI follows a Notion/Linear-inspired design:

| Token | Light Mode | Dark Mode |
|-------|-----------|-----------|
| Background | `#ffffff` | `#0a0a0a` |
| Foreground | `#171717` | `#ededed` |
| Accent | `#6366f1` (indigo) | `#818cf8` |
| Card | `#ffffff` | `#141414` |
| Border | `#e5e5e5` | `#262626` |
| Success | `#22c55e` | `#4ade80` |
| Warning | `#f59e0b` | `#fbbf24` |
| Danger | `#ef4444` | `#f87171` |

**Components:**
- Cards with `rounded-xl` corners and subtle borders
- Buttons: primary (accent), secondary (neutral), ghost, danger
- Badges: default, success, warning, danger, accent variants
- Avatars: Initial-based with accent tint
- Skeleton loaders for loading states
- Empty states with icons and CTAs
