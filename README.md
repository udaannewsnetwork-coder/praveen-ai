# PRAVEEN AI

Hyper-personalized AI teacher and exam-prep platform for Indian students — 10th/12th Boards,
JEE, NEET, CUET, SSC, UPSC, Banking, NDA, CDS and Airforce.

## Stack
- Next.js 14 (App Router) + React + TypeScript
- Tailwind CSS + custom design tokens (dark theme, electric blue / emerald accents)
- Radix primitives wrapped as shadcn-style UI components
- Framer Motion for interaction/motion
- react-markdown + remark-math + rehype-katex for clean LaTeX rendering
- Prisma + PostgreSQL schema (User, TestSession, PYQBank, ChatHistory, WeaknessMap)
- Supabase email/password authentication with protected app routes (`/login`); configure the public Supabase URL and anon key in `.env` / Vercel
- Server Actions wrapping an AI tutor call (`lib/ai.ts`) — swap the mock for a real
  OpenAI/Gemini call using the included `PRAVEEN_SYSTEM_PROMPT`

## Supabase setup (free-tier starting point)

1. Create or sign in to a Supabase account at https://supabase.com.
2. Choose **New project**, select an organization, enter a project name (for example, `praveen-vidya`), set a strong database password, choose a nearby region, and create the project. Save the database password in a password manager; do not commit it.
3. When the project is ready, open **Project Settings → API**. Copy the Project URL and the publishable/anon public key. These are the two values used by the browser auth client.
4. In Supabase, open **Authentication → URL Configuration**. Set the Site URL to the deployed app URL (for example, `https://praveen-ai-five.vercel.app`). Add that same URL and the local development URL `http://localhost:3000` to the allowed redirect URLs.
5. In Vercel, open the project → **Settings → Environment Variables** and add:
   - `NEXT_PUBLIC_SUPABASE_URL` = Project URL
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY` = public anon/publishable key
   - `DATABASE_URL` = Supabase Postgres connection string (use the connection details shown by Supabase; keep it secret)
6. Redeploy the Vercel project after saving the variables.

**Security:** Never share the database password, service-role key, or any secret key in chat or GitHub. The public anon/publishable key is designed for browser use, but database access must still be protected with Row Level Security policies.

**Important current limitation:** The login/signup UI and middleware are an initial integration, not yet production-verified. The Prisma `User` profile is not automatically created on signup yet, and the app has not been build-tested against a newly created Supabase project. Do not treat the profile/progress persistence as complete until the next integration step and tests are done.

## Structure

```
app/
  page.tsx                  Landing page (hero, modules, exam grid, onboarding modal)
  chat/                     AI Teacher chatbot (Socratic tutoring, image upload, KaTeX)
  test-engine/              Custom test creator -> NTA-style test portal -> analytics
  pyq-vault/                Searchable PYQ archive with "Solve with AI"
  crunch-mode/              10-Day Final Crunch: heatmap, flashcards, rapid quiz, planner
components/
  ui/                       Button, Card, Dialog, Tabs, Select, Badge, Progress
  landing/, chat/, test-engine/, crunch/   Feature-specific components
lib/
  ai.ts                     AI wrapper + system prompt (mocked; swap in real API call)
  mock-data.ts              All demo data (exams, questions, PYQs, heatmap)
  types.ts                  Shared TypeScript types
prisma/schema.prisma        Full database schema
```

## Swapping in a real model

`lib/ai.ts` exports `callModel()` and `explainPYQ()`. Replace the mock bodies with a real
call to the OpenAI or Gemini chat completions endpoint, passing `PRAVEEN_SYSTEM_PROMPT` as
the system message — every calling site (chat page, PYQ vault) already awaits these
functions as Server Actions, so no other code changes are required.

## Notes on this build

- Auth is stubbed: the onboarding flow stores the selected exam/day-count in
  `localStorage` so the UI is fully clickable without Supabase configured.
- Test Engine, Rapid Fire Quiz, and PYQ Vault all pull from a shared mock question pool —
  point them at `PYQBank`/your own question bank via Prisma for production data.
