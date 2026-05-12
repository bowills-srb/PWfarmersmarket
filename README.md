# Point Washington Farmers Market

A Next.js web platform for Point Washington Farmers Market — a community market at 123 Cabbage Rose Ln, Santa Rosa Beach, FL. The site serves as a public marketing/info site, CSA subscription membership platform, and market blog.

## Tech Stack

- **Next.js 16** (App Router, TypeScript)
- **Tailwind CSS v4** — utility-first styling
- **shadcn/ui** — component primitives (manually configured)
- **Supabase** — Postgres database, Auth, and Storage
- **Stripe** — subscription billing (Phase 2)
- **Resend** — transactional email
- **Vercel** — deployment target

## Project Structure

```
app/                    # Next.js App Router pages
  page.tsx              # Home page
  about/                # About the market
  vendors/              # Vendor listing + individual profiles
  blog/                 # Blog listing + posts
  membership/           # CSA membership info
  contact/              # Contact form
  sitemap.ts            # Dynamic XML sitemap
  robots.ts             # robots.txt
  opengraph-image.tsx   # Default OG image

components/
  ui/                   # shadcn/ui primitives (button, card, badge, etc.)
  site-header.tsx       # Navigation header
  site-footer.tsx       # Site footer
  contact-form.tsx      # Contact form (client component)
  markdown-content.tsx  # Blog markdown renderer

lib/
  supabase/
    client.ts           # Browser Supabase client
    server.ts           # Server Supabase client + service client
    types.ts            # Generated-style TypeScript types
  social/               # Phase 4 stubs (facebook, instagram, tiktok)
  format.ts             # formatDate, formatCurrency helpers
  utils.ts              # cn() utility

supabase/
  migrations/           # SQL migration files
  seed/                 # Seed data SQL
```

## Environment Variables

Copy `.env.local.example` to `.env.local` and fill in your values:

```bash
cp .env.local.example .env.local
```

| Variable | Description |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Your Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase anonymous (public) key |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase service role key (server only) |
| `STRIPE_SECRET_KEY` | Stripe secret key (`sk_test_...`) |
| `STRIPE_WEBHOOK_SECRET` | Stripe webhook signing secret (`whsec_...`) |
| `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` | Stripe publishable key (`pk_test_...`) |
| `RESEND_API_KEY` | Resend API key (`re_...`) |
| `NEXT_PUBLIC_SITE_URL` | Full URL of your site (e.g. `https://pwfarmersmarket.com`) |

## Local Development

```bash
npm install
cp .env.local.example .env.local
# Fill in env vars
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Database Setup

### 1. Create a Supabase project

Go to [supabase.com](https://supabase.com), create a new project, and note your URL, anon key, and service role key.

### 2. Run migrations

In the Supabase dashboard → SQL Editor, run the migration file:

```
supabase/migrations/001_initial_schema.sql
```

### 3. Seed data

Run the seed file to populate vendors, membership tiers, and sample blog posts:

```
supabase/seed/001_seed_data.sql
```

### 4. Create Storage bucket

In Supabase → Storage, create a bucket named `media` with **public** access. This is used for vendor and blog cover images.

## Deployment (Vercel)

1. Push to GitHub
2. Import the repo in [Vercel](https://vercel.com)
3. Add all environment variables from `.env.local` in the Vercel project settings
4. Deploy — Vercel auto-detects Next.js and configures builds

## Build Phases

| Phase | Status | Description |
|---|---|---|
| **Phase 1** | ✅ Complete | Foundation + public site |
| **Phase 2** | Pending | Membership + auth (Supabase Auth + Stripe) |
| **Phase 3** | Pending | Admin panel + blog authoring |
| **Phase 4** | Deferred | Social media syndication (awaiting API approvals) |

## Phase 2 Next Steps

- Supabase Auth (email/password + magic link)
- `/signup`, `/login`, `/forgot-password` pages
- Middleware to protect `/account/*` and `/admin/*`
- Stripe Checkout + subscription webhook handler
- Member account dashboard

## Design System

The site uses a **coastal Florida farm aesthetic**:

- **Primary**: Terracotta (`hsl(18, 65%, 48%)`)
- **Secondary**: Sage green (`hsl(145, 20%, 45%)`)
- **Background**: Warm off-white (`hsl(48, 33%, 97%)`)
- **Headings**: Fraunces (serif)
- **Body**: Inter (sans-serif)
