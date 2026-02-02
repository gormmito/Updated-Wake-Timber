
import React from 'react';
import { Layers, Hammer, Flame, Ruler } from 'lucide-react';

export const Services: React.FC = () => {
  const services = [
    {
      title: "Custom Milling",
      desc: "Specialized in 'True to Size' cuts. If you need a full 2\" thick board, that's exactly what you'll get.",
      icon: <Ruler className="w-8 h-8" />,
      image: "https://res.cloudinary.com/dt6ehbxw4/image/upload/IMG_1443_gjiyub.jpg"
    },
    {
      title: "Handcrafted Furniture",
      desc: "Heirloom quality tables, benches, and outdoor seating made from locally harvested NC timber.",
      icon: <Hammer className="w-8 h-8" />,
      image: "https://res.cloudinary.com/dt6ehbxw4/image/upload/IMG_3394_fft4am"
    },
    {
      title: "Contractor Supplies",
      desc: "Bulk lumber quantities delivered fast for residential and commercial construction projects.",
      icon: <Layers className="w-8 h-8" />,
      image: "https://res.cloudinary.com/dt6ehbxw4/image/upload/IMG_2453_mp6upj.jpg"
    },
    {
      title: "Bulk Firewood",
      desc: "Premium seasoned firewood available by the cord or half-cord. Ready for your winter needs.",
      icon: <Flame className="w-8 h-8" />,
      image: "https://res.cloudinary.com/dt6ehbxw4/image/upload/IMG_2353_u9s5co"
    }
  ];

  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold text-stone-900 mb-6">Our Specialties</h2>
          <div className="w-24 h-1 bg-[#85562E] mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((s, i) => (
            <div key={i} className="group flex flex-col h-full bg-[#FDFCF8] rounded-3xl overflow-hidden border border-stone-100 hover:border-[#85562E]/20 transition-all hover:shadow-2xl hover:translate-y-[-5px]">
              <div className="h-48 overflow-hidden">
                <img src={s.image} alt={s.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              </div>
              <div className="p-8 flex flex-col flex-grow">
                <div className="text-[#85562E] mb-6 group-hover:scale-110 transition-transform origin-left">{s.icon}</div>
                <h3 className="text-2xl font-bold text-stone-900 mb-4">{s.title}</h3>
                <p className="text-stone-600 leading-relaxed text-sm flex-grow">{s.desc}</p>
                <div className="mt-8 pt-6 border-t border-stone-100">
                  <a href="#quote" className="text-stone-900 font-bold flex items-center gap-2 hover:gap-4 transition-all group-hover:text-[#85562E]">
                    Get Details <span className="text-xl">→</span>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
