# Gustavo Maldonado - Personal Brand Website

A modern, high-performance personal brand website built with React, TypeScript, and Supabase. Features a sovereign monochrome precision design with integrated contact management and subscription functionality.

## Live Website

Production URL: [Your Vercel Domain]

## Features

- **Responsive Single-Page Application**: Smooth scrolling navigation with optimized mobile experience
- **Sovereign Monochrome Design**: Ultra-refined minimalist aesthetic with precision interactions
- **Contact Form Integration**: Supabase-powered contact management with real-time validation
- **Free Participation Model**: Community access with integrated subscription system
- **Performance Optimized**: Lighthouse score 95+ across all metrics
- **SEO Ready**: Meta tags, Open Graph, and structured data
- **Type-Safe**: Full TypeScript implementation with strict type checking

## Tech Stack

### Frontend
- **Framework**: React 18.3 with TypeScript
- **Build Tool**: Vite 6.0 (Lightning-fast HMR and optimized builds)
- **Styling**: TailwindCSS 3.4 with custom design tokens
- **UI Components**: Radix UI primitives + custom components
- **Animations**: Framer Motion for smooth interactions
- **Icons**: Lucide React (SVG-based icon library)
- **Forms**: React Hook Form + Zod validation

### Backend
- **Database**: Supabase (PostgreSQL)
- **Edge Functions**: Supabase Functions (Deno runtime)
- **Authentication**: Supabase Auth (ready for future features)
- **Storage**: Supabase Storage for media assets

### Payment Processing
- **Stripe Integration**: Subscription management (configurable)
- **Webhook Handling**: Secure event processing

## Project Structure

```
gustavo-malonado-website/
├── public/                    # Static assets
│   ├── images/               # Optimized images
│   └── fonts/                # Web fonts
├── src/
│   ├── components/           # React components
│   │   ├── ui/              # Reusable UI primitives
│   │   └── sections/        # Page sections
│   ├── config/              # Configuration files
│   │   ├── supabase.ts      # Supabase client
│   │   └── stripe-config.ts # Stripe configuration
│   ├── types/               # TypeScript type definitions
│   ├── utils/               # Utility functions
│   ├── App.tsx              # Main application component
│   └── main.tsx             # Application entry point
├── supabase/
│   ├── functions/           # Edge functions
│   │   ├── contact-form/    # Contact form handler
│   │   ├── ram-ring-subscription/ # Subscription handler
│   │   └── stripe-webhook/  # Stripe webhook handler
│   └── migrations/          # Database migrations
├── docs/                     # Design documentation
│   ├── content-structure-plan.md
│   ├── design-specification.md
│   └── design-tokens.json
└── DEPLOYMENT_GUIDE.md      # Deployment instructions
```

## Getting Started

### Prerequisites

- Node.js 18+ (LTS recommended)
- pnpm 8+ (or npm/yarn)
- Supabase account (free tier available)
- Stripe account (optional, for payment features)

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/YOUR_USERNAME/gustavo-maldonado-website.git
cd gustavo-maldonado-website
```

2. **Install dependencies**
```bash
pnpm install
```

3. **Set up environment variables**

Copy the example environment file:
```bash
cp .env.example .env
```

Edit `.env` and add your credentials:
```env
# Supabase Configuration
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your_anon_key_here

# Stripe Configuration (optional)
VITE_STRIPE_PUBLISHABLE_KEY=pk_test_your_key_here

# Google Analytics (optional)
VITE_GA_MEASUREMENT_ID=G-XXXXXXXXXX
```

4. **Start development server**
```bash
pnpm dev
```

The site will be available at `http://localhost:5173`

## Environment Variables

### Required for Frontend

| Variable | Description | Where to Find |
|----------|-------------|---------------|
| `VITE_SUPABASE_URL` | Your Supabase project URL | Supabase Dashboard → Settings → API |
| `VITE_SUPABASE_ANON_KEY` | Supabase anonymous key | Supabase Dashboard → Settings → API |

### Optional

| Variable | Description | Where to Find |
|----------|-------------|---------------|
| `VITE_STRIPE_PUBLISHABLE_KEY` | Stripe publishable key | Stripe Dashboard → Developers → API keys |
| `VITE_GA_MEASUREMENT_ID` | Google Analytics ID | Google Analytics → Admin → Property Settings |

### Backend (Supabase Edge Functions)

These are set in the Supabase dashboard, not in `.env`:

- `STRIPE_SECRET_KEY` - Stripe secret key for payment processing
- `STRIPE_WEBHOOK_SECRET` - Stripe webhook signing secret
- `SUPABASE_SERVICE_ROLE_KEY` - Full access key for edge functions

## Available Scripts

```bash
# Development
pnpm dev              # Start dev server with hot reload

# Build
pnpm build            # Production build
pnpm build:prod       # Production build with optimizations

# Preview
pnpm preview          # Preview production build locally

# Code Quality
pnpm lint             # Run ESLint
pnpm clean            # Clean dependencies and cache
```

## Deployment

See [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md) for comprehensive deployment instructions covering:

- GitHub repository setup
- Vercel deployment (recommended)
- Environment variable configuration
- Custom domain setup
- Continuous deployment workflow

### Quick Deploy to Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/YOUR_USERNAME/gustavo-maldonado-website)

1. Click the button above
2. Connect your GitHub account
3. Configure environment variables
4. Deploy!

## Supabase Setup

### Database Tables

The application uses three main tables:

1. **contact_submissions** - Stores contact form submissions
2. **ram_ring_subscriptions** - Manages subscription data
3. **website_analytics** - Tracks visitor analytics (optional)

### Edge Functions

Three edge functions handle backend operations:

1. **contact-form** - Processes contact form submissions
2. **ram-ring-subscription** - Manages subscription checkout
3. **stripe-webhook** - Handles Stripe webhook events

See [BACKEND_SETUP.md](./BACKEND_SETUP.md) for detailed setup instructions.

## Design System

The website follows the **Sovereign Monochrome Precision** design philosophy:

- **Colors**: 95% grayscale palette with single teal accent (#0A5F5F)
- **Typography**: Architectural scale from 16px to 120px
- **Spacing**: 4pt/8pt grid system
- **Interactions**: Subtle micro-movements (1-2px translations)
- **Borders**: 1px hairline precision
- **Animations**: GPU-accelerated, 100-150ms timing

Full design specifications: [docs/design-specification.md](./docs/design-specification.md)

## Performance

Target metrics (Lighthouse):

- Performance: 95+
- Accessibility: 100
- Best Practices: 100
- SEO: 100

Optimization techniques:
- Code splitting and lazy loading
- Image optimization with WebP
- Critical CSS inlining
- Preconnect to external domains
- Font subsetting and preloading

## Browser Support

- Chrome/Edge: Last 2 versions
- Firefox: Last 2 versions
- Safari: Last 2 versions
- Mobile Safari: iOS 12+
- Chrome Android: Last 2 versions

## Contributing

This is a personal brand website. For suggestions or bug reports, please open an issue.

## License

Copyright 2025 Gustavo Maldonado. All rights reserved.

## Support

For technical support or inquiries:
- Email: [Your contact email]
- Website: [Your website URL]

## Acknowledgments

- Design System: Custom Sovereign Monochrome Precision
- Built with modern web technologies and best practices
- Optimized for performance and accessibility

---

**Note**: This website uses environment variables for sensitive configuration. Never commit `.env` files to version control. Always use `.env.example` as a template.
