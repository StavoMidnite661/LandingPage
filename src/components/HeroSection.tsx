import React from 'react';
import { ChevronDown } from 'lucide-react';

const HeroSection = () => {
  const scrollToNextSection = () => {
    document.querySelector('#manifesto')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="min-h-screen flex items-center relative overflow-hidden">
      {/* Asymmetric 60/40 Layout */}
      <div className="container-sovereign">
        <div className="flex">
          {/* Left 60% - Content */}
          <div className="w-3/5 pr-16 space-y-12">
            {/* Professional Identity */}
            <div className="space-y-4">
              <p className="text-caption text-gray-400">
                SOVEREIGN FINANCE SYSTEMS ARCHITECT
              </p>
              <h1 className="heading-hero">
                Gustavo<br />
                Maldonado
              </h1>
            </div>

            {/* Sovereignty Moment - Title with Teal Accent */}
            <div className="space-y-6">
              <h2 className="heading-display-2 text-sovereignty">
                Architecting the Future of<br />
                Self-Sovereign Infrastructure
              </h2>
            </div>

            {/* Tagline */}
            <p className="text-body-large max-w-2xl">
              I'm building the next era of financial sovereignty. Knowledge finance begins 
              where permission ends — I architect systems that make the individual ungovernable.
            </p>

            {/* Brand Identity */}
            <div className="pt-8">
              <div className="flex items-center space-x-4 text-gray-400">
                <div className="w-16 h-px bg-charcoal-700"></div>
                <span className="text-caption tracking-wider">SOVR EMPIRE</span>
                <div className="w-16 h-px bg-charcoal-700"></div>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex space-x-4 pt-8">
              <button 
                onClick={() => {
                  document.querySelector('#sovr-network')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="btn-primary"
              >
                EXPLORE SOVR NETWORK
              </button>
              <button 
                onClick={() => {
                  document.querySelector('#services')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="btn-secondary"
              >
                VIEW SERVICES
              </button>
            </div>

            {/* Trust Indicators */}
            <div className="pt-16 space-y-3">
              <div className="flex items-center space-x-3">
                <div className="w-1 h-1 bg-semantic-success rounded-full"></div>
                <span className="text-body-small text-gray-400">20+ Years Experience</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-1 h-1 bg-semantic-success rounded-full"></div>
                <span className="text-body-small text-gray-400">Blockchain Pioneer Since 2012</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-1 h-1 bg-semantic-success rounded-full"></div>
                <span className="text-body-small text-gray-400">DeFi Protocol Architect</span>
              </div>
            </div>
          </div>

          {/* Right 40% - Negative Space with Vertical Rule */}
          <div className="w-2/5 flex items-center justify-center relative">
            <div className="absolute left-0 w-px h-96 bg-charcoal-700"></div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
        <button
          onClick={scrollToNextSection}
          className="flex flex-col items-center space-y-2 text-gray-400 hover:text-platinum-50 transition-colors duration-100"
          aria-label="Scroll to next section"
        >
          <span className="text-caption">SCROLL</span>
          <ChevronDown className="w-4 h-4" />
        </button>
      </div>
    </section>
  );
};

export default HeroSection;
