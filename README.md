# PRAVEEN VIDYA

Exam-preparation platform for Indian students — 10th/12th Boards, JEE, NEET, CUET, SSC, UPSC, Banking, NDA, CDS and Airforce.

## Stack
- Next.js 14 (App Router) + React + TypeScript
- Tailwind CSS + custom design tokens
- Radix UI primitives and Framer Motion
- react-markdown + remark-math + rehype-katex
- Prisma + PostgreSQL schema for future data persistence
- AI tutor wrapper in `lib/ai.ts`

## Current setup
The app currently runs in open-access mode. Supabase authentication and the login gate have been removed. No Supabase URL, anon key, or Supabase account is required to open the website.

If you later enable database-backed student accounts or progress storage, configure and secure the database separately before collecting personal data.

## Structure
- `app/` — home, AI Teacher, Test Engine, PYQ Vault and 10-Day Revision
- `components/` — shared UI and feature components
- `lib/ai.ts` — AI wrapper and system prompt
- `lib/mock-data.ts` — demo data; synthetic questions are not official PYQs
- `prisma/schema.prisma` — database schema for a future persistence integration
