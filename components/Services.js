import React, { useState } from 'react';
import { Check, Sparkles, ChevronDown, ChevronUp, Gift } from 'lucide-react';
import { SERVICES_DATA } from '../data';

export default function Services() {
  const [expandedCare, setExpandedCare] = useState(null);

  const toggleCare = (id) => {
    setExpandedCare(expandedCare === id ? null : id);
  };

  const scrollToContact = (serviceTitle) => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      const noteInput = document.getElementById('inquiry-message');
      if (noteInput) {
        noteInput.value = `Hello Verdant & Vine, I would like to order/inquire about: ${serviceTitle}`;
      }
    }
  };

  return (
    <section id="services" className="py-24 bg-[#E8E4DC]/40 border-t border-[#2C3531]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="max-w-3xl mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#C85A32]/10 text-[#C85A32] text-xs font-semibold tracking-wider uppercase mb-4">
            <Gift className="w-3.5 h-3.5" />
            <span>Killer Capability</span>
          </div>
          <h2 className="font-serif text-4xl sm:text-5xl font-normal text-[#2C3531] tracking-tight mb-4">
            Services & Live Price List
          </h2>
          <p className="text-lg text-[#2C3531]/80 font-light">
            Every stem is hand-selected from Northern California micro-farms. Transparent pricing with itemized inclusions and lifetime care support.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {SERVICES_DATA.map((service, index) => (
            <div 
              key={service.id}
              className={`bg-[#FBF9F5] rounded-3xl p-8 border ${index === 1 ? 'border-[#C85A32] shadow-xl relative lg:-translate-y-4' : 'border-[#2C3531]/10 shadow-sm'} flex flex-col justify-between transition-all`}
            >
              {index === 1 && (
                <div className="absolute -top-3.5 left-1/2 transform -translate-x-1/2 bg-[#C85A32] text-[#FBF9F5] px-4 py-1 rounded-full text-xs font-medium tracking-wider uppercase shadow-sm">
                  Studio Signature
                </div>
              )}

              <div>
                <div className="flex justify-between items-start gap-4 mb-4">
                  <h3 className="font-serif text-2xl font-normal text-[#2C3531]">
                    {service.title}
                  </h3>
                  <span className="font-serif text-2xl font-bold text-[#C85A32]">
                    {service.price}
                  </span>
                </div>

                <p className="text-sm text-[#2C3531]/75 mb-6 leading-relaxed">
                  {service.subtitle}
                </p>

                <div className="space-y-3 mb-8 pt-6 border-t border-[#2C3531]/10">
                  <span className="text-xs font-bold uppercase tracking-widest text-[#4A6B5D] block mb-3">
                    Itemized Inclusions
                  </span>
                  {service.inclusions.map((inc, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <div className="w-5 h-5 rounded-full bg-[#4A6B5D]/10 text-[#4A6B5D] flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-3 h-3" />
                      </div>
                      <span className="text-sm text-[#2C3531]/90">{inc}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <div className="mb-6 bg-[#E8E4DC]/50 rounded-2xl p-4 border border-[#2C3531]/10">
                  <button 
                    onClick={() => toggleCare(service.id)}
                    className="w-full flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-[#2C3531]"
                  >
                    <span>Botanical Care Guide</span>
                    {expandedCare === service.id ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </button>
                  
                  {expandedCare === service.id && (
                    <p className="text-xs text-[#2C3531]/80 mt-3 pt-3 border-t border-[#2C3531]/10 leading-relaxed">
                      {service.care}
                    </p>
                  )}
                </div>

                <button
                  onClick={() => scrollToContact(service.title)}
                  className={`w-full py-3.5 rounded-full font-medium text-sm transition-colors text-center ${
                    index === 1 
                      ? 'bg-[#C85A32] text-[#FBF9F5] hover:bg-[#B34B27]' 
                      : 'bg-[#4A6B5D] text-[#FBF9F5] hover:bg-[#3B5449]'
                  }`}
                >
                  Select & Inquire
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}