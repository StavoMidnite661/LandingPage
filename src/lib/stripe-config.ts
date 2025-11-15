// Stripe Configuration
// IMPORTANT: Update these with actual Stripe Price IDs once available

export interface StripePlanConfig {
  id: string;
  name: string;
  stripePriceId: string;  // This will be updated with actual Stripe Price ID
  price: number;
  currency: string;
}

// Placeholder configuration - will be updated with actual Stripe Price IDs
export const STRIPE_PLANS: Record<string, StripePlanConfig> = {
  'ring-1': {
    id: 'ring-1',
    name: 'Ring Initiate',
    stripePriceId: 'price_PLACEHOLDER_RING_1',  // Replace with actual Stripe Price ID
    price: 99,
    currency: 'usd'
  },
  'ring-2': {
    id: 'ring-2',
    name: 'Ring Architect',
    stripePriceId: 'price_PLACEHOLDER_RING_2',  // Replace with actual Stripe Price ID
    price: 299,
    currency: 'usd'
  },
  'ring-3': {
    id: 'ring-3',
    name: 'Ring Sovereign',
    stripePriceId: 'price_PLACEHOLDER_RING_3',  // Replace with actual Stripe Price ID
    price: 999,
    currency: 'usd'
  }
};

// Check if Stripe is properly configured
export const isStripeConfigured = () => {
  return !STRIPE_PLANS['ring-1'].stripePriceId.includes('PLACEHOLDER');
};
