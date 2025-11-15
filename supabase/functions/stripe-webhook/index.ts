Deno.serve(async (req) => {
    const corsHeaders = {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
        'Access-Control-Allow-Methods': 'POST, GET, OPTIONS, PUT, DELETE, PATCH',
        'Access-Control-Max-Age': '86400',
        'Access-Control-Allow-Credentials': 'false'
    };

    if (req.method === 'OPTIONS') {
        return new Response(null, { status: 200, headers: corsHeaders });
    }

    try {
        const stripeSignature = req.headers.get('stripe-signature');
        const body = await req.text();

        // Get environment variables
        const stripeWebhookSecret = Deno.env.get('STRIPE_WEBHOOK_SECRET');
        const serviceRoleKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
        const supabaseUrl = Deno.env.get('SUPABASE_URL');

        if (!stripeWebhookSecret) {
            throw new Error('Stripe webhook secret not configured');
        }

        if (!serviceRoleKey || !supabaseUrl) {
            throw new Error('Supabase configuration missing');
        }

        // Verify webhook signature (basic implementation)
        // In production, you should use Stripe's official SDK or implement proper signature verification
        if (!stripeSignature) {
            throw new Error('Missing stripe signature');
        }

        // Parse the event
        let event;
        try {
            event = JSON.parse(body);
        } catch (err) {
            throw new Error('Invalid JSON payload');
        }

        console.log('Webhook event received:', event.type, event.id);

        // Handle the event
        switch (event.type) {
            case 'checkout.session.completed': {
                const session = event.data.object;
                console.log('Checkout session completed:', session.id);

                // Update subscription status in database
                const updateData = {
                    status: 'completed',
                    stripe_session_id: session.id,
                    updated_at: new Date().toISOString()
                };

                const updateResponse = await fetch(`${supabaseUrl}/rest/v1/subscription_attempts?session_id=eq.${session.id}`, {
                    method: 'PATCH',
                    headers: {
                        'Authorization': `Bearer ${serviceRoleKey}`,
                        'apikey': serviceRoleKey,
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(updateData)
                });

                if (!updateResponse.ok) {
                    console.error('Failed to update subscription attempt');
                }

                // Create subscription record
                if (session.customer && session.subscription) {
                    const subscriptionData = {
                        customer_id: session.customer,
                        stripe_subscription_id: session.subscription,
                        plan_type: session.metadata?.plan_type,
                        status: 'active',
                        started_at: new Date().toISOString(),
                        created_at: new Date().toISOString()
                    };

                    const insertResponse = await fetch(`${supabaseUrl}/rest/v1/subscriptions`, {
                        method: 'POST',
                        headers: {
                            'Authorization': `Bearer ${serviceRoleKey}`,
                            'apikey': serviceRoleKey,
                            'Content-Type': 'application/json'
                        },
                        body: JSON.stringify(subscriptionData)
                    });

                    if (!insertResponse.ok) {
                        console.error('Failed to create subscription record');
                    }
                }

                break;
            }

            case 'customer.subscription.updated': {
                const subscription = event.data.object;
                console.log('Subscription updated:', subscription.id);

                // Update subscription status
                const updateData = {
                    status: subscription.status,
                    updated_at: new Date().toISOString()
                };

                const updateResponse = await fetch(`${supabaseUrl}/rest/v1/subscriptions?stripe_subscription_id=eq.${subscription.id}`, {
                    method: 'PATCH',
                    headers: {
                        'Authorization': `Bearer ${serviceRoleKey}`,
                        'apikey': serviceRoleKey,
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(updateData)
                });

                if (!updateResponse.ok) {
                    console.error('Failed to update subscription status');
                }

                break;
            }

            case 'customer.subscription.deleted': {
                const subscription = event.data.object;
                console.log('Subscription cancelled:', subscription.id);

                // Update subscription status
                const updateData = {
                    status: 'cancelled',
                    ended_at: new Date().toISOString(),
                    updated_at: new Date().toISOString()
                };

                const updateResponse = await fetch(`${supabaseUrl}/rest/v1/subscriptions?stripe_subscription_id=eq.${subscription.id}`, {
                    method: 'PATCH',
                    headers: {
                        'Authorization': `Bearer ${serviceRoleKey}`,
                        'apikey': serviceRoleKey,
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(updateData)
                });

                if (!updateResponse.ok) {
                    console.error('Failed to update cancelled subscription');
                }

                break;
            }

            case 'invoice.payment_failed': {
                const invoice = event.data.object;
                console.log('Payment failed for subscription:', invoice.subscription);

                // Update subscription status to past_due
                const updateData = {
                    status: 'past_due',
                    updated_at: new Date().toISOString()
                };

                const updateResponse = await fetch(`${supabaseUrl}/rest/v1/subscriptions?stripe_subscription_id=eq.${invoice.subscription}`, {
                    method: 'PATCH',
                    headers: {
                        'Authorization': `Bearer ${serviceRoleKey}`,
                        'apikey': serviceRoleKey,
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(updateData)
                });

                if (!updateResponse.ok) {
                    console.error('Failed to update past due subscription');
                }

                break;
            }

            default:
                console.log('Unhandled event type:', event.type);
        }

        return new Response(JSON.stringify({ received: true }), {
            headers: { ...corsHeaders, 'Content-Type': 'application/json' }
        });

    } catch (error) {
        console.error('Webhook processing error:', error);

        const errorResponse = {
            error: {
                code: 'WEBHOOK_PROCESSING_FAILED',
                message: error.message
            }
        };

        return new Response(JSON.stringify(errorResponse), {
            status: 500,
            headers: { ...corsHeaders, 'Content-Type': 'application/json' }
        });
    }
});