import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import Operations from './components/Operations';
import Contact from './components/Contact';
import Footer from './components/Footer';
import './plorpy/PlorpyBadge';

export default function App() {
  const [activeTab, setActiveTab] = useState('home');

  return (
    <div className="min-h-screen bg-[#FBF9F5] text-[#2C3531] font-sans selection:bg-[#8EA89D]/30">
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main id="main-content">
        <Hero setActiveTab={setActiveTab} />
        <Services />
        <Portfolio />
        <Operations />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
import "./plorpy/PlorpyBadge";
