import React from 'react';
import { 
  Shield, 
  CreditCard, 
  Bot, 
  Users, 
  ExternalLink,
  Building2,
  Code,
  User
} from 'lucide-react';

const SOVREmpireServicesSection = () => {
  const services = [
    {
      title: 'TrustVault',
      description: 'Asset control smart contracts that enable sovereign ownership and control of digital assets.',
      features: ['Multi-signature treasury management', 'Automated compliance-ready audit trails', 'Programmable asset allocation'],
      icon: Shield,
      sovereignty: true
    },
    {
      title: 'SOVR Credit V1',
      description: 'Dollar-for-dollar sovereign credit token system for transparent, auditable credit issuance.',
      features: ['Collateral-backed credit issuance', 'Real-time credit scoring', 'Interoperable credit rails'],
      icon: CreditCard,
      sovereignty: true
    },
    {
      title: 'Smart Contracts',
      description: 'AI-powered contract creation with enterprise security and automated execution capabilities.',
      features: ['Automated smart contract generation', 'Enterprise-grade security audits', 'ConsenSys audited protocols'],
      icon: Bot,
      sovereignty: false
    },
    {
      title: 'AI Automation',
      description: 'Intelligent automation systems that execute complex financial operations without human intervention.',
      features: ['Trust-verified presentment', 'Automated settlement processing', 'Real-time compliance monitoring'],
      icon: Users,
      sovereignty: false
    }
  ];

  const solutionTypes = [
    {
      title: 'Enterprise Solutions',
      description: 'Corporate treasury and payment infrastructure transformation',
      icon: Building2,
      features: [
        'Multi-signature treasury management',
        'Compliance-ready audit trails',
        'Custom integration support',
        'ConsenSys Security Audited'
      ]
    },
    {
      title: 'Developer APIs',
      description: 'Comprehensive development tools and documentation',
      icon: Code,
      features: [
        'Complete API documentation',
        'Code examples and SDKs',
        'Testnet sandbox environment',
        'Developer community support'
      ]
    },
    {
      title: 'Individual Tools',
      description: 'Personal sovereignty and financial management tools',
      icon: User,
      features: [
        'Personal trust vault setup',
        'QR-based secure payments',
        'Financial sovereignty tracking',
        'SOVR Wallet + Vault access'
      ]
    }
  ];

  const pillars = [
    {
      title: 'Trust & Law',
      description: 'Engineering private trust frameworks that operate outside traditional legal constraints.',
      sovereignty: true
    },
    {
      title: 'Credit & Value',
      description: 'Sovereign credit rails that enable transparent, auditable value transfer.',
      sovereignty: true
    },
    {
      title: 'AI Automation',
      description: 'Intelligent systems that execute financial operations without permission.',
      sovereignty: false
    },
    {
      title: 'Community Impact',
      description: 'Creating inclusive financial infrastructure that empowers communities.',
      sovereignty: false
    }
  ];

  return (
    <section id="services" className="section-spacing bg-charcoal-950">
      <div className="container-sovereign">
        {/* Section Header */}
        <div className="text-center mb-24">
          <h2 className="heading-display mb-8">SOVR EMPIRE Services</h2>
          <p className="text-body-large max-w-4xl mx-auto mb-8">
            Engineering private trust frameworks, sovereign credit rails, and AI-driven execution to move value from intent to outcome.
          </p>
          <div className="flex items-center justify-center space-x-4 text-body-small text-gray-400">
            <span>CONSENSYS AUDITED</span>
            <span>•</span>
            <span>SOC 2 COMPLIANT</span>
            <span>•</span>
            <span>SOVR DEVELOPMENT HOLDINGS LLC</span>
          </div>
        </div>

        {/* Company Mission Statement */}
        <div className="max-w-4xl mx-auto mb-24 text-center">
          <div className="card-elevated">
            <h3 className="heading-subsection text-sovereignty mb-6">Our Mission</h3>
            <p className="text-body-large text-gray-400">
              To engineer private trust frameworks, sovereign credit rails, and AI-driven execution that 
              empowers individuals and organizations to achieve true financial sovereignty in a decentralized digital economy.
            </p>
          </div>
        </div>

        {/* Services Grid */}
        <div className="mb-24">
          <h3 className="heading-display-2 text-center mb-16">Smart Contracts of the Empire</h3>
          <div className="grid-4-col">
            {services.map((service, index) => {
              const IconComponent = service.icon;
              const isTrustVault = service.title === 'TrustVault';
              
              return (
                <div key={index} className={`card-surface hover-lift ${service.sovereignty ? 'border-accent' : ''}`}>
                  <div className="mb-6">
                    {isTrustVault ? (
                      /* SOVRVault Card Image for TrustVault */
                      <div className="mb-6 -mx-6 -mt-6">
                        <img 
                          src="/images/sovrvault-card.png" 
                          alt="SOVRVault Echo Card" 
                          className="w-full h-auto"
                          style={{ 
                            filter: 'grayscale(100%) brightness(0.85) contrast(1.1)',
                            borderBottom: '1px solid #404040'
                          }}
                        />
                      </div>
                    ) : (
                      <div className="w-16 h-16 bg-charcoal-800 border border-gray-500 flex items-center justify-center mb-6">
                        <IconComponent className="w-8 h-8 text-gray-400" />
                      </div>
                    )}
                    <h4 className="heading-subsection mb-4">{service.title}</h4>
                    <p className="text-body text-gray-400 mb-8">{service.description}</p>
                  </div>
                  <div className="space-y-3">
                    <h5 className="text-caption text-gray-500 uppercase tracking-wider">
                      Key Features
                    </h5>
                    {service.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center space-x-3">
                        <div className="w-1 h-1 bg-semantic-success"></div>
                        <span className="text-body-small text-gray-400">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Solution Types */}
        <div className="mb-24">
          <h3 className="heading-display-2 text-center mb-16">Solutions by Audience</h3>
          <div className="grid-3-col">
            {solutionTypes.map((solution, index) => {
              const IconComponent = solution.icon;
              return (
                <div key={index} className="card-elevated text-center">
                  <div className="w-20 h-20 bg-charcoal-800 border border-gray-500 flex items-center justify-center mx-auto mb-8">
                    <IconComponent className="w-10 h-10 text-gray-400" />
                  </div>
                  <h4 className="heading-subsection mb-6">{solution.title}</h4>
                  <p className="text-body text-gray-400 mb-8">{solution.description}</p>
                  <div className="space-y-3 text-left">
                    {solution.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center space-x-3">
                        <div className="w-1 h-1 bg-gray-500"></div>
                        <span className="text-body-small text-gray-400">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Four Pillars */}
        <div className="mb-24">
          <h3 className="heading-display-2 text-center mb-16">The Four Pillars of the Empire</h3>
          <div className="grid-4-col">
            {pillars.map((pillar, index) => (
              <div key={index} className={`card-surface text-center hover-lift ${pillar.sovereignty ? 'border-accent' : ''}`}>
                <div className="w-16 h-16 bg-charcoal-800 border border-gray-500 flex items-center justify-center mx-auto mb-6">
                  <div className="w-4 h-4 bg-gray-500"></div>
                </div>
                <h4 className="heading-subsection mb-6">{pillar.title}</h4>
                <p className="text-body text-gray-400">{pillar.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center">
          <div className="card-elevated max-w-4xl mx-auto">
            <h3 className="heading-subsection mb-8">Ready to Experience SOVR EMPIRE?</h3>
            <p className="text-body text-gray-400 mb-12">
              Join the revolution in financial sovereignty. Explore our solutions, book a demo, or start building today.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
              <a 
                href="https://www.sovr.world/demo"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary inline-flex items-center space-x-3"
              >
                <span>BOOK A DEMO</span>
                <ExternalLink className="w-4 h-4" />
              </a>
              <a 
                href="https://www.sovr.world/console"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary inline-flex items-center space-x-3"
              >
                <span>TRY CONSOLE</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SOVREmpireServicesSection;
