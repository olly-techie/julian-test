import React from 'react';
import { Clock, MapPin, AlertCircle, Compass, Phone } from 'lucide-react';
import { STUDIO_INFO } from '../data';

export default function Operations() {
  return (
    <section id="operations" className="py-24 bg-[#E8E4DC]/30 border-t border-[#2C3531]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          <div className="lg:col-span-6 bg-[#FBF9F5] rounded-3xl p-8 sm:p-10 border border-[#2C3531]/10 shadow-sm flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#4A6B5D]/10 text-[#4A6B5D] text-xs font-semibold tracking-wider uppercase mb-6">
                <Clock className="w-3.5 h-3.5" />
                <span>Studio Schedule</span>
              </div>

              <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#2C3531] mb-6">
                Opening Hours & Alerts
              </h2>

              <div className="mb-8 p-4 rounded-2xl bg-[#C85A32]/10 border border-[#C85A32]/30 flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-[#C85A32] shrink-0 mt-0.5" />
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#C85A32] block">
                    Seasonal Notice
                  </span>
                  <p className="text-sm text-[#2C3531]/90 mt-1">
                    Spring floral workshop series begins next Thursday. Walk-in bouquet bar open daily during standard hours.
                  </p>
                </div>
              </div>

              <div className="space-y-4 mb-8">
                {STUDIO_INFO.hours.map((h, i) => (
                  <div key={i} className="flex justify-between items-center py-3 border-b border-[#2C3531]/10 text-sm">
                    <span className="font-medium text-[#2C3531]">{h.days}</span>
                    <span className="text-[#C85A32] font-medium font-mono">{h.times}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4">
              <a
                href={`tel:${STUDIO_INFO.phone}`}
                className="inline-flex items-center gap-3 text-sm font-semibold text-[#4A6B5D] hover:text-[#C85A32] transition-colors"
              >
                <Phone className="w-4 h-4" />
                <span>Call Studio Front Desk: {STUDIO_INFO.phone}</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 bg-[#2C3531] text-[#FBF9F5] rounded-3xl p-8 sm:p-10 flex flex-col justify-between shadow-lg">
            <div>
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#8EA89D]/20 text-[#8EA89D] text-xs font-semibold tracking-wider uppercase mb-6">
                <MapPin className="w-3.5 h-3.5" />
                <span>Location & Access</span>
              </div>

              <h2 className="font-serif text-3xl sm:text-4xl font-normal mb-6 text-[#FBF9F5]">
                Visit Our Mission Atelier
              </h2>

              <p className="text-lg text-[#FBF9F5]/90 font-light mb-8 leading-relaxed">
                {STUDIO_INFO.address}
              </p>

              <div className="bg-[#FBF9F5]/10 rounded-2xl p-6 border border-[#FBF9F5]/20 mb-8">
                <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#8EA89D] font-bold mb-3">
                  <Compass className="w-4 h-4" />
                  <span>Neighborhood Transit</span>
                </div>
                <p className="text-sm text-[#FBF9F5]/85 leading-relaxed">
                  {STUDIO_INFO.transit}
                </p>
              </div>
            </div>

            <div>
              <a
                href="https://maps.google.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center w-full py-4 bg-[#C85A32] text-[#FBF9F5] rounded-full font-medium hover:bg-[#B34B27] transition-colors shadow-sm"
              >
                Open in Map Navigation
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}