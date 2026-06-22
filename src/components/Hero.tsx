import React from 'react';
import { motion } from 'motion/react';
import { MapPin, Phone, Award, Flame, Leaf, ArrowRight, Star } from 'lucide-react';

export default function Hero() {
  return (
    <section
      id="beranda"
      className="relative min-h-screen pt-28 pb-16 flex items-center justify-center overflow-hidden bg-[#FDFCF8] paper-texture"
    >
      {/* Decorative layout background vertical tags */}
      <div className="absolute right-0 top-0 h-full w-12 border-l border-border-warm flex flex-col items-center justify-center hidden lg:flex select-none pointer-events-none">
        <span className="vertical-text text-[10px] text-stone-400 font-bold uppercase tracking-[0.3em]">
          SUKABUMI • JAWA BARAT • INDONESIA
        </span>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full pt-4 md:pt-8 pr-4 lg:pr-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Text Content */}
          <div className="lg:col-span-7 flex flex-col justify-center space-y-8">
            
            {/* Badges container */}
            <div className="flex flex-wrap gap-2.5">
              <span className="inline-flex items-center space-x-1.5 bg-leaf-green/10 text-leaf-green px-3.5 py-1.5 rounded-full text-xs font-semibold border border-leaf-green/20">
                <Leaf className="w-3.5 h-3.5" />
                <span>Rasa Orisinal Khas Sunda</span>
              </span>
              <span className="inline-flex items-center space-x-1.5 bg-rustic-cream text-peanut-brown px-3.5 py-1.5 rounded-full text-xs font-semibold border border-border-warm">
                <Award className="w-3.5 h-3.5" />
                <span>Kuliner Legendaris Lembursitu</span>
              </span>
              <span className="inline-flex items-center space-x-1.5 bg-red-50 text-chili-red px-3.5 py-1.5 rounded-full text-xs font-semibold border border-chili-red/10">
                <Flame className="w-3.5 h-3.5" />
                <span>Hanya Rp 17 Ribu</span>
              </span>
            </div>

            {/* Headline and Subheadline */}
            <div className="space-y-4">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-serif font-bold text-peanut-brown tracking-tight leading-[1.1]">
                Lotek Legendaris <br />
                <span className="text-leaf-green italic font-normal relative inline-block">
                  Sukabumi
                </span>{' '}
                dengan Rasa yang Tetap Orisinal
              </h1>
              <p className="text-base sm:text-lg text-stone-600 font-sans leading-relaxed max-w-xl">
                Nikmati lotek, karedok, dan gado-gado khas Bu Amir di Lembursitu. Porsi mantap, bumbu kacang medok, harga tetap ramah di kantong warga dari masa ke masa.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
              <a
                href="https://maps.google.com/?q=Lotek+Bu+Amir+Jl.+Pelabuhan+II+Lembursitu+Sukabumi"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center space-x-2 bg-leaf-green hover:bg-emerald-800 text-cream-sand px-8 py-4 rounded-xl text-sm font-bold shadow-lg shadow-green-900/10 transition-all hover:-translate-y-0.5"
              >
                <MapPin className="w-4 h-4" />
                <span>Lihat Rute ke Warung</span>
              </a>

              <a
                href="https://wa.me/6285724354993?text=Halo%20Lotek%20Bu%20Amir%2C%20saya%20tertarik%20untuk%20 memesan%20lotek%20/%20tanya%20info..."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center space-x-2 bg-white hover:bg-stone-50 text-peanut-brown border border-border-warm px-8 py-4 rounded-xl text-sm font-bold transition-all hover:border-peanut-brown"
              >
                <Phone className="w-4 h-4 text-emerald-600" />
                <span>Hubungi Sekarang</span>
              </a>
            </div>

            {/* Simple stats / info highlight */}
            <div className="pt-6 border-t border-border-warm flex flex-wrap items-center gap-6 text-sm text-stone-600">
              <div className="flex items-center space-x-1">
                <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
                <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
                <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
                <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
                <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
                <span className="font-bold text-peanut-brown ml-1">4.8+</span>
                <span className="text-stone-500">(Ratusan Review Google Maps)</span>
              </div>
              <div className="h-4 w-px bg-border-warm hidden sm:block" />
              <div>
                Buka Setiap Hari: <span className="font-semibold text-peanut-brown">09:00 - Selesai</span>
              </div>
            </div>

          </div>

          {/* Graphic Image Showcase */}
          <div className="lg:col-span-5 relative flex justify-center items-center">
            
            {/* Visual background backing */}
            <div className="absolute inset-0 bg-rustic-cream rounded-full scale-95 -rotate-6 border border-border-warm" />

            <div className="relative">
              {/* Outer decorative items */}
              <div className="absolute -top-6 -right-6 z-20 bg-[#C42021] text-white rounded-full w-28 h-28 flex flex-col items-center justify-center p-3 shadow-2xl rotate-12 border-4 border-cream-sand">
                <span className="text-[8px] font-bold uppercase tracking-widest opacity-80">Wajib Coba</span>
                <span className="text-lg font-serif italic whitespace-nowrap">Lotek Spesial</span>
                <span className="text-[10px] text-amber-300 font-mono font-bold">Pakai Telur</span>
              </div>

              <div className="absolute -bottom-6 -left-6 z-20 bg-leaf-green text-cream-sand p-3.5 sm:p-4 rounded-xl shadow-lg flex items-center space-x-2 border border-cream-sand/20">
                <div className="p-1 bg-cream-sand/20 rounded-lg">
                  <Flame className="w-4 h-4 text-amber-400 fill-amber-400" />
                </div>
                <div>
                  <p className="text-xs font-semibold leading-none">Ulekan Dadakan</p>
                  <p className="text-[9px] font-mono text-cream-sand/80 mt-1 whitespace-nowrap">Sesuai Selera Anda</p>
                </div>
              </div>

              {/* Main Dish Image Wrapped in a modern rustic frame */}
              <div className="overflow-hidden rounded-[2rem] border-4 border-peanut-brown shadow-xl w-72 h-72 sm:w-85 sm:h-85 lg:w-96 lg:h-96 relative group transition-transform hover:scale-[1.01] duration-300">
                <img
                  src="/lotek.jpg"
                  alt="Lotek Legendaris bumbu kacang medok"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-peanut-brown/70 via-transparent to-transparent opacity-85" />
                <div className="absolute bottom-6 left-0 right-0 px-6 text-cream-sand text-left">
                  <p className="text-xs font-mono uppercase tracking-widest text-[#F5F2ED] opacity-90">Paling Legendaris</p>
                  <p className="text-xl font-serif font-normal italic">Sayur Rebus Segar & Siraman Saus Kacang Alami</p>
                </div>
              </div>

              {/* Floating ingredient decorative card */}
              <div className="absolute top-[40%] -right-10 bg-white/95 backdrop-blur-sm px-4 py-2.5 rounded-xl border border-border-warm shadow-md flex items-center space-x-2 max-w-xs">
                <div className="w-2 h-2 rounded-full bg-chili-red animate-ping" />
                <p className="text-[11px] font-semibold text-stone-700">Cabai Rawit Merah Asli Sukabumi!</p>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
