import React from 'react';
import { MapPin, Phone, Clock, Mail, Heart, ExternalLink } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="kontak" className="bg-[#1c1917] text-stone-300 relative overflow-hidden">
      
      {/* 1. Final Call-to-Action Section (Pre-Footer) */}
      <div className="relative bg-gradient-to-r from-peanut-brown to-amber-950 py-16 px-4 text-center border-b border-white/10">
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)', backgroundSize: '20px 20px' }} />
        
        <div className="max-w-3xl mx-auto space-y-6 relative z-10">
          <span className="text-amber-400 font-mono text-xs uppercase tracking-widest font-bold">Rekomendasi Kuliner Teratas</span>
          
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-black text-cream-sand leading-tight">
            Lagi di Sukabumi? Jangan Pulang Sebelum Coba Lotek Bu Amir.
          </h2>
          
          <p className="text-stone-300 text-sm sm:text-base leading-relaxed max-w-xl mx-auto font-sans">
            Rasakan sensasi ulekan bumbu kacang medok orisinal yang telah memikat hati ratusan warga Sukabumi dari masa ke masa. Kami siap menyambut Anda dengan porsi melimpah!
          </p>

          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="https://maps.google.com/?q=Lotek+Bu+Amir+Jl.+Pelabuhan+II+Lembursitu+Sukabumi"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2 bg-leaf-green hover:bg-emerald-800 text-cream-sand font-bold px-8 py-4 rounded-xl text-xs sm:text-sm shadow-md hover:scale-102 transition-all"
            >
              <MapPin className="w-4 h-4" />
              <span>Lihat Rute Sekarang</span>
            </a>
            
            <a
              href="tel:085724354993"
              className="inline-flex items-center space-x-2 bg-white/10 hover:bg-white/20 text-cream-sand font-bold px-6 py-4 rounded-xl text-xs sm:text-sm border border-stone-500/20 transition-all"
            >
              <Phone className="w-4 h-4 text-emerald-400" />
              <span>Telepon Langsung ({'0857-2435-4993'})</span>
            </a>
          </div>
        </div>
      </div>

      {/* 2. Main Footer Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          
          {/* Brand Info */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-9 h-9 rounded-full overflow-hidden bg-white flex items-center justify-center border border-white/10">
                <img src="/logo.png" alt="Lotek Bu Amir Logo" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
              <span className="font-serif font-black text-xl text-cream-sand tracking-tight">
                Lotek Bu Amir
              </span>
            </div>
            
            <p className="text-xs text-stone-400 leading-relaxed max-w-sm">
              Kuliner kedai lotek, karedok, dan gado-gado legendaris sejak belasan tahun di Sukabumi. Terkenal dengan ulekan bumbu kacang medok kencur yang segar, porsi super memuaskan, dan suasananya yang kental poster jadul komedi legendaris Indonesia masa lampau.
            </p>

            <div className="flex gap-4 pt-1">
              <span className="text-[10px] uppercase font-mono tracking-wider bg-white/5 border border-white/10 px-2.5 py-1 rounded">
                🥬 Sayuran Segar Terpilih
              </span>
              <span className="text-[10px] uppercase font-mono tracking-wider bg-white/5 border border-white/10 px-2.5 py-1 rounded">
                🥜 Kacang Murni Sangrai
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4 text-left">
            <h4 className="font-serif font-bold text-cream-sand text-md">Navigasi Halaman</h4>
            <ul className="space-y-2 text-xs text-stone-400">
              <li>
                <a href="#beranda" className="hover:text-leaf-green transition-colors">Beranda</a>
              </li>
              <li>
                <a href="#tentang" className="hover:text-leaf-green transition-colors">Tentang Story</a>
              </li>
              <li>
                <a href="#menu" className="hover:text-leaf-green transition-colors">Menu Masakan & Custom</a>
              </li>
              <li>
                <a href="#ulasan" className="hover:text-leaf-green transition-colors">Ulasan Pelanggan</a>
              </li>
              <li>
                <a href="#lokasi" className="hover:text-leaf-green transition-colors">Lokasi & Jam Buka</a>
              </li>
            </ul>
          </div>

          {/* Direct details */}
          <div className="space-y-4 text-left">
            <h4 className="font-serif font-bold text-cream-sand text-md">Detail Kontak</h4>
            <ul className="space-y-3 text-xs text-stone-400">
              <li className="flex items-start space-x-2">
                <MapPin className="w-4 h-4 text-leaf-green shrink-0 mt-0.5" />
                <span>Jl. Pelabuhan II, Lembursitu, Kec. Lembursitu, Kab. Sukabumi, Jawa Barat 43169</span>
              </li>
              <li className="flex items-center space-x-2">
                <Phone className="w-4 h-4 text-leaf-green shrink-0" />
                <span>0857-2435-4993</span>
              </li>
              <li className="flex items-center space-x-2">
                <Clock className="w-4 h-4 text-leaf-green shrink-0" />
                <span>Buka pukul 09.00 - Selesai</span>
              </li>
            </ul>
          </div>

        </div>

        {/* 3. Bottom copyrights */}
        <div className="mt-16 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-500">
          <div>
            <p>&copy; {currentYear} Lotek Bu Amir Sukabumi. Hak Cipta Dilindungi.</p>
          </div>
          
          <div className="flex items-center space-x-1">
            <span>Dibuat dengan</span>
            <Heart className="w-3.5 h-3.5 text-chili-red fill-current" />
            <span>untuk pelestarian Kuliner Legendaris Indonesia</span>
          </div>
        </div>

      </div>

    </footer>
  );
}
