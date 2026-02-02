
import React from 'react';
import { Info } from 'lucide-react';

export const PricingSection: React.FC = () => {
  const pricingData = [
    { species: "Walnut", w1: "8.50", w2: "10.50", w3: "12.00" },
    { species: "Cherry", w1: "7.00", w2: "9.50", w3: "11.00" },
    { species: "Hard Maple", w1: "6.50", w2: "8.50", w3: "10.00" },
    { species: "White Oak", w1: "6.00", w2: "8.00", w3: "9.50" },
    { species: "Red Oak", w1: "5.50", w2: "7.50", w3: "8.50" },
    { species: "Ash", w1: "5.00", w2: "7.00", w3: "8.00" },
    { species: "Poplar", w1: "4.50", w2: "6.50", w3: "7.50" },
    { species: "Softwoods (Pine, Cedar)", w1: "3.50", w2: "4.50", w3: "5.50" },
  ];

  return (
    <section id="pricing" className="py-24 bg-[#1C1917] text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-7xl font-extrabold mb-6 leading-none tracking-tighter">
            Lumber <span className="text-[#85562E]">Pricing</span>
          </h2>
          <p className="text-stone-400 text-xl max-w-2xl mx-auto">
            Base rates for live-edge and dimensional lumber per board foot. 
            Final pricing reflects the unique character and cut of each piece.
          </p>
        </div>

        <div className="relative overflow-x-auto rounded-3xl border border-stone-800 bg-stone-900/30 backdrop-blur-sm">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-stone-800 bg-stone-900/50">
                <th className="px-8 py-6 text-sm font-black uppercase tracking-[0.2em] text-[#85562E]">Species</th>
                <th className="px-8 py-6 text-sm font-black uppercase tracking-[0.2em] text-stone-400 text-center">12-19" Wide</th>
                <th className="px-8 py-6 text-sm font-black uppercase tracking-[0.2em] text-stone-400 text-center">20-29" Wide</th>
                <th className="px-8 py-6 text-sm font-black uppercase tracking-[0.2em] text-stone-400 text-center">30"+ / Premium</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-800/50">
              {pricingData.map((row, idx) => (
                <tr key={idx} className="hover:bg-stone-800/30 transition-colors group">
                  <td className="px-8 py-6 font-bold text-lg text-white group-hover:text-[#85562E] transition-colors">{row.species}</td>
                  
                  {/* Column 1 */}
                  <td className="px-8 py-6 text-center">
                    <div className="flex flex-col items-center">
                      <span className="text-[10px] uppercase tracking-widest text-stone-600 font-black mb-0.5">starting at</span>
                      <span className="font-mono text-stone-300 text-lg">${row.w1}</span>
                    </div>
                  </td>

                  {/* Column 2 */}
                  <td className="px-8 py-6 text-center">
                    <div className="flex flex-col items-center">
                      <span className="text-[10px] uppercase tracking-widest text-stone-600 font-black mb-0.5">starting at</span>
                      <span className="font-mono text-stone-300 text-lg">${row.w2}</span>
                    </div>
                  </td>

                  {/* Column 3 */}
                  <td className="px-8 py-6 text-center">
                    <div className="flex flex-col items-center">
                      <span className="text-[10px] uppercase tracking-widest text-stone-500 font-black mb-0.5">starting at</span>
                      <span className="font-mono text-white text-lg font-bold">${row.w3}</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-12 flex flex-col md:flex-row items-center justify-between gap-8 p-8 bg-[#85562E]/5 rounded-2xl border border-[#85562E]/20">
          <div className="flex items-start gap-4">
            <Info className="text-[#85562E] shrink-0 mt-1" size={24} />
            <div className="space-y-2">
              <p className="text-lg text-white font-bold">Base Rates & Customization</p>
              <p className="text-sm text-stone-300 leading-relaxed max-w-2xl">
                Please note that the listed prices are <strong>starting rates</strong> per board foot (BF). 
                We typically apply premiums for custom orders, specialty cuts, book-matched sets, or specific grain patterns. 
                Contact us for a precise quote tailored to your project's specifications.
              </p>
            </div>
          </div>
          <a href="#quote" className="whitespace-nowrap px-8 py-4 bg-[#85562E] text-white rounded-xl font-bold hover:bg-[#6b4525] transition-all hover:scale-105 shadow-xl shadow-[#85562E]/20">
            Request Precise Quote
          </a>
        </div>
      </div>
    </section>
  );
};
