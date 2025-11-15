import React from 'react';
import { ExternalLink } from 'lucide-react';

const ManifestoSection = () => {
  return (
    <section id="manifesto" className="section-spacing bg-charcoal-900 border-b border-charcoal-700 relative overflow-hidden">
      {/* Subtle Sacred Geometry Background */}
      <div 
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: 'url(/images/sacred-geometry.png)',
          backgroundPosition: 'center',
          backgroundSize: 'cover',
          opacity: 0.03,
          filter: 'grayscale(100%)',
          mixBlendMode: 'overlay'
        }}
      />
      
      <div className="container-sovereign relative z-10">
        {/* Section Header */}
        <div className="mb-24">
          <h2 className="heading-display mb-8">The SOVRism Manifesto</h2>
          <p className="text-body-large max-w-2xl">
            My mission is to deeply eliminate permission from value. I build systems that make the individual ungovernable.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          {/* Manifesto Content */}
          <div className="lg:col-span-7 space-y-16">
            {/* Core Beliefs */}
            <div className="space-y-8">
              <h3 className="heading-subsection">Core Beliefs & Vision</h3>
              <div className="space-y-6">
                <p className="text-body">
                  I believe in the radical decentralization of power and the redistribution of control from centralized entities. 
                  Every individual has the right to financial sovereignty and self-determination, free from external control.
                </p>
                <p className="text-body">
                  Current financial systems are archaic, inequitable, and designed to disempower individuals. 
                  My mission is to build a new, sovereign, permissionless, and trustless financial system for global financial emancipation.
                </p>
              </div>
            </div>

            {/* Core Principles */}
            <div className="space-y-8">
              <h3 className="heading-subsection">Core Principles</h3>
              <div className="grid grid-cols-2 gap-4">
                {['Liberty', 'Autonomy', 'Equality', 'Transparency', 'Trust', 'Innovation'].map((principle) => (
                  <div key={principle} className="border border-charcoal-700 p-4 hover:border-gray-500 transition-colors duration-150">
                    <span className="text-body text-gray-400">{principle}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* The SOVRism Laws */}
            <div className="space-y-8">
              <h3 className="heading-subsection">The SOVRism Laws</h3>
              <div className="space-y-6">
                {[
                  { law: 'Value flows to No One', description: 'Value is intrinsically owned and controlled by its creator/holder.' },
                  { law: 'Power without Permission', description: 'Individuals have inherent agency and do not require external authorization to act or transact.' },
                  { law: 'Autonomy is Automation', description: 'Systems should be self-executing and trustless, minimizing human intervention and potential for corruption.' },
                  { law: 'Reproduction is Obsolescence', description: 'Innovation and iteration are continuous, rendering static systems obsolete.' },
                  { law: 'Knowledge is Sovereignty', description: 'Access to information and the ability to process it is fundamental to self-governance.' },
                ].map((item, index) => (
                  <div key={index} className="border-l border-teal-600 pl-8 py-4">
                    <h4 className="text-heading-3 text-sovereignty mb-2">{item.law}</h4>
                    <p className="text-body text-gray-400">{item.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Identity Card */}
          <div className="lg:col-span-5">
            <div className="card-surface sticky top-24">
              <div className="space-y-8">
                {/* Identity Statement */}
                <div className="text-center space-y-6">
                  <div>
                    <h3 className="heading-subsection text-sovereignty mb-2">Sovereign Identity</h3>
                    <p className="text-body-large text-platinum-50 font-medium">
                      Architect of a Sovereign Digital Economy
                    </p>
                  </div>
                  
                  <div className="space-y-4 text-body-small text-gray-400">
                    <div className="flex items-center space-x-3">
                      <div className="w-1 h-1 bg-semantic-success"></div>
                      <span>Founder & Architect of SOVR EMPIRE</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="w-1 h-1 bg-semantic-success"></div>
                      <span>Visionary & Engineer</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="w-1 h-1 bg-semantic-success"></div>
                      <span>DeFi Protocol Pioneer</span>
                    </div>
                  </div>
                </div>

                {/* Legal Credentials - GM Family Trust */}
                <div className="pt-8 border-t border-charcoal-700">
                  <h4 className="text-caption text-gray-500 uppercase tracking-wider mb-4 text-center">
                    Legal Structure
                  </h4>
                  <div className="bg-charcoal-800 border border-gray-500 p-4">
                    <img 
                      src="/images/family-trust-document.png" 
                      alt="GM Family Trust - SOVR Development Holdings LLC Legal Credentials" 
                      className="w-full h-auto"
                      style={{ 
                        filter: 'grayscale(100%) brightness(0.9) contrast(1.2)'
                      }}
                    />
                  </div>
                  <p className="text-body-small text-gray-500 text-center mt-4">
                    Private Irrevocable Trust - SOVR Development Holdings LLC
                  </p>
                </div>

                {/* Professional Links */}
                <div className="pt-8 border-t border-charcoal-700">
                  <div className="flex items-center justify-center space-x-3">
                    <ExternalLink className="w-4 h-4 text-gray-400" />
                    <a 
                      href="https://www.linkedin.com/in/trustarchitect"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-body text-sovereignty hover:text-teal-700 transition-colors duration-100"
                    >
                      linkedin.com/in/trustarchitect
                    </a>
                  </div>
                </div>

                {/* Empire Declaration */}
                <div className="bg-charcoal-800 border border-gray-500 p-6">
                  <p className="text-body text-platinum-50 font-medium text-center">
                    "I'm building the next era of financial sovereignty."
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

export default ManifestoSection;
