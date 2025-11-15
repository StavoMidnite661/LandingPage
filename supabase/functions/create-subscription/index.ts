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
        const { planType, customerEmail } = await req.json();

        console.log('Subscription creation request:', { planType, customerEmail });

        // Validate required parameters
        if (!planType) {
            throw new Error('Plan type is required');
        }

        if (!customerEmail) {
            throw new Error('Customer email is required');
        }

        // Get environment variables
        const stripeSecretKey = Deno.env.get('STRIPE_SECRET_KEY');
        const serviceRoleKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
        const supabaseUrl = Deno.env.get('SUPABASE_URL');

        if (!stripeSecretKey) {
            throw new Error('Stripe secret key not configured');
        }

        if (!serviceRoleKey || !supabaseUrl) {
            throw new Error('Supabase configuration missing');
        }

        // Define plan configurations
        const planConfigs = {
            'ring-1': {
                priceId: process.env.STRIPE_RING_1_PRICE_ID || 'price_ring_1_monthly',
                amount: 99,
                name: 'Ring Initiate'
            },
            'ring-2': {
                priceId: process.env.STRIPE_RING_2_PRICE_ID || 'price_ring_2_monthly',
                amount: 299,
                name: 'Ring Architect'
            },
            'ring-3': {
                priceId: process.env.STRIPE_RING_3_PRICE_ID || 'price_ring_3_monthly',
                amount: 999,
                name: 'Ring Sovereign'
            }
        };

        const planConfig = planConfigs[planType];
        if (!planConfig) {
            throw new Error('Invalid plan type');
        }

        // Create Stripe customer if needed
        let customerId;
        const customerParams = new URLSearchParams();
        customerParams.append('email', customerEmail);
        customerParams.append('metadata[source]', 'gustavo-maldonado-website');
        customerParams.append('metadata[plan_type]', planType);

        const customerResponse = await fetch('https://api.stripe.com/v1/customers', {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${stripeSecretKey}`,
                'Content-Type': 'application/x-www-form-urlencoded'
            },
            body: customerParams.toString()
        });

        if (!customerResponse.ok) {
            const errorText = await customerResponse.text();
            throw new Error(`Stripe customer creation failed: ${errorText}`);
        }

        const customer = await customerResponse.json();
        customerId = customer.id;

        console.log('Stripe customer created:', customerId);

        // Create Stripe checkout session
        const sessionParams = new URLSearchParams();
        sessionParams.append('mode', 'subscription');
        sessionParams.append('customer', customerId);
        sessionParams.append('line_items[0][price]', planConfig.priceId);
        sessionParams.append('line_items[0][quantity]', '1');
        sessionParams.append('success_url', `${req.headers.get('origin') || 'https://ib0be14dkfn1.space.minimax.io'}?subscription=success`);
        sessionParams.append('cancel_url', `${req.headers.get('origin') || 'https://ib0be14dkfn1.space.minimax.io'}?subscription=cancelled`);
        sessionParams.append('metadata[plan_type]', planType);
        sessionParams.append('metadata[plan_name]', planConfig.name);
        sessionParams.append('metadata[source]', 'gustavo-maldonado-website');

        const sessionResponse = await fetch('https://api.stripe.com/v1/checkout/sessions', {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${stripeSecretKey}`,
                'Content-Type': 'application/x-www-form-urlencoded'
            },
            body: sessionParams.toString()
        });

        if (!sessionResponse.ok) {
            const errorText = await sessionResponse.text();
            throw new Error(`Stripe checkout session creation failed: ${errorText}`);
        }

        const session = await sessionResponse.json();

        console.log('Stripe checkout session created:', session.id);

        // Log the subscription attempt in database
        const subscriptionData = {
            plan_type: planType,
            customer_email: customerEmail,
            stripe_customer_id: customerId,
            session_id: session.id,
            status: 'pending',
            amount: planConfig.amount,
            created_at: new Date().toISOString()
        };

        const dbResponse = await fetch(`${supabaseUrl}/rest/v1/subscription_attempts`, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${serviceRoleKey}`,
                'apikey': serviceRoleKey,
                'Content-Type': 'application/json',
                'Prefer': 'return=representation'
            },
            body: JSON.stringify(subscriptionData)
        });

        if (!dbResponse.ok) {
            console.error('Failed to log subscription attempt in database');
        }

        const result = {
            data: {
                checkoutUrl: session.url,
                sessionId: session.id,
                customerId: customerId,
                planType: planType,
                planName: planConfig.name
            }
        };

        return new Response(JSON.stringify(result), {
            headers: { ...corsHeaders, 'Content-Type': 'application/json' }
        });

    } catch (error) {
        console.error('Subscription creation error:', error);

        const errorResponse = {
            error: {
                code: 'SUBSCRIPTION_CREATION_FAILED',
                message: error.message
            }
        };

        return new Response(JSON.stringify(errorResponse), {
            status: 500,
            headers: { ...corsHeaders, 'Content-Type': 'application/json' }
        });
    }
});