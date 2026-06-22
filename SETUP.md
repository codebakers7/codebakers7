# CodeBakers7 — Setup Guide

## 1. Install dependencies
```bash
npm install
```

## 2. Environment variables
Create `.env.local` in the project root:
```env
# Resend — get your key at resend.com (free tier: 3,000 emails/month)
RESEND_API_KEY=re_xxxxxxxxxxxx
CONTACT_EMAIL=your@email.com

# Supabase — from your project Settings > API
NEXT_PUBLIC_SUPABASE_URL=https://xxxx.supabase.co
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIs...
```

## 3. Supabase table — run this SQL once in your Supabase SQL editor
```sql
create table contact_submissions (
  id          uuid primary key default gen_random_uuid(),
  name        text not null,
  email       text not null,
  project_type text,
  budget      text,
  message     text not null,
  created_at  timestamptz default now()
);

-- Only your backend can insert (service role key)
-- Nobody can read from the client
alter table contact_submissions enable row level security;
create policy "service role only"
  on contact_submissions for all
  using (false);
```

## 4. Resend domain (for production)
1. Go to resend.com → Domains → Add Domain
2. Add your DNS records (they give you the TXT/MX records)
3. Update the `from:` field in `app/actions/contact.ts` to your verified domain

## 5. Run locally
```bash
npm run dev
# Open http://localhost:3000
```

## 6. Deploy to Vercel
```bash
# Push to GitHub, then:
# vercel.com → New Project → Import repo
# Add all .env.local variables in Vercel dashboard → Settings → Environment Variables
```

## Architecture notes

### Why Server Action for the form?
`app/actions/contact.ts` is marked `'use server'` — it runs on the server,
never in the browser. This means:
- Your RESEND_API_KEY never ships to the client (safe)
- Your SUPABASE_SERVICE_ROLE_KEY never ships to the client (critical — this key bypasses RLS)
- The Resend and Supabase calls happen server-side with full Node.js access

### Dual safety net pattern
The action does two things: sends email AND saves to Supabase.
If Resend fails (network blip, quota hit), the lead is still in your database.
You never lose an inquiry.

### Mobile-first approach
All sections use `clamp()` for font sizes and `auto-fit minmax()` for grids.
Breakpoints are handled via `<style>` tags with `@media (min-width: 768px)`.
The hamburger menu activates below 768px.
