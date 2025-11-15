import React from 'react';
import { Calendar, Award, Code, Briefcase, Building2, Users } from 'lucide-react';

const CareerTimelineSection = () => {
  const careerMilestones = [
    {
      year: '2005-2010',
      role: 'Professional Engineer',
      description: 'Started as a professional engineer, gaining foundational technical expertise and problem-solving skills.',
      icon: Award,
      achievements: ['Technical Infrastructure Design', 'Systems Analysis', 'Project Management']
    },
    {
      year: '2010-2015',
      role: 'Financial Markets Specialist',
      description: 'Moved into financial markets, specializing in risk management and understanding the limitations of existing systems.',
      icon: Briefcase,
      achievements: ['Risk Management Systems', 'Financial Compliance', 'Market Analysis']
    },
    {
      year: '2012-2013',
      role: 'Blockchain Pioneer',
      description: 'Became an early proponent and architect in the nascent blockchain technology space. This is a critical milestone, establishing me as a long-term leader in the field.',
      icon: Code,
      achievements: ['Blockchain Architecture', 'Cryptocurrency Systems', 'Decentralized Protocols'],
      highlight: true
    },
    {
      year: '2015-2020',
      role: 'DeFi System Architect',
      description: 'Created scalable architectures and deployed robust decentralized finance (DeFi) protocols.',
      icon: Building2,
      achievements: ['DeFi Protocol Development', 'Smart Contract Engineering', 'Decentralized Systems']
    },
    {
      year: '2020-Present',
      role: 'Sovereign Finance Architect',
      description: 'Current vision: focused on building the foundational infrastructure for a truly sovereign digital economy, emphasizing financial emancipation and decentralized power.',
      icon: Users,
      achievements: ['SOVR Network Architecture', 'Self-Sovereign Infrastructure', 'Financial Sovereignty Systems']
    }
  ];

  const expertiseAreas = [
    {
      title: 'Blockchain Engineering & Token Architecture',
      skills: ['EVM Development', 'Smart Contracts', 'DeFi Protocols', 'Layer 2 Solutions', 'Web3 Development', 'Tokenomics']
    },
    {
      title: 'Fintech Systems & Payment Infrastructure',
      skills: ['Payment Rails', 'API Integrations', 'Security Frameworks', 'Digital Identity', 'CBDCs', 'Real-time Systems']
    },
    {
      title: 'Trust Layer Implementation',
      skills: ['Applied Cryptography', 'Zero-Knowledge Proofs', 'Self-Sovereign Identity', 'Reputation Systems', 'Privacy Protocols']
    },
    {
      title: 'AI Cohort System Design',
      skills: ['AI/ML Integration', 'Decentralized AI', 'Data Governance', 'Privacy-Preserving AI', 'Algorithmic Transparency']
    }
  ];

  return (
    <section id="career" className="section-spacing bg-charcoal-950">
      <div className="container-sovereign">
        {/* Section Header */}
        <div className="mb-24">
          <h2 className="heading-display mb-8">Professional Journey & Expertise</h2>
          <p className="text-body-large max-w-2xl">
            Over two decades of experience marked by a progression from traditional engineering to pioneering decentralized finance.
          </p>
        </div>

        {/* Career Timeline */}
        <div className="mb-32">
          <div className="max-w-4xl mx-auto relative">
            {/* Timeline Spine */}
            <div className="absolute left-16 top-0 bottom-0 w-px bg-charcoal-700"></div>
            
            {/* Timeline Items */}
            <div className="space-y-16">
              {careerMilestones.map((milestone, index) => {
                const IconComponent = milestone.icon;
                return (
                  <div key={index} className="relative flex items-start">
                    {/* Timeline Node */}
                    <div className={`relative z-10 flex items-center justify-center w-4 h-4 mt-2 ${
                      milestone.highlight 
                        ? 'bg-teal-600 border-2 border-teal-600' 
                        : 'bg-charcoal-900 border-2 border-gray-500'
                    }`}>
                    </div>

                    {/* Content */}
                    <div className="ml-16 flex-1">
                      <div className="card-surface">
                        <div className="mb-6">
                          <div className="text-caption text-gray-500 uppercase tracking-wider mb-2">
                            {milestone.year}
                          </div>
                          <h3 className="heading-subsection mb-4">{milestone.role}</h3>
                          <p className="text-body mb-6">{milestone.description}</p>
                        </div>
                        
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                          {milestone.achievements.map((achievement, idx) => (
                            <div key={idx} className="flex items-center space-x-3">
                              <div className="w-1 h-1 bg-semantic-success"></div>
                              <span className="text-body-small text-gray-400">{achievement}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Expertise Highlights */}
        <div className="space-y-16">
          <div className="text-center">
            <h3 className="heading-display-2 mb-8">Core Competencies</h3>
            <p className="text-body-large max-w-2xl mx-auto">
              Demonstrating a broad and deep technical skill set across four key areas of modern finance and technology.
            </p>
          </div>

          <div className="grid-4-col">
            {expertiseAreas.map((area, index) => (
              <div key={index} className="card-elevated">
                <h4 className="heading-subsection mb-6">{area.title}</h4>
                <div className="space-y-3">
                  {area.skills.map((skill, idx) => (
                    <div 
                      key={idx}
                      className="border border-charcoal-700 p-3 text-body-small text-gray-400 hover:border-gray-500 transition-colors duration-150"
                    >
                      {skill}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CareerTimelineSection;
