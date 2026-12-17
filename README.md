# ArkAelius Studio

**Build the Future with AI.**

Website: [arkaelius-studio-web.vercel.app](https://arkaelius-studio-web.vercel.app)  
Repository: [github.com/ArkAE219/arkaelius-studio](https://github.com/ArkAE219/arkaelius-studio)

## Architecture & Stack

- **Framework**: Next.js 16 (App Router) + React 19 + TypeScript
- **Styling**: Tailwind CSS v4 (light theme default, persistent dark mode via `next-themes`)
- **Motion**: Framer Motion (`MotionConfig reducedMotion="user"`) + GSAP
- **Validation & Security**: Zod schemas, IP sliding-window rate limiting, honeypot spam protection, `scrypt` salted password hashing, HMAC-SHA256 `HttpOnly` session cookies
- **Email Delivery**: Resend (`RESEND_API_KEY`)
- **Database**: Supabase PostgreSQL REST (`SUPABASE_URL` + `SUPABASE_SERVICE_ROLE_KEY`), with local development JSON fallback (`apps/web/.data/studio-db.json`) when running locally without Supabase credentials
- **Monorepo**: pnpm workspace + Turborepo

## Environment Setup

Copy `apps/web/.env.example` to `apps/web/.env.local`:

```bash
# Email Notifications (Resend)
RESEND_API_KEY=re_xxxxxxxxxxxxx
RESEND_FROM_EMAIL=ArkAelius Studio <onboarding@resend.dev>
CONTACT_TO_EMAIL=arkaeliusstudio@gmail.com

# Admin Authentication
ADMIN_EMAIL=admin@arkaelius.studio
ADMIN_PASSWORD_HASH=scrypt:<salt>:<hash>
AUTH_SECRET=<min-32-char-random-secret>

# Production Database (Supabase)
SUPABASE_URL=https://your-project-ref.supabase.co
SUPABASE_SERVICE_ROLE_KEY=your-supabase-service-role-key
```

Generate `ADMIN_PASSWORD_HASH` and `AUTH_SECRET`:

```bash
node apps/web/scripts/hash-password.mjs "your-strong-password"
```

When setting up Supabase for production persistence, execute `apps/web/supabase/schema.sql` in your Supabase SQL Editor.

## Development Commands

```bash
pnpm install
pnpm dev
pnpm lint
pnpm --filter web exec tsc --noEmit
pnpm build
```
