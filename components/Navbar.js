import React, { useState, useEffect } from 'react';
import { Flower2, Menu, X, Phone, Clock } from 'lucide-react';
import { STUDIO_INFO } from '../data';

export default function Navbar({ activeTab, setActiveTab }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isOpenStatus, setIsOpenStatus] = useState({ open: true, text: 'Open Now until 6 PM' });

  useEffect(() => {
    const now = new Date();
    const day = now.getDay();
    const hour = now.getHours();
    
    if (day === 1) {
      setIsOpenStatus({ open: false, text: 'Closed today (Foraging)' });
    } else if ((day >= 2 && day <= 5 && hour >= 9 && hour < 18) || ((day === 0 || day === 6) && hour >= 10 && hour < 16)) {
      setIsOpenStatus({ open: true, text: 'Studio Open Now' });
    } else {
      setIsOpenStatus({ open: false, text: 'Opens Tomorrow at 9 AM' });
    }
  }, []);

  const scrollToSection = (id) => {
    setIsOpen(false);
    setActiveTab(id);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-[#FBF9F5]/90 backdrop-blur-md border-b border-[#2C3531]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          <div 
            onClick={() => scrollToSection('main-content')} 
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-full bg-[#4A6B5D] flex items-center justify-center text-[#FBF9F5] group-hover:bg-[#C85A32] transition-colors">
              <Flower2 className="w-5 h-5" />
            </div>
            <div>
              <span className="font-serif text-xl tracking-wide font-bold text-[#2C3531] block leading-tight">
                {STUDIO_INFO.name}
              </span>
              <span className="text-[11px] uppercase tracking-widest text-[#4A6B5D] font-medium">
                Botanical Studio
              </span>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#E8E4DC]/70 border border-[#2C3531]/10 text-xs">
            <span className={`w-2 h-2 rounded-full ${isOpenStatus.open ? 'bg-[#4A6B5D] animate-pulse' : 'bg-[#C85A32]'}`} />
            <span className="font-medium text-[#2C3531]">{isOpenStatus.text}</span>
          </div>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium tracking-wide text-[#2C3531]">
            <button onClick={() => scrollToSection('services')} className="hover:text-[#C85A32] transition-colors">
              Services & Menu
            </button>
            <button onClick={() => scrollToSection('portfolio')} className="hover:text-[#C85A32] transition-colors">
              Portfolio
            </button>
            <button onClick={() => scrollToSection('operations')} className="hover:text-[#C85A32] transition-colors">
              Hours & Location
            </button>
            <button 
              onClick={() => scrollToSection('contact')}
              className="px-5 py-2.5 bg-[#C85A32] text-[#FBF9F5] rounded-full hover:bg-[#B34B27] transition-colors shadow-sm"
            >
              Inquire & Order
            </button>
          </nav>

          <div className="flex md:hidden items-center gap-3">
            <a 
              href={`tel:${STUDIO_INFO.phone}`}
              aria-label="Call studio"
              className="p-2.5 rounded-full bg-[#4A6B5D] text-[#FBF9F5]"
            >
              <Phone className="w-4 h-4" />
            </a>
            <button
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle Menu"
              className="p-2.5 rounded-full bg-[#E8E4DC] text-[#2C3531]"
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </div>

      {isOpen && (
        <div className="md:hidden absolute top-20 left-0 w-full bg-[#FBF9F5] border-b border-[#2C3531]/10 shadow-lg px-6 py-6 flex flex-col gap-4">
          <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-[#E8E4DC] text-xs mb-2">
            <Clock className="w-4 h-4 text-[#4A6B5D]" />
            <span className="font-medium text-[#2C3531]">{isOpenStatus.text}</span>
          </div>
          <button 
            onClick={() => scrollToSection('services')}
            className="text-left py-2 font-serif text-lg border-b border-[#2C3531]/10 text-[#2C3531]"
          >
            Services & Menu
          </button>
          <button 
            onClick={() => scrollToSection('portfolio')}
            className="text-left py-2 font-serif text-lg border-b border-[#2C3531]/10 text-[#2C3531]"
          >
            Portfolio
          </button>
          <button 
            onClick={() => scrollToSection('operations')}
            className="text-left py-2 font-serif text-lg border-b border-[#2C3531]/10 text-[#2C3531]"
          >
            Hours & Location
          </button>
          <button 
            onClick={() => scrollToSection('contact')}
            className="w-full mt-2 py-3 bg-[#C85A32] text-[#FBF9F5] rounded-full font-medium text-center"
          >
            Inquire & Order
          </button>
        </div>
      )}
    </header>
  );
}