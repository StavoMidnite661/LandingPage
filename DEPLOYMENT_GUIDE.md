# Complete Deployment Guide - Gustavo Maldonado Website

This guide will walk you through deploying your website to Vercel for **permanent, professional hosting** under your control.

## Why This Matters

**Current Temporary Deployment:**
- URL: https://atrm0zwhfb7f.space.minimax.io
- Status: **TEMPORARY** - Will expire
- Control: Limited

**After Vercel Deployment:**
- URL: Your custom domain or free .vercel.app subdomain
- Status: **PERMANENT** - Under your control
- Control: Full ownership with continuous deployment
- SSL: Automatic HTTPS with Let's Encrypt
- Performance: Global CDN with edge caching
- Updates: Auto-deploy from GitHub commits

---

## Part 1: Prepare Your Supabase Backend

### Step 1.1: Create Supabase Project (If Not Done)

1. Go to https://supabase.com
2. Sign up or log in
3. Click "New Project"
4. Fill in details:
   - Project Name: `gustavo-maldonado-website`
   - Database Password: (generate strong password)
   - Region: Choose closest to your users
   - Pricing Plan: Free tier is sufficient
5. Wait 2-3 minutes for project creation

### Step 1.2: Get Supabase Credentials

1. In Supabase Dashboard, go to **Settings** → **API**
2. Copy these values (you'll need them later):
   - **Project URL**: `https://xxxxx.supabase.co`
   - **anon/public key**: `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...`
   - **service_role key**: `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...` (keep secret!)

### Step 1.3: Create Database Tables

1. In Supabase Dashboard, go to **SQL Editor**
2. Click **New Query**
3. Paste this SQL and run:

```sql
-- Contact submissions table
CREATE TABLE contact_submissions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  message TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- RAM Ring subscriptions table
CREATE TABLE ram_ring_subscriptions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT NOT NULL,
  name TEXT,
  subscription_tier TEXT,
  stripe_customer_id TEXT,
  stripe_subscription_id TEXT,
  status TEXT DEFAULT 'pending',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable Row Level Security (RLS)
ALTER TABLE contact_submissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE ram_ring_subscriptions ENABLE ROW LEVEL SECURITY;

-- Create policies for public insert (contact form)
CREATE POLICY "Allow public insert" ON contact_submissions
  FOR INSERT TO anon WITH CHECK (true);

CREATE POLICY "Allow public insert" ON ram_ring_subscriptions
  FOR INSERT TO anon WITH CHECK (true);
```

### Step 1.4: Deploy Edge Functions

The website uses three edge functions. Deploy them using Supabase CLI:

**Option A: Use Pre-built Functions (Included in Repository)**

The edge functions are already in the `supabase/functions/` directory:
- `contact-form/` - Handles contact form submissions
- `ram-ring-subscription/` - Manages subscription checkout
- `stripe-webhook/` - Processes Stripe webhook events

**To deploy:**

1. Install Supabase CLI:
```bash
npm install -g supabase
```

2. Login to Supabase:
```bash
supabase login
```

3. Link your project:
```bash
supabase link --project-ref YOUR_PROJECT_ID
```

4. Deploy all functions:
```bash
supabase functions deploy contact-form
supabase functions deploy ram-ring-subscription
supabase functions deploy stripe-webhook
```

**Option B: Manual Setup via Supabase Dashboard**

If you prefer not to use the CLI, you can create functions manually through the Supabase dashboard. Contact me for the function code if needed.

### Step 1.5: Set Edge Function Secrets (If Using Stripe)

If you're using the subscription features:

```bash
supabase secrets set STRIPE_SECRET_KEY=sk_test_your_key_here
supabase secrets set STRIPE_WEBHOOK_SECRET=whsec_your_secret_here
supabase secrets set SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
```

---

## Part 2: Create GitHub Repository

### Step 2.1: Create Repository on GitHub

1. Go to https://github.com
2. Click the **+** icon (top right) → **New repository**
3. Fill in:
   - Repository name: `gustavo-maldonado-website`
   - Description: "Personal brand website - Sovereign Monochrome Precision design"
   - Visibility: **Public** (or Private if you prefer)
   - **DO NOT** initialize with README (we already have one)
4. Click **Create repository**

### Step 2.2: Push Code to GitHub

GitHub will show you commands. Use these in your terminal:

```bash
# Navigate to your project directory
cd /path/to/gustavo-malonado-website

# Initialize git (if not already done)
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit - Production-ready website"

# Add GitHub remote (replace YOUR_USERNAME)
git remote add origin https://github.com/YOUR_USERNAME/gustavo-maldonado-website.git

# Push to GitHub
git branch -M main
git push -u origin main
```

**Important**: The `.gitignore` file ensures `.env` is NOT pushed to GitHub (security).

### Step 2.3: Verify Upload

1. Refresh your GitHub repository page
2. You should see all files including:
   - `src/` folder
   - `public/` folder
   - `package.json`
   - `README.md`
   - `.env.example` (template - safe to share)
3. Verify `.env` is **NOT** there (it's gitignored)

---

## Part 3: Deploy to Vercel

### Step 3.1: Create Vercel Account

1. Go to https://vercel.com
2. Click **Sign Up**
3. Choose **Continue with GitHub** (recommended for easy integration)
4. Authorize Vercel to access your GitHub account

### Step 3.2: Import GitHub Repository

1. In Vercel dashboard, click **Add New** → **Project**
2. Find your `gustavo-maldonado-website` repository
3. Click **Import**

### Step 3.3: Configure Project

Vercel will auto-detect Vite. Configure these settings:

**Build & Development Settings:**
- Framework Preset: **Vite**
- Build Command: `pnpm build` (auto-detected)
- Output Directory: `dist` (auto-detected)
- Install Command: `pnpm install --prefer-offline`

### Step 3.4: Add Environment Variables

Click **Environment Variables** and add:

| Name | Value | Notes |
|------|-------|-------|
| `VITE_SUPABASE_URL` | `https://xxxxx.supabase.co` | From Supabase dashboard |
| `VITE_SUPABASE_ANON_KEY` | `eyJhbGci...` | From Supabase dashboard |
| `VITE_STRIPE_PUBLISHABLE_KEY` | `pk_test_...` | Optional: Only if using Stripe |
| `VITE_GA_MEASUREMENT_ID` | `G-XXXXXXXXXX` | Optional: Only if using Google Analytics |

**Important:**
- All frontend variables must start with `VITE_`
- Use **Production** values for production deployment
- Click **Add** after each variable

### Step 3.5: Deploy

1. Click **Deploy**
2. Wait 2-3 minutes for build process
3. Vercel will show build logs in real-time
4. Once complete, you'll see: **"Congratulations! Your project has been deployed."**

### Step 3.6: Get Your Live URL

Vercel automatically assigns a URL:
- Format: `https://gustavo-maldonado-website-username.vercel.app`
- Or: `https://gustavo-maldonado-website.vercel.app`

**Test your website:**
1. Click the URL in Vercel dashboard
2. Verify all sections load correctly
3. Test contact form submission
4. Check console for errors (F12 in browser)

---

## Part 4: Custom Domain Setup (Optional)

### Step 4.1: Add Domain in Vercel

1. In Vercel project dashboard, go to **Settings** → **Domains**
2. Click **Add Domain**
3. Enter your domain (e.g., `gustavomaldonado.com`)

### Step 4.2: Configure DNS

Vercel will show DNS records to add. Go to your domain registrar (GoDaddy, Namecheap, etc.):

**For Root Domain (gustavomaldonado.com):**
- Type: `A`
- Name: `@`
- Value: `76.76.21.21` (Vercel's IP)

**For www Subdomain:**
- Type: `CNAME`
- Name: `www`
- Value: `cname.vercel-dns.com`

### Step 4.3: SSL Certificate

- Vercel automatically provisions SSL (HTTPS)
- Takes 5-10 minutes after DNS propagation
- Free Let's Encrypt certificate (auto-renews)

---

## Part 5: Continuous Deployment

### How It Works

Once connected, your workflow becomes:

```
Make changes locally → git push → Vercel auto-deploys
```

**Every time you push to GitHub:**
1. Vercel detects the commit
2. Automatically builds the project
3. Runs production optimizations
4. Deploys to your live URL
5. Sends you a notification

### Example Workflow

```bash
# Make changes to your code
vim src/components/Hero.tsx

# Commit changes
git add .
git commit -m "Update hero section text"

# Push to GitHub
git push origin main

# Vercel automatically deploys (no manual action needed!)
```

**Preview Deployments:**
- Every pull request gets a unique preview URL
- Test changes before merging to main
- Perfect for collaboration

---

## Part 6: Post-Deployment Checklist

### Functionality Testing

- [ ] Website loads at Vercel URL
- [ ] All sections render correctly
- [ ] Images load properly
- [ ] Navigation works smoothly
- [ ] Contact form submits successfully
- [ ] Form data appears in Supabase database
- [ ] No console errors (check browser F12)
- [ ] Mobile responsiveness works
- [ ] Performance is acceptable (Lighthouse check)

### Security

- [ ] `.env` file is NOT in GitHub repository
- [ ] Environment variables are set in Vercel
- [ ] Supabase RLS policies are enabled
- [ ] HTTPS is active (SSL certificate)
- [ ] No sensitive data in frontend code

### SEO & Analytics

- [ ] Update `index.html` with real Google Analytics ID
- [ ] Verify meta tags are correct
- [ ] Submit sitemap to Google Search Console
- [ ] Test social media previews (Open Graph)

---

## Part 7: Troubleshooting

### Build Fails on Vercel

**Error: "Cannot find module"**
- Solution: Check `package.json` dependencies
- Run `pnpm install` locally to verify

**Error: "Environment variable not found"**
- Solution: Add missing variables in Vercel dashboard
- Ensure they have `VITE_` prefix for frontend

### Contact Form Not Working

**Error: "Failed to submit"**
- Check: Supabase URL and key in Vercel environment variables
- Check: Database table exists and RLS policies are correct
- Check: Edge function `contact-form` is deployed

### Stripe Subscription Fails

**Error: "Invalid API key"**
- Check: `VITE_STRIPE_PUBLISHABLE_KEY` in Vercel
- Check: Edge function secrets are set in Supabase
- Verify: Using correct Stripe keys (test vs. production)

### Website Loads Slowly

- Run Lighthouse audit (Chrome DevTools)
- Check image sizes (use WebP format)
- Enable Vercel Analytics for insights
- Consider upgrading Vercel plan if needed

---

## Part 8: Maintenance & Updates

### Regular Updates

**Monthly:**
- Check for npm package updates: `pnpm outdated`
- Review Supabase usage (free tier limits)
- Monitor Vercel analytics

**As Needed:**
- Update content via code changes
- Add new features via git workflow
- Scale Supabase/Vercel plans if needed

### Backup Strategy

- GitHub is your primary backup (code)
- Supabase auto-backups database (daily)
- Export database manually: Supabase → Database → Backups

### Monitoring

**Set up alerts:**
1. Vercel: **Settings** → **Notifications**
2. Supabase: **Project Settings** → **Notifications**
3. Uptime monitoring: Use UptimeRobot (free)

---

## Part 9: Cost Breakdown

### Free Tier (Perfect for Personal Site)

| Service | Free Tier | Limits |
|---------|-----------|--------|
| **Vercel** | Free Forever | 100 GB bandwidth/month, 100 deployments/day |
| **Supabase** | Free Forever | 500 MB database, 1 GB file storage, 2 GB bandwidth |
| **GitHub** | Free | Unlimited public/private repos |
| **Stripe** | Pay-as-you-go | No monthly fee, only per transaction |

**Total Monthly Cost: $0** (within free tier limits)

### If You Outgrow Free Tier

- **Vercel Pro**: $20/month (1 TB bandwidth, priority support)
- **Supabase Pro**: $25/month (8 GB database, 100 GB storage)
- **Custom Domain**: $10-15/year (one-time purchase)

---

## Part 10: Getting Help

### Documentation

- **Vercel Docs**: https://vercel.com/docs
- **Supabase Docs**: https://supabase.com/docs
- **Vite Docs**: https://vitejs.dev/guide/

### Support Channels

- **Vercel Support**: support@vercel.com (Pro plan) or community Discord
- **Supabase Support**: Via dashboard chat or community Discord
- **GitHub Issues**: Report bugs in your repository

### Contact Developer

If you need help with this specific website:
- Review code documentation in `docs/` folder
- Check `BACKEND_SETUP.md` for backend details
- Open issue on GitHub repository

---

## Congratulations!

You now have a **production-ready, permanently hosted website** that you fully control. Unlike temporary deployments, this setup gives you:

- Permanent hosting with zero expiration concerns
- Professional domain capabilities
- Automatic updates via GitHub
- Scalable infrastructure
- Full ownership and control

**Next Steps:**
1. Share your new Vercel URL with colleagues
2. Set up custom domain (optional but recommended)
3. Monitor analytics and performance
4. Continue developing features via GitHub workflow

**Your website is now live forever at your Vercel URL!**

---

## Quick Reference

### Essential Commands

```bash
# Local development
pnpm dev

# Build for production
pnpm build

# Preview production build
pnpm preview

# Deploy to Vercel (auto from GitHub)
git push origin main
```

### Essential URLs

- **Vercel Dashboard**: https://vercel.com/dashboard
- **Supabase Dashboard**: https://app.supabase.com
- **GitHub Repository**: https://github.com/YOUR_USERNAME/gustavo-maldonado-website
- **Your Live Site**: https://your-site.vercel.app

---

**Last Updated**: November 14, 2025  
**Version**: 1.0.0  
**Status**: Production Ready
