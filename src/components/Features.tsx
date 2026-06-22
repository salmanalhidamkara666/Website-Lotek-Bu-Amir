import React from 'react';
import { ChefHat, HelpCircle, Flame, Users, Calendar, Footprints, Film, MapPin, Sparkles } from 'lucide-react';

export default function Features() {
  const USP_ITEMS = [
    {
      id: "usp-1",
      icon: <ChefHat className="w-6 h-6 text-leaf-green" />,
      title: "Bumbu Kacang Orisinal & Dadakan",
      description: "Bumbu kacang kami dibuat segar setiap porsi, diulek dadakan menggunakan cobek batu berukuran raksasa. Tanpa bahan pengawet, rasa kencurnya kuat berpadu manis murni gula aren pilihan."
    },
    {
      id: "usp-2",
      icon: <Sparkles className="w-6 h-6 text-chili-red" />,
      title: "Porsi Jumbo Melimpah",
      description: "Kami percaya makanan enak harus mengenyangkan. Porsi Lotek Bu Amir terkenal melimpah, penuh sayuran segar yang renyah dan taburan kerupuk merah garing yang menumpuk tinggi."
    },
    {
      id: "usp-3",
      icon: <Flame className="w-6 h-6 text-amber-600" />,
      title: "Harga Sangat Merakyat",
      description: "Mulai dari belasan ribu rupiah saja, Anda sudah bisa menikmati hidangan legendaris yang sehat, higienis, dan mengenyangkan. Kualitas bintang lima, harga kaki lima tanpa kompromi."
    },
    {
      id: "usp-4",
      icon: <Film className="w-6 h-6 text-peanut-brown" />,
      title: "Suasana Jadul Tempo Dulu",
      description: "Bernostalgia didampingi puluhan poster film klasik Indonesia legendaris layaknya Warkop DKI, Benyamin Sueb, Ateng, dan ornamen tradisional yang bersahaja di dinding warung kami."
    }
  ];

  return (
    <section id="keunikan" className="py-20 bg-rustic-cream/50 border-b border-border-warm relative overflow-hidden">
      {/* Decorative leafy overlays */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-leaf-green/5 rounded-full filter blur-3xl pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="font-mono text-xs uppercase tracking-widest text-[#451a03]/65 font-bold">Mengapa Kami Berbeda?</span>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-peanut-brown mt-2">
            Keunikan Tradisi Lotek Bu Amir
          </h2>
          <div className="w-16 h-1 bg-chili-red mx-auto mt-4 rounded-full" />
        </div>

        {/* Bento Grid layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {USP_ITEMS.map((usp, idx) => (
            <div
              id={`usp-card-${usp.id}`}
              key={usp.id}
              className="bg-white p-6 sm:p-8 rounded-2xl border border-border-warm hover:border-leaf-green/30 hover:shadow-md transition-all group duration-300 relative"
            >
              <div className="absolute top-6 right-6 font-mono text-3xl font-black text-peanut-brown/[0.04] select-none group-hover:text-leaf-green/[0.08] transition-colors">
                0{idx + 1}
              </div>

              <div className="flex items-start space-x-4">
                {/* Icon wrapper */}
                <div className="p-3 bg-rustic-cream rounded-xl shrink-0 group-hover:bg-rustic-cream/70 group-hover:scale-105 transition-all">
                  {usp.icon}
                </div>
                
                {/* Text contents */}
                <div className="space-y-2">
                  <h3 className="font-serif font-bold text-lg sm:text-xl text-peanut-brown leading-snug group-hover:text-leaf-green transition-colors">
                    {usp.title}
                  </h3>
                  <p className="text-sm text-stone-605 leading-relaxed">
                    {usp.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Map Strategic highlight */}
        <div className="mt-12 bg-white rounded-3xl p-6 sm:p-8 border border-border-warm max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center space-x-4">
            <div className="p-3 bg-leaf-green/10 rounded-full text-leaf-green shrink-0">
              <MapPin className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-serif font-bold text-lg text-peanut-brown">Lokasi Strategis di Lembursitu</h4>
              <p className="text-xs text-stone-600 mt-0.5">Berlokasi tepat di tepi Jl. Pelabuhan II, mudah ditemukan dan area parkir motor yang nyaman.</p>
            </div>
          </div>
          <a
            href="#lokasi"
            className="inline-flex items-center space-x-1.5 shrink-0 bg-peanut-brown hover:bg-stone-900 text-cream-sand px-5 py-3 rounded-full text-xs font-bold shadow-sm transition-all"
          >
            <span>Navigasi Peta</span>
          </a>
        </div>

      </div>
    </section>
  );
}
