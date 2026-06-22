# 🍳 CodeBakers7 — Landing Pages & Ecommerce That Convert

Welcome to the official repository for **CodeBakers7**, a premium, high-performance agency template and single-page application built for modern web development studios. 

We don't do everything. We specialize in two distinct areas: **High-Converting Landing Pages** and **Scalable Ecommerce Stores**. Every pixel, component, and Server Action is engineered with one core obsession: **conversion**.

---

## ⚡ What We Do & What We Are Best At

### 1. Conversion-First Engineering
Every layout is optimized to turn anonymous visitors into paying customers. From structural spacing to responsive font sizing, the platform is designed to eliminate friction.
* **Lead Capturing:** Responsive multi-field intake forms.
* **Social Proof & Metrics:** Integrated testimonial sections and custom stat components highlighting metrics like average order value growth and conversion lifts.

### 2. Dual Safety Net Lead Capture
We implement a fail-safe lead ingestion pattern inside our Server Actions. When a client submits a form:
1. **Primary Action:** The server attempts to send a styled rich HTML email notification to the agency owner via the **Resend API**.
2. **Secondary Safety Net:** The submission is simultaneously saved to a **Supabase PostgreSQL database** using the service role key.
* *Why?* If Resend hits a rate limit, experiences a network blip, or runs out of monthly quota, the client lead is **never lost**. It is securely stored in your backend database.

### 3. Absolute Client-Side Security
All database queries, key access, and API integrations run inside Next.js **Server Actions** (`'use server'`).
* Critical credentials like `SUPABASE_SERVICE_ROLE_KEY` and `RESEND_API_KEY` are kept strictly on the server and never bundled with the client-side JavaScript.
* Full **Row Level Security (RLS)** is enabled on Supabase, allowing writes only from the secure backend.

### 4. High-Fidelity & Modern Aesthetics
The UI is styled to feel exceptionally premium:
* **Tailwind v4 + OKLCH Color Engine:** Using modern color spaces (`oklch` gradients and borders) that look vibrant across all display types.
* **Premium Typography:** Integrates fonts like *Plus Jakarta Sans* and *Instrument Serif* to create a modern, editorial aesthetic.
* **Micro-Animations:** Fluid loading states, interactive hover styles (`.card:hover` transformations), custom floating badges (`.float`), and glowing text shimmer animations (`.shimmer-text`).
* **Fluid Layouts:** Uses `clamp()` functions for font sizing and CSS grid `auto-fit minmax()` patterns to ensure the site looks stunning on screens from 320px to 4K resolutions.

---

## 🛠️ The Tech Stack

| Technology | Category | Purpose |
| :--- | :--- | :--- |
| **Next.js 16** | Framework | React framework supporting React Server Components (RSC), SSR, and secure Server Actions. |
| **React 19** | Library | Core view library utilizing the latest concurrency features. |
| **Tailwind CSS v4** | CSS | Utility-first CSS styling leveraging CSS variables, CSS-first configurations, and modern properties. |
| **Supabase** | Backend/Database | PostgreSQL database hosting contact submissions with custom RLS. |
| **Resend** | Email Service | Delivery service for rich HTML emails triggered on client submissions. |
| **Zod & React Hook Form** | Form Validation | Fully typed, schemas-driven form inputs with client and server-side validation. |
| **Radix UI & shadcn** | Components | Accessible, style-agnostic primitives (Sheets, Tabs, Accordions, Dialogs). |
| **tw-animate-css** | Animations | Native animation utilities for smooth entrance and transition states. |

---

## 📂 Project Structure

```bash
codebakers7/
├── app/
│   ├── actions/          # Secure Server Actions (e.g., contact form submission)
│   ├── api/              # API endpoints and route handlers
│   ├── components/       # Page sections (Hero, Services, Portfolio, Process, Contact, FAQ)
│   ├── globals.css       # Core design tokens, theme definitions, and keyframes
│   ├── layout.tsx        # HTML wrapper, SEO metadata, and font injections
│   └── page.tsx          # Main entrypoint composing the sections
├── components/
│   └── ui/               # Reusable atomic UI elements (button, dialog, input, etc.)
├── lib/
│   └── utils.ts          # Class-merging utility (tailwind-merge + clsx)
├── public/               # Static assets and favicons
├── tsconfig.json         # TypeScript configuration
└── package.json          # Dependency manifest
```

---

## 🚀 Setup & Installation

### 1. Clone the repository and install dependencies
```bash
npm install
```

### 2. Configure Environment Variables
Create a `.env.local` file in the root of the project:
```env
# Resend Email Configuration (https://resend.com)
RESEND_API_KEY=re_xxxxxxxxxxxx
CONTACT_EMAIL=your@email.com

# Supabase Project Configuration (https://supabase.com)
NEXT_PUBLIC_SUPABASE_URL=https://xxxx.supabase.co
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIs...
```

### 3. Setup Supabase PostgreSQL Schema
Execute the following SQL in your Supabase SQL Editor to create the submissions table and lock down client read permissions:

```sql
create table contact_submissions (
  id           uuid primary key default gen_random_uuid(),
  name         text not null,
  email        text not null,
  project_type text,
  budget       text,
  message      text not null,
  created_at   timestamptz default now()
);

-- Secure the table so that only Server Actions can access data
alter table contact_submissions enable row level security;

create policy "service role only"
  on contact_submissions for all
  using (false);
```

### 4. Verify Domain on Resend (For Production)
1. Navigate to **Resend Dashboard** → **Domains** → **Add Domain**.
2. Add the generated TXT and MX records to your DNS settings.
3. Once verified, update the `from` field in `app/actions/contact.ts` to use your custom verified domain (e.g., `inquiries@yourdomain.com`).

### 5. Run Locally
Start the local development server:
```bash
npm run dev
```
Open **[http://localhost:3000](http://localhost:3000)** in your browser to test and iterate.

### 6. Deployment
This project is fully optimized for **Vercel**:
* Push code to a GitHub repository.
* Import the repository in Vercel.
* Add your environment variables (from `.env.local`) to the project settings in the Vercel dashboard.
* Click **Deploy**.

---

## 🎨 Design Tokens & Customization
All styling variables are maintained globally inside [app/globals.css](file:///home/shahid/tamy/codebakers7/app/globals.css). To adjust branding color accents, modify the following root variables:
* `--blue`: Main brand accent color (e.g. `#2563eb`).
* `--text` & `--text-muted`: Slate primary and secondary text variables.
* `--bg` & `--bg-subtle`: Page backgrounds defining structural contrast.
* `--radius`: Border radius constants for buttons and cards (defaults to `0.625rem`).
