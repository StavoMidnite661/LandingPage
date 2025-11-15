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

-- Subscription Attempts Table (for tracking checkout sessions)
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

-- Subscriptions Table (actual active subscriptions)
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

-- Enable RLS on all tables
ALTER TABLE contact_submissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE subscription_attempts ENABLE ROW LEVEL SECURITY;
ALTER TABLE subscriptions ENABLE ROW LEVEL SECURITY;

-- RLS Policies for contact_submissions
CREATE POLICY "Allow public read access to contact submissions (for admin viewing)"
  ON contact_submissions FOR SELECT 
  USING (true);

CREATE POLICY "Allow insert via edge function" 
  ON contact_submissions FOR INSERT
  WITH CHECK (auth.role() = 'anon');

CREATE POLICY "Allow service role full access"
  ON contact_submissions FOR ALL
  USING (auth.role() = 'service_role');

-- RLS Policies for subscription_attempts
CREATE POLICY "Allow public read access to subscription attempts (for admin viewing)"
  ON subscription_attempts FOR SELECT 
  USING (true);

CREATE POLICY "Allow insert via edge function" 
  ON subscription_attempts FOR INSERT
  WITH CHECK (auth.role() = 'anon');

CREATE POLICY "Allow service role full access"
  ON subscription_attempts FOR ALL
  USING (auth.role() = 'service_role');

-- RLS Policies for subscriptions
CREATE POLICY "Allow public read access to subscriptions (for admin viewing)"
  ON subscriptions FOR SELECT 
  USING (true);

CREATE POLICY "Allow insert via edge function" 
  ON subscriptions FOR INSERT
  WITH CHECK (auth.role() = 'anon');

CREATE POLICY "Allow service role full access"
  ON subscriptions FOR ALL
  USING (auth.role() = 'service_role');

-- Create indexes for better performance
CREATE INDEX idx_contact_submissions_created_at ON contact_submissions(created_at);
CREATE INDEX idx_contact_submissions_status ON contact_submissions(status);
CREATE INDEX idx_subscription_attempts_plan_type ON subscription_attempts(plan_type);
CREATE INDEX idx_subscription_attempts_status ON subscription_attempts(status);
CREATE INDEX idx_subscriptions_plan_type ON subscriptions(plan_type);
CREATE INDEX idx_subscriptions_status ON subscriptions(status);
CREATE INDEX idx_subscriptions_customer_id ON subscriptions(customer_id);