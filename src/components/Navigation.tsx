import React, { useState, useEffect } from 'react';

const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 h-20 transition-all duration-100 ${
      isScrolled 
        ? 'bg-charcoal-950/90 backdrop-blur-[20px] border-b border-charcoal-700' 
        : 'bg-transparent'
    }`}>
      <div className="container-sovereign h-full">
        <div className="flex items-center justify-between h-full">
          {/* Logo */}
          <button 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="text-heading-3 font-bold text-platinum-50 hover:text-teal-600 transition-colors duration-100"
          >
            GM
          </button>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center space-x-12">
            <button 
              onClick={() => scrollToSection('#manifesto')}
              className="nav-link"
            >
              MANIFESTO
            </button>
            <button 
              onClick={() => scrollToSection('#career')}
              className="nav-link"
            >
              CAREER
            </button>
            <button 
              onClick={() => scrollToSection('#sovr-network')}
              className="nav-link"
            >
              SOVR NETWORK
            </button>
            <button 
              onClick={() => scrollToSection('#services')}
              className="nav-link"
            >
              SERVICES
            </button>
            <button 
              onClick={() => scrollToSection('#contact')}
              className="nav-link"
            >
              CONTACT
            </button>
          </div>

          {/* CTA Button */}
          <button 
            onClick={() => scrollToSection('#contact')}
            className="btn-compact"
          >
            GET IN TOUCH
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
