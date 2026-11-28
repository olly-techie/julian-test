import React from 'react';
import { ArrowRight, Sparkles, Leaf, Sun, Flower } from 'lucide-react';

export default function Hero({ setActiveTab }) {
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative overflow-hidden pt-12 pb-20 lg:pt-20 lg:pb-32 bg-[#FBF9F5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          <div className="lg:col-span-7 flex flex-col items-start">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#4A6B5D]/10 text-[#4A6B5D] text-xs font-semibold tracking-wider uppercase mb-6 border border-[#4A6B5D]/20">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Mission District Florist & Botanical Atelier</span>
            </div>
            
            <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl font-normal text-[#2C3531] tracking-tight leading-[1.08] mb-6">
              Living Art for <span className="italic text-[#C85A32]">Daily Spaces</span>
            </h1>

            <p className="text-lg sm:text-xl text-[#2C3531]/80 max-w-xl font-light leading-relaxed mb-10">
              Sustainably foraged California wildflowers, heirloom garden roses, and bespoke botanical arrangements crafted daily for walk-in gift buyers and intimate gatherings.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto">
              <button
                onClick={() => scrollToSection('services')}
                className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-[#C85A32] text-[#FBF9F5] rounded-full font-medium hover:bg-[#B34B27] transition-all transform hover:-translate-y-0.5 shadow-md group"
              >
                <span>View Seasonal Menu</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={() => scrollToSection('portfolio')}
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#E8E4DC] text-[#2C3531] rounded-full font-medium hover:bg-[#DCD6CC] transition-all"
              >
                Explore Gallery
              </button>
            </div>

            <div className="mt-12 pt-8 border-t border-[#2C3531]/10 grid grid-cols-3 gap-6 w-full max-w-lg">
              <div>
                <span className="block font-serif text-2xl font-bold text-[#2C3531]">100%</span>
                <span className="text-xs text-[#2C3531]/70 font-medium">Foam-Free Mechanics</span>
              </div>
              <div>
                <span className="block font-serif text-2xl font-bold text-[#2C3531]">24hr</span>
                <span className="text-xs text-[#2C3531]/70 font-medium">Farm-Direct Sourcing</span>
              </div>
              <div>
                <span className="block font-serif text-2xl font-bold text-[#2C3531]">Zero</span>
                <span className="text-xs text-[#2C3531]/70 font-medium">Single-Use Plastics</span>
              </div>
            </div>

          </div>

          <div className="lg:col-span-5 relative">
            <div className="absolute -inset-4 bg-gradient-to-br from-[#8EA89D]/20 to-[#C85A32]/10 rounded-3xl blur-xl -z-10" />
            
            <div className="grid grid-cols-2 gap-4 p-6 bg-[#E8E4DC]/60 rounded-3xl border border-[#2C3531]/10 shadow-inner">
              
              <div className="bg-[#FBF9F5] p-6 rounded-2xl border border-[#2C3531]/10 flex flex-col justify-between transform hover:-translate-y-1 transition-transform">
                <div className="w-10 h-10 rounded-xl bg-[#4A6B5D]/10 flex items-center justify-center text-[#4A6B5D] mb-4">
                  <Flower className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] uppercase tracking-widest text-[#C85A32] font-bold block mb-1">Today's Batch</span>
                  <h3 className="font-serif text-base font-semibold text-[#2C3531]">Spring Hellebore</h3>
                  <p className="text-xs text-[#2C3531]/70 mt-1">With fresh eucalyptus</p>
                </div>
              </div>

              <div className="bg-[#FBF9F5] p-6 rounded-2xl border border-[#2C3531]/10 flex flex-col justify-between transform hover:translate-y-1 transition-transform mt-6">
                <div className="w-10 h-10 rounded-xl bg-[#C85A32]/10 flex items-center justify-center text-[#C85A32] mb-4">
                  <Sun className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] uppercase tracking-widest text-[#4A6B5D] font-bold block mb-1">Heirloom</span>
                  <h3 className="font-serif text-base font-semibold text-[#2C3531]">Garden Roses</h3>
                  <p className="text-xs text-[#2C3531]/70 mt-1">Locally grown in Sonoma</p>
                </div>
              </div>

              <div className="bg-[#FBF9F5] p-6 rounded-2xl border border-[#2C3531]/10 flex flex-col justify-between transform hover:-translate-y-1 transition-transform">
                <div className="w-10 h-10 rounded-xl bg-[#8EA89D]/20 flex items-center justify-center text-[#2C3531] mb-4">
                  <Leaf className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] uppercase tracking-widest text-[#4A6B5D] font-bold block mb-1">Foraged</span>
                  <h3 className="font-serif text-base font-semibold text-[#2C3531]">Wild Branch</h3>
                  <p className="text-xs text-[#2C3531]/70 mt-1">Flowering fruit boughs</p>
                </div>
              </div>

              <div className="bg-[#4A6B5D] text-[#FBF9F5] p-6 rounded-2xl flex flex-col justify-between shadow-sm">
                <div className="w-8 h-8 rounded-lg bg-[#FBF9F5]/20 flex items-center justify-center mb-2">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[10px] uppercase tracking-widest text-[#FBF9F5]/80 font-bold block">Walk-Ins Welcome</span>
                  <h3 className="font-serif text-base font-medium mt-1">Pick up a fresh wrap in 10 mins</h3>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}