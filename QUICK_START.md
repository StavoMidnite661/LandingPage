# Quick Start Guide - For Experienced Developers

Get the website running in 5 minutes.

## 1. Prerequisites Check

```bash
node -v    # Should be 18+
pnpm -v    # Should be 8+
```

If missing pnpm: `npm install -g pnpm`

## 2. Clone & Install

```bash
git clone https://github.com/YOUR_USERNAME/gustavo-maldonado-website.git
cd gustavo-maldonado-website
pnpm install
```

## 3. Environment Setup

```bash
cp .env.example .env
```

Edit `.env` with your credentials:
- Get Supabase URL and anon key from: https://app.supabase.com → Settings → API
- Optional: Add Stripe publishable key for subscriptions

## 4. Run Development Server

```bash
pnpm dev
```

Opens at `http://localhost:5173`

## 5. Deploy to Vercel (1-Click)

**Option A: From GitHub**
1. Push code to GitHub
2. Import repository at https://vercel.com/new
3. Add environment variables
4. Deploy

**Option B: CLI**
```bash
npm i -g vercel
vercel login
vercel --prod
```

## 6. Backend Setup (Supabase)

**Create tables** (SQL Editor in Supabase):
```sql
CREATE TABLE contact_submissions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  message TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

ALTER TABLE contact_submissions ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Allow public insert" ON contact_submissions
  FOR INSERT TO anon WITH CHECK (true);
```

**Deploy edge functions**:
```bash
pnpm add -g supabase
supabase login
supabase link --project-ref YOUR_PROJECT_ID
supabase functions deploy contact-form
```

## Essential Commands

| Command | Purpose |
|---------|---------|
| `pnpm dev` | Start dev server |
| `pnpm build` | Build for production |
| `pnpm preview` | Preview production build |
| `pnpm lint` | Run linter |

## Project Structure

```
src/
├── components/
│   ├── sections/        # Page sections (Hero, Services, etc.)
│   └── ui/             # Reusable UI components
├── config/             # Supabase, Stripe configuration
└── App.tsx             # Main application

supabase/
└── functions/          # Edge functions (contact-form, etc.)
```

## Tech Stack Summary

- **Framework**: React 18 + TypeScript + Vite
- **Styling**: TailwindCSS 3.4
- **Backend**: Supabase (PostgreSQL + Edge Functions)
- **Hosting**: Vercel (recommended)
- **Forms**: React Hook Form + Zod
- **Payments**: Stripe (optional)

## Environment Variables

### Frontend (in Vercel)
- `VITE_SUPABASE_URL` - Supabase project URL
- `VITE_SUPABASE_ANON_KEY` - Public API key
- `VITE_STRIPE_PUBLISHABLE_KEY` - Optional
- `VITE_GA_MEASUREMENT_ID` - Optional

### Backend (in Supabase dashboard → Edge Functions → Secrets)
- `STRIPE_SECRET_KEY` - If using Stripe
- `SUPABASE_SERVICE_ROLE_KEY` - Full access key

## Troubleshooting

**Build fails**: Check Node version (18+) and clear cache with `pnpm clean && pnpm install`

**Contact form fails**: Verify Supabase credentials and RLS policies

**Port in use**: Change port with `pnpm dev --port 3000`

## Full Documentation

- Complete deployment guide: [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md)
- Backend setup: [BACKEND_SETUP.md](./BACKEND_SETUP.md)
- Design system: [docs/design-specification.md](./docs/design-specification.md)

## Support

- Documentation: Read the comprehensive guides above
- Issues: Open on GitHub repository
- Supabase: https://supabase.com/docs
- Vercel: https://vercel.com/docs

---

**Ready to deploy?** Follow [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md) for step-by-step instructions.
