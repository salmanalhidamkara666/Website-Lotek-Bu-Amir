import React from 'react';
import { MapPin, Phone, Clock, Compass, Navigation, ArrowRight } from 'lucide-react';

export default function Location() {
  return (
    <section id="lokasi" className="py-20 bg-stone-50 border-b border-peanut-brown/5 scroll-mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Intro */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="font-mono text-xs uppercase tracking-widest text-[#451a03]/60 bg-peanut-brown/5 px-3.5 py-1 rounded-full border border-peanut-brown/10">
            Kunjungi Warung Sederhana Kami
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-peanut-brown mt-3">
            Peta Lokasi & Jam Operasional
          </h2>
          <div className="w-16 h-1 bg-chili-red mx-auto mt-4 rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch max-w-5xl mx-auto">
          
          {/* Left panel: Info cards */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-4">
            
            {/* 1. Alamat Card */}
            <div className="bg-white p-6 rounded-2xl border border-peanut-brown/10 shadow-sm space-y-3 text-left">
              <div className="flex items-center space-x-2 text-leaf-green">
                <MapPin className="w-5 h-5 shrink-0" />
                <h3 className="font-serif font-bold text-peanut-brown text-base">Alamat Cabang Lembursitu</h3>
              </div>
              <p className="text-xs sm:text-sm text-stone-701 font-medium leading-relaxed">
                2VRW+928, Jl. Pelabuhan II, Lembursitu, Kec. Lembursitu, Kabupaten Sukabumi, Jawa Barat 43169
              </p>
              <p className="text-[11px] font-mono text-stone-400">
                (Patokan: Berada tepat di pinggir jalan raya utama Pelabuhan II, berseberangan dekat wilayah Lembursitu)
              </p>
            </div>

            {/* 2. Jam Buka Card */}
            <div className="bg-white p-6 rounded-2xl border border-peanut-brown/10 shadow-sm space-y-3 text-left">
              <div className="flex items-center space-x-2 text-amber-600">
                <Clock className="w-5 h-5 shrink-0" />
                <h3 className="font-serif font-bold text-peanut-brown text-base">Jam Operasional</h3>
              </div>
              
              <div className="space-y-2">
                <div className="flex justify-between text-xs sm:text-sm">
                  <span className="font-semibold text-stone-600">Setiap Hari:</span>
                  <span className="font-bold text-peanut-brown">Buka pukul 09.00 - Habis</span>
                </div>
                <div className="flex justify-between text-xs text-stone-500">
                  <span>Waktu Teramai:</span>
                  <span>11.30 - 13.30 (Jam Makan Siang)</span>
                </div>
              </div>
              
              <p className="text-[11px] font-mono text-chili-red bg-rose-50 px-2 py-1 rounded inline-block">
                *Saran: Mampir sebelum jam 2 siang untuk pilihan sayur terlengkap!
              </p>
            </div>

            {/* 3. Kontak Darurat Warung */}
            <div className="bg-white p-6 rounded-2xl border border-peanut-brown/10 shadow-sm space-y-4 text-left">
              <div className="flex items-center space-x-2 text-chili-red">
                <Phone className="w-5 h-5 shrink-0" />
                <h3 className="font-serif font-bold text-peanut-brown text-base">Telepon / Booking</h3>
              </div>
              
              <p className="text-xs text-stone-605">
                Ingin memesan partai besar untuk arisan, sukuran, rapat kantor, atau takut kehabisan? Hubungi kontak kami:
              </p>

              <div className="grid grid-cols-2 gap-2">
                <a
                  href="tel:085724354993"
                  className="inline-flex items-center justify-center space-x-1.5 bg-chili-red hover:bg-red-800 text-cream-sand py-2.5 rounded-xl text-xs font-bold transition-all shadow-xs"
                >
                  <span>Telepon Kedai</span>
                </a>
                <a
                  href="https://wa.me/6285724354993?text=Halo%20Lotek%20Bu%20Amir%20saya%20ingin%20tanya%20pesanan%20katering..."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center space-x-1.5 bg-emerald-600 hover:bg-emerald-700 text-cream-sand py-2.5 rounded-xl text-xs font-bold transition-all shadow-xs"
                >
                  <span>Chat WhatsApp</span>
                </a>
              </div>
            </div>

          </div>

          {/* Right panel: High Quality styled Google maps view layout */}
          <div className="lg:col-span-7 bg-white rounded-3xl border border-peanut-brown/10 shadow-md p-4 flex flex-col justify-between">
            {/* Stylized custom vector map interface */}
            <div className="bg-[#FAF6ED] rounded-2xl flex-1 relative min-h-72 overflow-hidden border border-peanut-brown/5 flex flex-col items-center justify-center text-center p-6 bg-radial-pattern">
              <div className="absolute inset-0 opacity-15 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#451a03 1px, transparent 1px)', backgroundSize: '16px 16px' }} />
              
              {/* Retro vector graphics imitating Sukabumi street grid */}
              <div className="absolute inset-0 p-4 opacity-25">
                <div className="w-full h-full border border-dashed border-peanut-brown/30 rounded-xl relative">
                  <div className="absolute top-[30%] left-0 right-0 h-4 bg-peanut-brown/20 rotate-3" />
                  <div className="absolute bottom-[30%] left-0 right-0 h-5 bg-peanut-brown/20 -rotate-2" />
                  <div className="absolute left-[40%] top-0 bottom-0 w-4 bg-peanut-brown/20 rotate-12" />
                  <div className="absolute left-[65%] top-0 bottom-0 w-6 bg-peanut-brown/20 -rotate-44" />
                </div>
              </div>

              {/* Pin point */}
              <div className="relative z-10 flex flex-col items-center space-y-3 max-w-sm">
                <div className="w-14 h-14 rounded-full bg-chili-red text-cream-sand flex items-center justify-center shadow-lg border-2 border-white ring-4 ring-chili-red/20 animate-bounce">
                  <MapPin className="w-7 h-7 fill-current" />
                </div>
                <div>
                  <h4 className="font-serif font-black text-lg text-peanut-brown">Warung Lotek Bu Amir</h4>
                  <p className="text-xs text-stone-605 mt-1 leading-relaxed">
                    Lebih dari 15 tahun mengulek rasa orisinal di pinggir Jl. Pelabuhan II, Lembursitu, Sukabumi.
                  </p>
                </div>
              </div>

              {/* Direction compass helper */}
              <div className="absolute bottom-4 right-4 bg-white/95 backdrop-blur-sm px-3 py-1.5 rounded-xl border border-peanut-brown/10 flex items-center space-x-1.5 shadow-sm text-xs font-semibold text-leaf-green">
                <Compass className="w-3.5 h-3.5 animate-spin duration-[10000ms]" />
                <span>2VRW+928 Sukabumi</span>
              </div>
            </div>

            {/* Direct navigation launcher actions */}
            <div className="mt-4 flex flex-col sm:flex-row gap-3 pt-1">
              <a
                href="https://maps.google.com/?q=Lotek+Bu+Amir+Jl.+Pelabuhan+II+Lembursitu+Sukabumi"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center space-x-2 bg-leaf-green hover:bg-emerald-800 text-cream-sand py-3.5 rounded-2xl text-xs sm:text-sm font-bold shadow-sm transition-all hover:-translate-y-0.5"
              >
                <Navigation className="w-4 h-4 fill-current" />
                <span>Buka dengan Google Maps</span>
              </a>
              <a
                href="https://www.google.com/maps/dir/?api=1&destination=-6.9535032,106.9149451"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center space-x-1.5 bg-cream-sand hover:bg-stone-100 text-peanut-brown border border-peanut-brown/20 px-5 py-3 rounded-2xl text-xs font-semibold"
              >
                <span>Petunjuk Arah</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
