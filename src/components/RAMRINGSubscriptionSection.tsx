import React, { useState } from 'react';
import { Check, Zap, Star, Users, Shield } from 'lucide-react';
import toast from 'react-hot-toast';

const RAMRINGSubscriptionSection = () => {
  const [loading, setLoading] = useState<string | null>(null);
  const [subscriptionEmail, setSubscriptionEmail] = useState<string>('');
  const [linkedinUrl, setLinkedinUrl] = useState<string>('');
  const [selectedTier, setSelectedTier] = useState<string | null>(null);

  const subscriptionTiers = [
    {
      id: 'ring-1',
      name: 'Ring Initiate',
      price: '$99',
      period: 'month',
      description: 'Perfect for individuals starting their sovereignty journey',
      features: [
        'Access to SOVR Network foundation layer',
        'Basic TrustVault functionality',
        'Monthly market insights & analysis',
        'Community access (500+ members)',
        'Educational resources & guides'
      ],
      limitations: [
        'Limited to 3 TrustVault accounts',
        'Basic analytics only',
        'Email support only'
      ],
      icon: Shield,
      popular: false,
      free: true
    },
    {
      id: 'ring-2',
      name: 'Ring Architect',
      price: '$299',
      period: 'month',
      description: 'Advanced features for serious sovereignty builders',
      features: [
        'Full SOVR Network access (all 5 layers)',
        'Advanced TrustVault with AI automation',
        'SOVR Credit V1 integration',
        'Weekly strategy calls with Gustavo',
        'Priority community access (2000+ members)',
        'Custom smart contract development',
        'API access for integration',
        'Phone & email support'
      ],
      limitations: [
        'Up to 10 TrustVault accounts',
        'Limited API calls (10,000/month)'
      ],
      icon: Star,
      popular: true,
      free: true
    },
    {
      id: 'ring-3',
      name: 'Ring Sovereign',
      price: '$999',
      period: 'month',
      description: 'Ultimate sovereignty for institutions & enterprises',
      features: [
        'Unlimited SOVR Network access',
        'White-label TrustVault solutions',
        'Direct integration with legacy systems',
        'Monthly private sessions with Gustavo',
        'Exclusive Sovereign Societies membership',
        'Custom AI automation development',
        'Full enterprise API suite',
        'Dedicated account manager',
        '24/7 priority support',
        'Custom security audits'
      ],
      limitations: [],
      icon: Star,
      popular: false,
      free: true
    }
  ];

  const benefits = [
    {
      icon: Users,
      title: 'Exclusive Community',
      description: 'Access to a curated network of sovereignty advocates and builders'
    },
    {
      icon: Zap,
      title: 'Cutting-Edge Tools',
      description: 'First access to the latest SOVR Network innovations and protocols'
    },
    {
      icon: Shield,
      title: 'Enhanced Security',
      description: 'Advanced security features and private trust framework access'
    },
    {
      icon: Star,
      title: 'Direct Mentorship',
      description: 'Personal guidance from Gustavo on your sovereignty journey'
    }
  ];

  const handleJoinFree = async (tierId: string) => {
    // Validate email
    if (!subscriptionEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(subscriptionEmail)) {
      toast.error('Please enter a valid email address');
      setSelectedTier(tierId);
      document.getElementById('subscription-email-input')?.focus();
      return;
    }

    setLoading(tierId);
    
    try {
      // Track free participation intent
      if (typeof window.gtag !== 'undefined') {
        window.gtag('event', 'free_participation_intent', {
          tier_id: tierId,
          tier_name: subscriptionTiers.find(t => t.id === tierId)?.name || 'Unknown',
          page_location: window.location.href
        });
      }

      const tierName = subscriptionTiers.find(t => t.id === tierId)?.name || 'Unknown';

      // Submit to contact form edge function for free participation tracking
      const response = await fetch(`${import.meta.env.VITE_SUPABASE_URL}/functions/v1/contact-form`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
        },
        body: JSON.stringify({
          name: 'RAM RING Free Participant',
          email: subscriptionEmail,
          message: `Free participation request for ${tierName}. LinkedIn: ${linkedinUrl || 'Not provided'}`
        })
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error?.message || 'Failed to process request');
      }

      // Success - show confirmation
      toast.success(`Welcome to ${tierName}! Check your email for access details.`, { 
        duration: 5000 
      });
      
      // Clear form
      setSubscriptionEmail('');
      setLinkedinUrl('');
      setSelectedTier(null);
      setLoading(null);

    } catch (error) {
      console.error('Free participation error:', error);
      toast.error(error instanceof Error ? error.message : 'Failed to process request. Please try again.');
      setLoading(null);
    }
  };

  return (
    <section id="subscription" className="section-spacing bg-charcoal-900 border-b border-charcoal-700">
      <div className="container-sovereign">
        {/* Section Header */}
        <div className="text-center mb-24">
          <h2 className="heading-display mb-8">RAM RING Subscription</h2>
          <p className="text-body-large max-w-3xl mx-auto mb-12">
            Join the exclusive community of sovereign finance architects. Access advanced tools, 
            direct mentorship, and the latest innovations in decentralized financial systems.
          </p>
          <div className="inline-flex items-center space-x-4 border border-accent bg-teal-600 px-8 py-4">
            <Zap className="w-5 h-5 text-platinum-50" />
            <span className="text-caption text-platinum-50 font-bold uppercase tracking-wider">NO COST PARTICIPATION - FREE ACCESS</span>
          </div>
        </div>

        {/* Subscription Details Form */}
        <div className="max-w-2xl mx-auto mb-24">
          <div className="card-surface">
            <h3 className="heading-subsection mb-8 text-center">Enter Your Details</h3>
            <p className="text-body text-gray-400 mb-8 text-center">
              Provide your information to join RAM RING for free
            </p>
            <div className="space-y-6">
              <div>
                <label htmlFor="subscription-email-input" className="text-caption text-gray-500 uppercase tracking-wider mb-2 block">
                  Email Address *
                </label>
                <input
                  type="email"
                  id="subscription-email-input"
                  value={subscriptionEmail}
                  onChange={(e) => setSubscriptionEmail(e.target.value)}
                  required
                  className="input-field w-full"
                  placeholder="your@email.com"
                />
              </div>
              <div>
                <label htmlFor="linkedin-url-input" className="text-caption text-gray-500 uppercase tracking-wider mb-2 block">
                  LinkedIn Profile URL (Optional)
                </label>
                <input
                  type="url"
                  id="linkedin-url-input"
                  value={linkedinUrl}
                  onChange={(e) => setLinkedinUrl(e.target.value)}
                  className="input-field w-full"
                  placeholder="https://linkedin.com/in/yourprofile"
                />
              </div>
              <div className="pt-4 border-t border-charcoal-700">
                <p className="text-body-small text-sovereignty text-center">
                  Select your tier below to get instant free access
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Benefits Overview */}
        <div className="grid-4-col mb-24">
          {benefits.map((benefit, index) => {
            const IconComponent = benefit.icon;
            return (
              <div key={index} className="text-center">
                <div className="w-20 h-20 bg-charcoal-800 border border-gray-500 flex items-center justify-center mx-auto mb-8">
                  <IconComponent className="w-10 h-10 text-gray-400" />
                </div>
                <h3 className="heading-subsection mb-4">{benefit.title}</h3>
                <p className="text-body text-gray-400">{benefit.description}</p>
              </div>
            );
          })}
        </div>

        {/* Pricing Cards */}
        <div className="grid-3-col max-w-6xl mx-auto mb-24">
          {subscriptionTiers.map((tier) => {
            const IconComponent = tier.icon;
            return (
              <div 
                key={tier.id} 
                className={`card-elevated hover-lift relative ${
                  tier.popular ? 'border-accent' : ''
                }`}
              >
                {/* Popular Badge */}
                {tier.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <div className="bg-teal-600 text-platinum-50 px-6 py-2 text-caption font-semibold uppercase tracking-wider">
                      Most Popular
                    </div>
                  </div>
                )}

                <div className="text-center mb-8">
                  {/* Icon */}
                  <div className="w-20 h-20 bg-charcoal-800 border border-gray-500 flex items-center justify-center mx-auto mb-8">
                    <IconComponent className="w-10 h-10 text-gray-400" />
                  </div>

                  {/* Tier Name */}
                  <h3 className="heading-subsection mb-4">{tier.name}</h3>

                  {/* Price - Crossed Out with Free */}
                  <div className="mb-6">
                    <div className="relative inline-block">
                      <span className="text-display-2 font-bold text-gray-600 line-through">{tier.price}</span>
                      <span className="text-body text-gray-600 line-through">/{tier.period}</span>
                    </div>
                    <div className="mt-2">
                      <span className="text-display-2 font-bold text-teal-600">FREE</span>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-body text-gray-400">{tier.description}</p>
                </div>

                {/* Features */}
                <div className="space-y-6 mb-8">
                  <h4 className="text-caption text-gray-500 uppercase tracking-wider">
                    What's Included
                  </h4>
                  <div className="space-y-3">
                    {tier.features.map((feature, idx) => (
                      <div key={idx} className="flex items-start space-x-3">
                        <Check className="w-4 h-4 text-semantic-success mt-1 flex-shrink-0" />
                        <span className="text-body-small text-gray-400">{feature}</span>
                      </div>
                    ))}
                  </div>

                  {/* Limitations */}
                  {tier.limitations.length > 0 && (
                    <div className="pt-6 border-t border-charcoal-700">
                      <h5 className="text-caption text-gray-500 uppercase tracking-wider mb-4">
                        Limitations
                      </h5>
                      <div className="space-y-3">
                        {tier.limitations.map((limitation, idx) => (
                          <div key={idx} className="flex items-start space-x-3">
                            <div className="w-4 h-4 border border-gray-500 mt-1 flex-shrink-0"></div>
                            <span className="text-body-small text-gray-500">{limitation}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* CTA Button */}
                <button
                  onClick={() => handleJoinFree(tier.id)}
                  disabled={loading === tier.id}
                  className={`w-full h-14 font-semibold tracking-wider uppercase transition-all duration-100 ${
                    tier.popular
                      ? 'bg-teal-600 text-platinum-50 hover:bg-teal-700'
                      : 'bg-charcoal-800 text-platinum-50 border border-gray-500 hover:border-teal-600'
                  } ${
                    loading === tier.id ? 'opacity-50 cursor-not-allowed' : ''
                  }`}
                >
                  {loading === tier.id ? 'PROCESSING...' : `JOIN ${tier.name.toUpperCase()} FREE`}
                </button>
              </div>
            );
          })}
        </div>

        {/* FAQ */}
        <div className="max-w-4xl mx-auto">
          <div className="card-surface">
            <h3 className="heading-subsection text-center mb-16">Frequently Asked Questions</h3>
            <div className="grid-2-col gap-12">
              <div className="space-y-6">
                <div>
                  <h4 className="heading-subsection mb-4">What is the RAM RING?</h4>
                  <p className="text-body text-gray-400">
                    The RAM RING is an exclusive membership program that provides access to advanced SOVR Network tools, 
                    direct mentorship from Gustavo, and a community of sovereignty advocates.
                  </p>
                </div>
                <div>
                  <h4 className="heading-subsection mb-4">What about my data and privacy?</h4>
                  <p className="text-body text-gray-400">
                    Your data is secure and private. We only collect the information necessary to provide you with 
                    access to RAM RING benefits. You can leave the program at any time.
                  </p>
                </div>
              </div>
              <div className="space-y-6">
                <div>
                  <h4 className="heading-subsection mb-4">Is it really free?</h4>
                  <p className="text-body text-gray-400">
                    Yes, RAM RING is now completely free. We believe in making financial sovereignty accessible 
                    to everyone. No credit card required, no hidden fees.
                  </p>
                </div>
                <div>
                  <h4 className="heading-subsection mb-4">How do I get started?</h4>
                  <p className="text-body text-gray-400">
                    Simply enter your email, choose your tier, and click join. You'll receive immediate access 
                    to all benefits via email. Our team will also reach out to schedule your onboarding call.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default RAMRINGSubscriptionSection;
