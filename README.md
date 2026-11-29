# Mamasako Coffee & Cookie

Website and staff dashboard for Mamasako, a coffee shop in Karachi. Customers browse the menu and order through WhatsApp; staff manage the menu and follow orders live.

**Stack:** Next.js 16 · React 19 · TypeScript · Supabase · Tailwind + shadcn/ui (dashboard) · GSAP

## Run it locally

Needs Node 20+ and Docker.

```bash
npm install
cp .env.example .env.local
npx supabase@latest start     # local database, auth and realtime in Docker
npm run dev -- -p 5175
```

- Website: http://localhost:5175
- Dashboard: http://localhost:5175/admin (local test login is in `supabase/seed.sql`)
- Database UI: http://127.0.0.1:55323

Project docs (rules, architecture, design, decisions, roadmap) live in [`brain/`](brain/README.md).
