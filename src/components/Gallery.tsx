import React, { useState } from 'react';
import { GALLERY_IMAGES } from '../data';
import { Image, ZoomIn, X, Info } from 'lucide-react';

export default function Gallery() {
  const [selectedImg, setSelectedImg] = useState<{ url: string; title: string; description: string } | null>(null);

  return (
    <section id="galeri" className="py-20 bg-cream-sand border-b border-peanut-brown/5 scroll-mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Gallery Intro */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="font-mono text-xs uppercase tracking-widest text-[#451a03]/60 bg-peanut-brown/5 px-3.5 py-1 rounded-full border border-peanut-brown/10">
            Jepretan Suasana & Hidangan
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-peanut-brown mt-3">
            Sudut Rasa Warung Kami
          </h2>
          <div className="w-16 h-1 bg-leaf-green mx-auto mt-4 rounded-full" />
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {GALLERY_IMAGES.map((img) => (
            <div
              id={`gallery-${img.id}`}
              key={img.id}
              onClick={() => setSelectedImg({ url: img.url, title: img.title, description: img.description })}
              className="bg-white rounded-2xl border border-peanut-brown/10 p-2 shadow-sm hover:shadow-md transition-all duration-300 cursor-pointer group"
            >
              {/* Image panel */}
              <div className="relative h-60 rounded-xl overflow-hidden bg-stone-100">
                <img
                  src={img.url}
                  alt={img.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                
                {/* Visual hover overlay */}
                <div className="absolute inset-0 bg-[#451a03]/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="w-10 h-10 rounded-full bg-cream-sand/90 text-peanut-brown flex items-center justify-center transform scale-90 group-hover:scale-100 transition-transform duration-300 shadow">
                    <ZoomIn className="w-5 h-5" />
                  </div>
                </div>

                {/* Corner Category Tag */}
                <div className="absolute bottom-3 left-3 bg-white/90 backdrop-blur-sm px-2.5 py-1 rounded-lg border border-peanut-brown/15 text-[10px] font-mono font-bold text-peanut-brown">
                  {img.tag}
                </div>
              </div>

              {/* Text metadata */}
              <div className="p-3 text-left">
                <h4 className="font-serif font-bold text-peanut-brown text-sm sm:text-base leading-snug group-hover:text-leaf-green transition-colors">
                  {img.title}
                </h4>
                <p className="text-xs text-stone-500 mt-1 line-clamp-1">{img.description}</p>
              </div>

            </div>
          ))}
        </div>

        {/* Dynamic Lightbox Modal */}
        {selectedImg && (
          <div className="fixed inset-0 z-50 bg-peanut-brown/90 backdrop-blur-md flex items-center justify-center p-4">
            <button
              onClick={() => setSelectedImg(null)}
              className="absolute top-6 right-6 text-cream-sand hover:text-white bg-white/10 hover:bg-white/20 p-2.5 rounded-full transition-colors focus:outline-none"
              aria-label="Close Lightbox"
            >
              <X className="w-6 h-6" />
            </button>

            <div
              className="bg-[#FAF6ED] max-w-2xl w-full rounded-2xl overflow-hidden border-2 border-peanut-brown shadow-2xl animate-scaleUp duration-300"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative h-96 bg-stone-100">
                <img
                  src={selectedImg.url}
                  alt={selectedImg.title}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="p-6 text-left border-t border-peanut-brown/10">
                <span className="inline-flex items-center space-x-1.5 text-[10px] font-mono text-leaf-green font-bold bg-leaf-green/5 px-2 py-1 rounded">
                  <Info className="w-3.5 h-3.5" />
                  <span>Keterangan Foto Kedai</span>
                </span>
                <h3 className="font-serif font-black text-xl text-peanut-brown mt-2">
                  {selectedImg.title}
                </h3>
                <p className="text-sm text-stone-605 mt-1 leading-relaxed">
                  {selectedImg.description}
                </p>
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
