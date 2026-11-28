import React from 'react';
import { Flower2, Heart } from 'lucide-react';
import { STUDIO_INFO } from '../data';

export default function Footer() {
  return (
    <footer className="bg-[#2C3531] text-[#FBF9F5] py-16 border-t border-[#FBF9F5]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-[#4A6B5D] flex items-center justify-center text-[#FBF9F5]">
                <Flower2 className="w-5 h-5" />
              </div>
              <span className="font-serif text-2xl tracking-wide font-bold">
                {STUDIO_INFO.name}
              </span>
            </div>
            <p className="text-[#FBF9F5]/80 max-w-sm font-light text-sm leading-relaxed mb-6">
              Neighborhood botanical studio and floral design atelier rooted in the Mission District. Sustainable, organic, and crafted with reverence for nature's rhythms.
            </p>
          </div>

          <div>
            <h4 className="font-serif text-lg font-normal mb-4 text-[#8EA89D]">Quick Links</h4>
            <ul className="space-y-2 text-sm text-[#FBF9F5]/80">
              <li><a href="#services" className="hover:text-[#C85A32] transition-colors">Services & Pricing</a></li>
              <li><a href="#portfolio" className="hover:text-[#C85A32] transition-colors">Visual Portfolio</a></li>
              <li><a href="#operations" className="hover:text-[#C85A32] transition-colors">Hours & Directions</a></li>
              <li><a href="#contact" className="hover:text-[#C85A32] transition-colors">Custom Orders</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-lg font-normal mb-4 text-[#8EA89D]">Visit & Contact</h4>
            <p className="text-sm text-[#FBF9F5]/80 mb-2">{STUDIO_INFO.address}</p>
            <p className="text-sm text-[#FBF9F5]/80 mb-2">{STUDIO_INFO.phone}</p>
            <p className="text-sm text-[#FBF9F5]/80">{STUDIO_INFO.email}</p>
          </div>

        </div>

        <div className="pt-8 border-t border-[#FBF9F5]/10 flex flex-col sm:flex-row items-center justify-between text-xs text-[#FBF9F5]/60">
          <p>© {new Date().getFullYear()} {STUDIO_INFO.name}. All rights reserved.</p>
          <p className="flex items-center gap-1 mt-4 sm:mt-0">
            Crafted with <Heart className="w-3.5 h-3.5 text-[#C85A32] fill-current" /> for San Francisco botanical lovers.
          </p>
        </div>
      </div>
    </footer>
  );
}