import React from 'react';
import Navigation from './components/Navigation';
import HeroSection from './components/HeroSection';
import ManifestoSection from './components/ManifestoSection';
import CareerTimelineSection from './components/CareerTimelineSection';
import SOVRNetworkSection from './components/SOVRNetworkSection';
import SOVREmpireServicesSection from './components/SOVREmpireServicesSection';
import RAMRINGSubscriptionSection from './components/RAMRINGSubscriptionSection';
import ContactSection from './components/ContactSection';
import { Toaster } from 'react-hot-toast';
import './index.css';

function App() {
  return (
    <div className="min-h-screen bg-charcoal-950 text-platinum-50">
      <Navigation />
      <main>
        <HeroSection />
        <ManifestoSection />
        <CareerTimelineSection />
        <SOVRNetworkSection />
        <SOVREmpireServicesSection />
        <RAMRINGSubscriptionSection />
        <ContactSection />
      </main>
      <Toaster 
        position="top-right"
        toastOptions={{
          style: {
            background: '#1A1A1A',
            color: '#FAFAFA',
            border: '1px solid #404040',
          },
        }}
      />
    </div>
  );
}

export default App;
