import React from 'react';
import { Network, Shield, Users, Cog, Layers } from 'lucide-react';

const SOVRNetworkSection = () => {
  const networkLayers = [
    {
      id: 1,
      title: 'PM Foundation',
      subtitle: 'Network Layer',
      description: 'The base layer providing fundamental infrastructure for decentralized operations.',
      components: ['Distributed Ledger Technology (DLT)', 'Consensus Mechanisms', 'State Management', 'Data Integrity & Immutability', 'P2P Networking'],
      icon: Network,
      sovereignty: false
    },
    {
      id: 2,
      title: 'PM Endowment',
      subtitle: 'Sovereign Resources Layer',
      description: 'Manages the creation, transfer, and utilization of digital assets and resources within the network.',
      components: ['Digital Assets (Tokens, NFTs)', 'Tokenization Protocols', 'Asset Bridges (inter-chain)', 'Liquidity Pools', 'Oracles (external data feeds)'],
      icon: Shield,
      sovereignty: true
    },
    {
      id: 3,
      title: 'PM Manor',
      subtitle: 'Application Layer',
      description: 'Where user-facing applications and services are built and deployed.',
      components: ['Decentralized Applications (dApps)', 'Smart Contracts', 'User Interface/Experience (UI/UX) Frameworks', 'APIs & SDKs for integration'],
      icon: Cog,
      sovereignty: false
    },
    {
      id: 4,
      title: 'PM Homestead',
      subtitle: 'Trust Orchestration Layer',
      description: 'Focuses on establishing and managing trust, identity, and privacy for users and entities.',
      components: ['Self-Sovereign Identity (SSI)', 'Reputation Systems', 'Privacy Protocols (e.g., ZKPs)', 'Decentralized Dispute Resolution', 'Key Management'],
      icon: Shield,
      sovereignty: true
    },
    {
      id: 5,
      title: 'PM Cohort',
      subtitle: 'Sovereign Societies',
      description: 'Enables the formation and governance of decentralized communities and organizations.',
      components: ['Decentralized Autonomous Organizations (DAOs)', 'On-chain Governance Models', 'Community Pools & Treasury Management', 'Interoperability Frameworks'],
      icon: Users,
      sovereignty: true
    }
  ];

  return (
    <section id="sovr-network" className="section-spacing bg-charcoal-900 border-b border-charcoal-700">
      <div className="container-sovereign">
        {/* Section Header */}
        <div className="text-center mb-20">
          <h2 className="heading-display mb-8">SOVR Network Architecture</h2>
          <p className="text-body-large max-w-2xl mx-auto">
            A robust, five-layer framework designed to support a sovereign digital economy with scalable, trustless infrastructure.
          </p>
        </div>

        {/* Network Overview */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-4 border border-gray-500 px-8 py-4">
            <Layers className="w-5 h-5 text-gray-400" />
            <span className="text-caption text-gray-400 uppercase tracking-wider">
              Five-Layer Architecture
            </span>
          </div>
        </div>

        {/* Network Layers */}
        <div className="mb-24">
          <div className="grid-5-col">
            {networkLayers.map((layer, index) => {
              const IconComponent = layer.icon;
              return (
                <div 
                  key={layer.id}
                  className={`card-surface hover-lift ${
                    layer.sovereignty ? 'border-accent' : ''
                  }`}
                >
                  {/* Layer Badge */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 bg-charcoal-800 border border-gray-500 flex items-center justify-center">
                      <span className="text-body font-bold text-platinum-50">{layer.id}</span>
                    </div>
                    <IconComponent className="w-6 h-6 text-gray-400" />
                  </div>

                  {/* Layer Title */}
                  <div className="mb-6">
                    <h3 className="heading-subsection mb-2">{layer.title}</h3>
                    <p className={`text-caption ${layer.sovereignty ? 'text-sovereignty' : 'text-gray-500'} uppercase tracking-wider`}>
                      {layer.subtitle}
                    </p>
                  </div>

                  {/* Description */}
                  <p className="text-body mb-8 text-gray-400">
                    {layer.description}
                  </p>

                  {/* Components */}
                  <div className="space-y-3">
                    <h4 className="text-caption text-gray-500 uppercase tracking-wider mb-4">
                      Components
                    </h4>
                    {layer.components.map((component, idx) => (
                      <div key={idx} className="flex items-start space-x-3">
                        <div className="w-1 h-1 bg-gray-500 mt-2 flex-shrink-0"></div>
                        <span className="text-body-small text-gray-400 leading-tight">{component}</span>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Network Benefits */}
        <div className="max-w-4xl mx-auto">
          <div className="card-elevated text-center">
            <h3 className="heading-subsection mb-8">Why This Architecture Matters</h3>
            <div className="grid-3-col">
              <div className="space-y-6">
                <div className="w-16 h-16 bg-charcoal-800 border border-gray-500 flex items-center justify-center mx-auto">
                  <Shield className="w-8 h-8 text-gray-400" />
                </div>
                <h4 className="heading-subsection">Scalable Security</h4>
                <p className="text-body text-gray-400">
                  Layered approach ensures security while maintaining performance at scale.
                </p>
              </div>
              <div className="space-y-6">
                <div className="w-16 h-16 bg-charcoal-800 border border-accent flex items-center justify-center mx-auto">
                  <Shield className="w-8 h-8 text-teal-600" />
                </div>
                <h4 className="heading-subsection text-sovereignty">Sovereignty First</h4>
                <p className="text-body text-gray-400">
                  Every layer reinforces individual sovereignty and decentralized control.
                </p>
              </div>
              <div className="space-y-6">
                <div className="w-16 h-16 bg-charcoal-800 border border-gray-500 flex items-center justify-center mx-auto">
                  <Network className="w-8 h-8 text-gray-400" />
                </div>
                <h4 className="heading-subsection">Interoperable</h4>
                <p className="text-body text-gray-400">
                  Cross-layer communication enables seamless integration and expansion.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SOVRNetworkSection;
