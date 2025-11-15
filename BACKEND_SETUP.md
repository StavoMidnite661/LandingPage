# Backend Deployment & Configuration Guide

## 🚀 Complete Setup Instructions

This guide walks through setting up the backend infrastructure for the production-ready RAM RING subscription system.

## 📋 Prerequisites

Before proceeding, ensure you have:

1. **Supabase Account**: Create a project at https://supabase.com
2. **Stripe Account**: Create an account at https://stripe.com
3. **Google Analytics Property**: For tracking analytics

## 🔧 Step 1: Supabase Database Setup

### 1.1 Create Database Tables

Execute the following SQL in your Supabase SQL Editor:

```sql
-- Contact Form Submissions Table
CREATE TABLE contact_submissions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL,
    company VARCHAR(255),
    message TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    ip_address VARCHAR(45),
    user_agent TEXT,
    status VARCHAR(50) DEFAULT 'new',
    responded_at TIMESTAMP WITH TIME ZONE
);

-- Subscription Attempts Table
CREATE TABLE subscription_attempts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    plan_type VARCHAR(50) NOT NULL,
    customer_email VARCHAR(255) NOT NULL,
    stripe_customer_id VARCHAR(255),
    session_id VARCHAR(255) UNIQUE,
    status VARCHAR(50) DEFAULT 'pending',
    amount INTEGER,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Subscriptions Table
CREATE TABLE subscriptions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    customer_id VARCHAR(255) NOT NULL,
    stripe_subscription_id VARCHAR(255) UNIQUE NOT NULL,
    plan_type VARCHAR(50) NOT NULL,
    status VARCHAR(50) NOT NULL,
    started_at TIMESTAMP WITH TIME ZONE,
    ended_at TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE contact_submissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE subscription_attempts ENABLE ROW LEVEL SECURITY;
ALTER TABLE subscriptions ENABLE ROW LEVEL SECURITY;

-- RLS Policies (as provided in 001_initial_schema.sql)
```

### 1.2 Get Supabase Credentials

From your Supabase dashboard, get:
- Project URL (appears as `https://your-project.supabase.co`)
- Anon Key (public key)
- Service Role Key (service role key - keep secret)

## 💳 Step 2: Stripe Setup

### 2.1 Create Stripe Products

In your Stripe dashboard, create three products:

1. **Ring Initiate** - $99/month
2. **Ring Architect** - $299/month  
3. **Ring Sovereign** - $999/month

### 2.2 Get Price IDs

For each product, note down the price IDs (they start with `price_...`)

### 2.3 Set Up Webhook

1. Go to Stripe Dashboard → Developers → Webhooks
2. Add endpoint: `https://your-project.functions.supabase.co/stripe-webhook`
3. Select events:
   - `checkout.session.completed`
   - `customer.subscription.updated`
   - `customer.subscription.deleted`
   - `invoice.payment_failed`
4. Copy the webhook signing secret

### 2.4 Get Stripe Keys

From Stripe Dashboard → Developers → API keys:
- Publishable key (starts with `pk_test_` or `pk_live_`)
- Secret key (starts with `sk_test_` or `sk_live_`)

## 🔍 Step 3: Google Analytics Setup

### 3.1 Create Property

1. Go to Google Analytics → Create Property
2. Name: "Gustavo Maldonado Personal Brand"
3. Use the publishable key in place of `GA_MEASUREMENT_ID` in index.html

### 3.2 Update Analytics Tracking

Replace `GA_MEASUREMENT_ID` in `index.html` with your actual tracking ID.

## ⚙️ Step 4: Environment Variables

Create a `.env.local` file with:

```bash
# Supabase
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key

# Stripe
VITE_STRIPE_PUBLISHABLE_KEY=pk_test_your-publishable-key

# Edge Function Environment (for deployment)
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
STRIPE_SECRET_KEY=sk_test_your-secret-key
STRIPE_WEBHOOK_SECRET=whsec_your-webhook-secret
STRIPE_RING_1_PRICE_ID=price_your-ring-1-price-id
STRIPE_RING_2_PRICE_ID=price_your-ring-2-price-id
STRIPE_RING_3_PRICE_ID=price_your-ring-3-price-id
```

## 🚀 Step 5: Deploy Edge Functions

### 5.1 Deploy Functions

```bash
# Deploy contact form function
supabase functions deploy contact-form

# Deploy subscription creation function  
supabase functions deploy create-subscription

# Deploy Stripe webhook function
supabase functions deploy stripe-webhook
```

### 5.2 Set Environment Variables

```bash
# Set environment variables for each function
supabase secrets set STRIPE_SECRET_KEY=sk_test_your-secret-key
supabase secrets set STRIPE_WEBHOOK_SECRET=whsec_your-webhook-secret
# ... etc for all environment variables
```

## 🔧 Step 6: Frontend Integration

### 6.1 Update Frontend Components

Update the contact form and subscription components to use real Supabase client:

```typescript
// Example for contact form
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY
const supabase = createClient(supabaseUrl, supabaseAnonKey)

const handleSubmit = async (e: React.FormEvent) => {
  // ... existing code
  const { data, error } = await supabase.functions.invoke('contact-form', {
    body: formData
  })
  // ... handle response
}
```

### 6.2 Update Subscription Logic

```typescript
// Example for subscription
const { data, error } = await supabase.functions.invoke('create-subscription', {
  body: {
    planType: tierId,
    customerEmail: user.email
  }
})

if (data?.data?.checkoutUrl) {
  window.location.href = data.data.checkoutUrl
}
```

## ✅ Step 7: Testing

### 7.1 Test Contact Form

1. Submit the contact form
2. Check database for new record
3. Verify email notifications (if implemented)

### 7.2 Test Subscription

1. Click subscription button
2. Should redirect to Stripe checkout
3. Complete test payment
4. Verify webhook processing
5. Check subscription status in database

### 7.3 Test Webhooks

1. Use Stripe CLI to test webhooks locally
2. Or trigger test events through Stripe dashboard
3. Verify subscription status updates

## 📊 Step 8: Monitoring

### 8.1 Set Up Alerts

- Contact form submissions
- Subscription conversions
- Payment failures
- Webhook failures

### 8.2 Analytics Tracking

Verify Google Analytics is tracking:
- Page views
- Section interactions
- CTA clicks
- Form submissions
- Subscription intents

## 🔐 Security Checklist

- [ ] RLS policies properly configured
- [ ] Environment variables secured
- [ ] Webhook signature verification implemented
- [ ] Input validation on all endpoints
- [ ] Rate limiting implemented
- [ ] CORS properly configured

## 🐛 Troubleshooting

### Common Issues

1. **CORS Errors**: Check edge function CORS headers
2. **Database Errors**: Verify RLS policies allow anon/service_role access
3. **Stripe Errors**: Check webhook signatures and secret keys
4. **Analytics Not Working**: Verify GA measurement ID and gtag implementation

### Logs

Check Supabase edge function logs for debugging:
```bash
supabase functions logs contact-form
supabase functions logs create-subscription
supabase functions logs stripe-webhook
```

## 📞 Support

If you encounter issues:
1. Check the logs first
2. Verify environment variables
3. Test edge functions individually
4. Review RLS policies

This completes the backend setup for a production-grade subscription system!