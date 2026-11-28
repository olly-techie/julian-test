import React, { useState } from 'react';
import { Sparkles, Eye, Filter } from 'lucide-react';
import { PORTFOLIO_ITEMS } from '../data';

export default function Portfolio() {
  const [filter, setFilter] = useState('All');

  const categories = ['All', 'Daily', 'Wedding', 'Sympathy'];

  const filteredItems = filter === 'All' 
    ? PORTFOLIO_ITEMS 
    : PORTFOLIO_ITEMS.filter(item => item.category === filter);

  return (
    <section id="portfolio" className="py-24 bg-[#FBF9F5] border-t border-[#2C3531]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#4A6B5D]/10 text-[#4A6B5D] text-xs font-semibold tracking-wider uppercase mb-4">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Visual Portfolio</span>
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl font-normal text-[#2C3531] tracking-tight">
              Recent Botanical Works
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2 bg-[#E8E4DC] p-1.5 rounded-full border border-[#2C3531]/10">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-5 py-2 rounded-full text-xs font-medium transition-all ${
                  filter === cat
                    ? 'bg-[#2C3531] text-[#FBF9F5] shadow-sm'
                    : 'text-[#2C3531] hover:text-[#C85A32]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item) => (
            <div 
              key={item.id}
              className="group bg-[#E8E4DC]/40 rounded-3xl p-6 border border-[#2C3531]/10 flex flex-col justify-between hover:border-[#C85A32]/50 transition-all duration-300 hover:shadow-xl"
            >
              <div className={`w-full h-56 rounded-2xl ${item.color} border ${item.border} flex flex-col items-center justify-center p-6 relative overflow-hidden group-hover:scale-[1.02] transition-transform`}>
                
                <div className="absolute inset-3 border border-current opacity-30 rounded-xl pointer-events-none" />
                
                <span className="text-[11px] font-bold tracking-widest uppercase px-3 py-1 rounded-full bg-[#FBF9F5]/90 mb-3 shadow-sm">
                  {item.category}
                </span>
                
                <h3 className="font-serif text-xl font-normal text-center leading-snug px-4">
                  {item.title}
                </h3>

                <div className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity bg-[#FBF9F5] text-[#2C3531] p-2 rounded-full shadow-md">
                  <Eye className="w-4 h-4" />
                </div>
              </div>

              <div className="mt-6">
                <div className="flex justify-between items-center text-xs text-[#2C3531]/60 mb-2 font-medium">
                  <span>Season</span>
                  <span className="text-[#C85A32] font-semibold">{item.season}</span>
                </div>
                <p className="text-sm text-[#2C3531]/80 leading-relaxed">
                  {item.description}
                </p>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}