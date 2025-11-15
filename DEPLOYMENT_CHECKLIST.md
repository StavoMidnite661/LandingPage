# Deployment Checklist - Step by Step

Use this checklist to track your progress deploying to GitHub and Vercel.

## Pre-Deployment

- [ ] Read PROJECT_SUMMARY.md (overview)
- [ ] Review DEPLOYMENT_GUIDE.md (detailed steps)
- [ ] Have GitHub account ready
- [ ] Have Vercel account ready (can create during process)
- [ ] Have Supabase account ready (can create during process)

---

## Part 1: Supabase Backend Setup (10 minutes)

- [ ] Create Supabase account at https://supabase.com
- [ ] Create new project "gustavo-maldonado-website"
- [ ] Copy Supabase URL (from Settings → API)
- [ ] Copy Supabase anon key (from Settings → API)
- [ ] Copy Supabase service role key (from Settings → API)
- [ ] Run SQL to create `contact_submissions` table (in SQL Editor)
- [ ] Run SQL to create `ram_ring_subscriptions` table (in SQL Editor)
- [ ] Deploy edge functions (optional - use Supabase CLI or dashboard)

**Documentation**: DEPLOYMENT_GUIDE.md Part 1

---

## Part 2: GitHub Repository (5 minutes)

- [ ] Create GitHub account (if needed) at https://github.com
- [ ] Create new repository "gustavo-maldonado-website"
- [ ] Set as Public or Private (your choice)
- [ ] Do NOT initialize with README (we have one)
- [ ] Copy the repository URL
- [ ] Open terminal in project folder
- [ ] Run: `git init`
- [ ] Run: `git add .`
- [ ] Run: `git commit -m "Initial commit - Production ready"`
- [ ] Run: `git remote add origin YOUR_REPO_URL`
- [ ] Run: `git push -u origin main`
- [ ] Verify files appear on GitHub (check for .env.example, NOT .env)

**Documentation**: DEPLOYMENT_GUIDE.md Part 2

---

## Part 3: Vercel Deployment (5 minutes)

- [ ] Go to https://vercel.com
- [ ] Sign up with GitHub account (recommended)
- [ ] Click "Add New" → "Project"
- [ ] Find your "gustavo-maldonado-website" repository
- [ ] Click "Import"
- [ ] Verify settings:
  - Framework: Vite (auto-detected)
  - Build Command: `pnpm build`
  - Output Directory: `dist`
- [ ] Add environment variables:
  - [ ] VITE_SUPABASE_URL
  - [ ] VITE_SUPABASE_ANON_KEY
  - [ ] VITE_STRIPE_PUBLISHABLE_KEY (optional)
  - [ ] VITE_GA_MEASUREMENT_ID (optional)
- [ ] Click "Deploy"
- [ ] Wait 2-3 minutes for build
- [ ] Copy your Vercel URL (e.g., yoursite.vercel.app)

**Documentation**: DEPLOYMENT_GUIDE.md Part 3

---

## Part 4: Testing (10 minutes)

- [ ] Open your Vercel URL in browser
- [ ] Check: Website loads correctly
- [ ] Check: All sections render properly
- [ ] Check: Navigation works (smooth scroll)
- [ ] Check: Images load correctly
- [ ] Check: Contact form appears
- [ ] Test: Submit contact form
- [ ] Verify: Check Supabase dashboard for submission
- [ ] Test: Mobile responsiveness (Chrome DevTools)
- [ ] Check: No console errors (F12 → Console tab)
- [ ] Test: Performance (Chrome DevTools → Lighthouse)

**Documentation**: DEPLOYMENT_GUIDE.md Part 6

---

## Part 5: Custom Domain (Optional - 15 minutes)

**Skip if using free Vercel URL**

- [ ] Purchase domain (GoDaddy, Namecheap, etc.)
- [ ] In Vercel dashboard → Settings → Domains
- [ ] Add your domain
- [ ] Copy DNS records from Vercel
- [ ] Add DNS records in domain registrar:
  - [ ] A record: @ → 76.76.21.21
  - [ ] CNAME record: www → cname.vercel-dns.com
- [ ] Wait for DNS propagation (5-60 minutes)
- [ ] Verify: SSL certificate is active (https://)

**Documentation**: DEPLOYMENT_GUIDE.md Part 4

---

## Part 6: Stripe Setup (Optional)

**Only if using subscription features**

- [ ] Create Stripe account at https://stripe.com
- [ ] Get publishable key (Dashboard → Developers → API keys)
- [ ] Get secret key (Dashboard → Developers → API keys)
- [ ] Create three products in Stripe:
  - [ ] Ring Initiate: $99/month
  - [ ] Ring Architect: $299/month
  - [ ] Ring Sovereign: $999/month
- [ ] Copy Price IDs for each product
- [ ] Add VITE_STRIPE_PUBLISHABLE_KEY to Vercel environment
- [ ] Add STRIPE_SECRET_KEY to Supabase edge function secrets
- [ ] Update stripe-config.ts with Price IDs
- [ ] Redeploy: `git push origin main`

**Documentation**: BACKEND_SETUP.md

---

## Post-Deployment

- [ ] Save your Vercel URL somewhere safe
- [ ] Save your Supabase credentials (securely)
- [ ] Bookmark Vercel dashboard
- [ ] Bookmark Supabase dashboard
- [ ] Share your website URL with others
- [ ] Update social media profiles with new URL
- [ ] Submit to Google Search Console (optional)
- [ ] Set up uptime monitoring (optional - UptimeRobot)

---

## Future Updates

Whenever you need to update the website:

- [ ] Make changes locally in code editor
- [ ] Test locally: `pnpm dev`
- [ ] Commit: `git add . && git commit -m "Description of changes"`
- [ ] Push: `git push origin main`
- [ ] Wait 30 seconds
- [ ] Auto-deployed to Vercel!

---

## Troubleshooting

**If something doesn't work:**

1. Check DEPLOYMENT_GUIDE.md Part 7: Troubleshooting
2. Verify environment variables in Vercel dashboard
3. Check Vercel build logs (Dashboard → Deployments → View Log)
4. Check Supabase logs (Dashboard → Logs)
5. Check browser console (F12 → Console)

---

## Time Estimate

| Task | Time |
|------|------|
| Supabase setup | 10 min |
| GitHub push | 5 min |
| Vercel deployment | 5 min |
| Testing | 10 min |
| **Total** | **30 min** |

Add 15 minutes if setting up custom domain.
Add 20 minutes if setting up Stripe.

---

## Success Indicators

You're done when:

- [x] Website loads at Vercel URL
- [x] Contact form works (test submission appears in Supabase)
- [x] No console errors
- [x] Mobile responsive
- [x] HTTPS is active (padlock icon in browser)

---

## Resources

| Document | Purpose |
|----------|---------|
| PROJECT_SUMMARY.md | Overview and benefits |
| DEPLOYMENT_GUIDE.md | Complete step-by-step guide |
| QUICK_START.md | 5-minute setup for developers |
| BACKEND_SETUP.md | Supabase configuration |

---

## Support

**Vercel Help**: https://vercel.com/docs  
**Supabase Help**: https://supabase.com/docs  
**GitHub Help**: https://docs.github.com

---

**Current Status**: Pre-Deployment  
**Next Step**: Start with Supabase setup (Part 1)  
**Estimated Total Time**: 30 minutes  
**Result**: Permanent, professional website hosting

Good luck! Follow DEPLOYMENT_GUIDE.md for detailed instructions on each step.
