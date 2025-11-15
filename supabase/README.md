# Stripe Subscription Backend Setup

This document outlines the backend setup for the RAM RING subscription system.

## Required Environment Variables

### Supabase
- `SUPABASE_URL`: Your Supabase project URL
- `SUPABASE_ANON_KEY`: Your Supabase anonymous key
- `SUPABASE_SERVICE_ROLE_KEY`: Your Supabase service role key

### Stripe
- `STRIPE_SECRET_KEY`: Your Stripe secret key (starts with sk_test_ or sk_live_)
- `STRIPE_WEBHOOK_SECRET`: Your Stripe webhook signing secret
- `STRIPE_RING_1_PRICE_ID`: Price ID for Ring Initiate plan ($99/month)
- `STRIPE_RING_2_PRICE_ID`: Price ID for Ring Architect plan ($299/month)
- `STRIPE_RING_3_PRICE_ID`: Price ID for Ring Sovereign plan ($999/month)

## Database Schema

The subscription system uses three main tables:

1. **contact_submissions** - Stores contact form submissions
2. **subscription_attempts** - Tracks checkout session creation
3. **subscriptions** - Stores active subscription data

## Edge Functions

Three edge functions are provided:

1. **contact-form** - Handles contact form submissions
2. **create-subscription** - Creates Stripe checkout sessions
3. **stripe-webhook** - Handles Stripe webhook events

## Setup Instructions

1. Create the required tables using the provided migration SQL
2. Deploy the edge functions using batch_deploy_edge_functions
3. Set up Stripe products and price IDs
4. Configure environment variables
5. Test the integration

## Testing

Use the test_edge_function tool to test each edge function with sample data before deploying to production.