
import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import TrustedBy from './components/TrustedBy';
import ProjectManagement from './components/ProjectManagement';
import FinancialManagement from './components/FinancialManagement';
import FeaturesGrid from './components/FeaturesGrid';
import Testimonials from './components/Testimonials';
import Pricing from './components/Pricing';
import Blog from './components/Blog';
import Community from './components/Community';
import CallToAction from './components/CallToAction';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="text-gray-800 overflow-x-hidden">
      <Header />
      <main>
        <Hero />
        <div className="bg-[#F7F9FC]">
          <TrustedBy />
          <ProjectManagement />
          <FinancialManagement />
          <FeaturesGrid />
          <Testimonials />
          <Pricing />
          <Blog />
          <Community />
          <CallToAction />
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default App;
