import React from 'react';
import { POSTERS_JADUL } from '../data';
import { Film, Compass, Heart, Hash } from 'lucide-react';

export default function Story() {
  return (
    <section id="tentang" className="py-20 bg-rustic-cream/50 border-y border-border-warm relative scroll-mt-12">
      {/* Subtle line background layout */}
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#1A1A1A 1px, transparent 1px)', backgroundSize: '24px 24px' }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Story Intro Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="font-mono text-xs uppercase tracking-widest text-leaf-green font-bold">Resep Rahasia Sejak Dulu kala</span>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-peanut-brown mt-2">
            Warung Sederhana, Rasa yang Bikin Balik Lagi
          </h2>
          <div className="w-16 h-1 bg-chili-red mx-auto mt-4 rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Detailed Story Copywriting */}
          <div className="lg:col-span-6 space-y-6">
            <p className="text-base text-stone-700 leading-relaxed">
              Warung <strong className="text-peanut-brown font-serif">Lotek Bu Amir</strong> mungkin terlihat sangat bersahaja dari luar. Terletak di tepi Jalan Pelabuhan II, Lembursitu, Sukabumi, kedai sederhana kami didirikan di atas kecintaan terhadap kuliner tradisional Sunda yang jujur dan mengenyangkan.
            </p>
            <p className="text-base text-stone-700 leading-relaxed">
              Di sini, kami menolak jalan pintas. Kacang tanah disangrai dengan sabar, sayuran segar disiapkan setiap pagi, dan ulekan batu legendaris kami tidak pernah berhenti berputar sejak warung pertama kali dibuka. Bumbu kacang kami terkenal kental (<em className="text-leaf-green font-serif font-semibold">medok</em>), berani kencur, memiliki rasa manis gurih yang pas di lidah siapa saja. 
            </p>
            <p className="text-base text-stone-700 leading-relaxed">
              Yang membuat makan di Lotek Bu Amir semakin istimewa adalah suasananya. Sambil menikmati sepiring lotek hangat dengan taburan kerupuk merah melimpah, Anda akan ditemani deretan poster film jadul Indonesia asli di dinding warung—dari banyolan kocak <span className="font-semibold text-peanut-brown">Warkop DKI</span>, kelucuan <span className="font-semibold text-peanut-brown">Ateng & Iskak</span>, hingga aksi cerdik <span className="font-semibold text-peanut-brown">Benyamin Sueb</span>. Suasana tempo dulu inilah yang menciptakan kenangan rasa tersendiri bagi warga kuliner Sukabumi.
            </p>

            {/* Micro visual characteristics */}
            <div className="grid grid-cols-2 gap-4 pt-4">
              <div className="p-4 bg-white rounded-xl border border-border-warm shadow-sm">
                <div className="text-leaf-green font-bold text-lg flex items-center space-x-1.5 font-serif">
                  <Compass className="w-4 h-4" />
                  <span>Cita Rasa Sunda</span>
                </div>
                <p className="text-xs text-stone-600 mt-1">Menggunakan kencur segar berkualitas dan gula merah aren tulen.</p>
              </div>
              <div className="p-4 bg-white rounded-xl border border-border-warm shadow-sm">
                <div className="text-leaf-green font-bold text-lg flex items-center space-x-1.5 font-serif">
                  <Heart className="w-4 h-4" />
                  <span>Porsi Juara</span>
                </div>
                <p className="text-xs text-stone-600 mt-1">Porsi besar yang menjamin pulang dalam keadaan kenyang & bahagia.</p>
              </div>
            </div>
          </div>

          {/* Nostalgic Poster / Atmosphere showcase */}
          <div className="lg:col-span-6 space-y-6">
            <div className="p-6 bg-white rounded-2xl border border-border-warm shadow-sm relative">
              <div className="absolute top-4 right-4 text-peanut-brown/20">
                <Film className="w-10 h-10 scroll" />
              </div>

              <h3 className="text-lg font-serif font-bold text-peanut-brown mb-4 flex items-center space-x-2">
                <span>🏮 Pajangan Dinding Warung Bu Amir</span>
              </h3>
              
              <p className="text-xs text-stone-500 mb-4 italic leading-normal">
                "Pengunjung senang sekali makan di sini sambil senyam-senyum mengingat bioskop jadul keliling tempo dulu..."
              </p>

              <div className="space-y-4">
                {POSTERS_JADUL.map((poster, index) => (
                  <div
                    key={poster.id}
                    className="flex gap-4 p-4 rounded-xl bg-rustic-cream/30 border border-border-warm hover:border-leaf-green/30 hover:shadow-sm transition-all group"
                  >
                    <div className="w-10 h-10 rounded-lg bg-red-50 text-chili-red border border-chili-red/10 flex items-center justify-center font-mono font-bold text-sm shrink-0 group-hover:bg-chili-red group-hover:text-cream-sand transition-all">
                      {index + 1}
                    </div>
                    <div>
                      <h4 className="font-serif font-bold text-peanut-brown text-sm sm:text-base leading-snug group-hover:text-leaf-green transition-colors">
                        {poster.title}
                      </h4>
                      <p className="text-xs font-semibold text-stone-500 mt-0.5">{poster.vibe}</p>
                      <p className="text-xs text-stone-600 mt-1 line-clamp-2 italic">"{poster.desc}"</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-5 text-center">
                <span className="inline-block text-[11px] font-mono uppercase tracking-wider text-stone-500 bg-stone-100 px-3 py-1 rounded-full border border-stone-200">
                  🎞️ Atmosfer Komedi Klasik Tempo Dulu
                </span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
