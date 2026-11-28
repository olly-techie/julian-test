import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2 } from 'lucide-react';
import { STUDIO_INFO } from '../data';

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    serviceType: 'Daily Wrap ($65)',
    date: '',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-24 bg-[#FBF9F5] border-t border-[#2C3531]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#4A6B5D]/10 text-[#4A6B5D] text-xs font-semibold tracking-wider uppercase mb-6">
              <Mail className="w-3.5 h-3.5" />
              <span>Get in Touch</span>
            </div>

            <h2 className="font-serif text-4xl sm:text-5xl font-normal text-[#2C3531] mb-6">
              Inquire & Custom Orders
            </h2>

            <p className="text-lg text-[#2C3531]/80 font-light mb-10 leading-relaxed">
              Whether you need a quick walk-in bouquet wrap or a custom tablescape for an upcoming gathering, our studio team is here to assist.
            </p>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-[#4A6B5D]/10 text-[#4A6B5D] flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs uppercase tracking-wider text-[#4A6B5D] font-bold block">Studio Address</span>
                  <p className="text-sm text-[#2C3531] mt-1">{STUDIO_INFO.address}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-[#C85A32]/10 text-[#C85A32] flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs uppercase tracking-wider text-[#C85A32] font-bold block">Direct Phone</span>
                  <a href={`tel:${STUDIO_INFO.phone}`} className="text-sm font-semibold text-[#2C3531] hover:text-[#C85A32] mt-1 block">
                    {STUDIO_INFO.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-[#8EA89D]/20 text-[#2C3531] flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs uppercase tracking-wider text-[#4A6B5D] font-bold block">Email Inquiry</span>
                  <a href={`mailto:${STUDIO_INFO.email}`} className="text-sm font-semibold text-[#2C3531] hover:text-[#C85A32] mt-1 block">
                    {STUDIO_INFO.email}
                  </a>
                </div>
              </div>
            </div>

          </div>

          <div className="lg:col-span-7 bg-[#E8E4DC]/50 rounded-3xl p-8 sm:p-10 border border-[#2C3531]/10 shadow-sm">
            {submitted ? (
              <div className="py-16 text-center flex flex-col items-center justify-center">
                <div className="w-16 h-16 rounded-full bg-[#4A6B5D] text-[#FBF9F5] flex items-center justify-center mb-6 shadow-md">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="font-serif text-3xl font-normal text-[#2C3531] mb-3">
                  Inquiry Received
                </h3>
                <p className="text-[#2C3531]/80 max-w-md mx-auto mb-8">
                  Thank you, {formData.name || 'friend'}. We have received your request regarding {formData.serviceType} and will respond within 2 hours during studio opening hours.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="px-8 py-3.5 bg-[#2C3531] text-[#FBF9F5] rounded-full font-medium text-sm hover:bg-[#C85A32] transition-colors"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <h3 className="font-serif text-2xl font-normal text-[#2C3531] mb-2">
                  Send Studio Message
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-[#2C3531]/80 font-bold mb-2">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Jane Doe"
                      className="w-full px-4 py-3 rounded-2xl bg-[#FBF9F5] border border-[#2C3531]/15 text-[#2C3531] focus:outline-none focus:border-[#C85A32]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-wider text-[#2C3531]/80 font-bold mb-2">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="(415) 555-0199"
                      className="w-full px-4 py-3 rounded-2xl bg-[#FBF9F5] border border-[#2C3531]/15 text-[#2C3531] focus:outline-none focus:border-[#C85A32]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-[#2C3531]/80 font-bold mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="jane@example.com"
                      className="w-full px-4 py-3 rounded-2xl bg-[#FBF9F5] border border-[#2C3531]/15 text-[#2C3531] focus:outline-none focus:border-[#C85A32]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-wider text-[#2C3531]/80 font-bold mb-2">
                      Service Interest
                    </label>
                    <select
                      value={formData.serviceType}
                      onChange={(e) => setFormData({ ...formData, serviceType: e.target.value })}
                      className="w-full px-4 py-3 rounded-2xl bg-[#FBF9F5] border border-[#2C3531]/15 text-[#2C3531] focus:outline-none focus:border-[#C85A32]"
                    >
                      <option>The Artisan Daily Wrap ($65)</option>
                      <option>Ceramic Vessel Arrangement ($115)</option>
                      <option>Intimate Gatherings & Dinner Parties (From $350)</option>
                      <option>Custom Walk-In Bouquet</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#2C3531]/80 font-bold mb-2">
                    Pickup or Event Date
                  </label>
                  <input
                    type="date"
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    className="w-full px-4 py-3 rounded-2xl bg-[#FBF9F5] border border-[#2C3531]/15 text-[#2C3531] focus:outline-none focus:border-[#C85A32]"
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#2C3531]/80 font-bold mb-2">
                    Notes & Special Requests
                  </label>
                  <textarea
                    id="inquiry-message"
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Color palette preferences, allergy notes, or pickup time..."
                    className="w-full px-4 py-3 rounded-2xl bg-[#FBF9F5] border border-[#2C3531]/15 text-[#2C3531] focus:outline-none focus:border-[#C85A32] resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 bg-[#C85A32] text-[#FBF9F5] rounded-full font-medium hover:bg-[#B34B27] transition-colors flex items-center justify-center gap-2 shadow-sm"
                >
                  <span>Submit Studio Inquiry</span>
                  <Send className="w-4 h-4" />
                </button>

              </form>
            )}
          </div>

        </div>

      </div>
    </section>
  );
}