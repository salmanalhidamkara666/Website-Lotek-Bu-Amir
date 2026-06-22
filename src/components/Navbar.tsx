import React, { useState, useEffect } from 'react';
import { Menu, X, MapPin, Sparkles } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Beranda', href: '#beranda' },
    { name: 'Tentang', href: '#tentang' },
    { name: 'Menu', href: '#menu' },
    { name: 'Ulasan', href: '#ulasan' },
    { name: 'Lokasi', href: '#lokasi' },
    { name: 'Kontak', href: '#kontak' },
  ];

  return (
    <nav
      id="main-navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-cream-sand/95 backdrop-blur-md shadow-md border-b border-peanut-brown/10 py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo Brand */}
          <a href="#beranda" className="flex items-center space-x-2 group focus:outline-none">
            <div className="w-10 h-10 rounded-full overflow-hidden bg-white flex items-center justify-center shadow-sm border border-border-warm group-hover:scale-105 transition-transform">
              <img src="/logo.png" alt="Lotek Bu Amir Logo" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
            </div>
            <div className="flex flex-col">
              <span className="font-serif font-bold text-lg sm:text-xl text-peanut-brown tracking-tight leading-none group-hover:text-leaf-green transition-colors">
                Lotek Bu Amir
              </span>
              <span className="text-[10px] font-mono uppercase tracking-widest text-[#451a03]/60 leading-none mt-1">
                Lembursitu • Sukabumi
              </span>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center space-x-8">
            <ul className="flex items-center space-x-6">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-stone-700 hover:text-leaf-green hover:underline decoration-leaf-green decoration-2 underline-offset-4 text-sm font-medium transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>

            <a
              href="https://maps.google.com/?q=Lotek+Bu+Amir+Jl.+Pelabuhan+II+Lembursitu+Sukabumi"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2 bg-leaf-green hover:bg-emerald-800 text-cream-sand px-4 py-2 rounded-full text-xs font-semibold shadow-sm transition-all hover:shadow hover:-translate-y-0.5"
            >
              <MapPin className="w-3.5 h-3.5" />
              <span>Lihat Rute</span>
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-peanut-brown hover:text-leaf-green p-2 focus:outline-none"
              aria-label="Toggle Menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out bg-cream-sand border-b border-peanut-brown/10 ${
          isOpen ? 'max-h-screen py-4 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="px-4 space-y-2 pb-3">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="block px-3 py-2.5 rounded-lg text-base font-medium text-stone-800 hover:bg-leaf-green/10 hover:text-leaf-green transition-all"
            >
              {link.name}
            </a>
          ))}
          <div className="pt-4 px-3">
            <a
              href="https://maps.google.com/?q=Lotek+Bu+Amir+Jl.+Pelabuhan+II+Lembursitu+Sukabumi"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center space-x-2 bg-leaf-green hover:bg-emerald-800 text-cream-sand py-3 rounded-xl text-sm font-semibold shadow"
            >
              <MapPin className="w-4 h-4" />
              <span>Lihat Rute ke Warung</span>
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}
