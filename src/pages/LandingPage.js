// pages/LandingPage.js - Imports from your restructured folders
import React from 'react';
import PublicLayout from '../components/layout/PublicLayout';
import HeroSection from '../components/landing/HeroSection/HeroSection';
import AboutSection from '../components/landing/AboutSection/AboutSection';
import ConnectionSection from '../components/landing/ConnectionSection/ConnectionSection';
import HowItWorks from '../components/landing/HowItWorks/HowItWorks';
import Testimonials from '../components/landing/Testimonials/Testimonials';
import FAQ from '../components/landing/FAQ/FAQ';
import CTA from '../components/landing/CTA/CTA';

function LandingPage() {
  return (
    <PublicLayout>
      <HeroSection />
      <AboutSection />
      <ConnectionSection />
      <HowItWorks />
      <Testimonials />
      <FAQ />
      <CTA />
    </PublicLayout>
  );
}

export default LandingPage;