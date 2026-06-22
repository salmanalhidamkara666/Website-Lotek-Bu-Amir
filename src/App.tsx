import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Story from './components/Story';
import Menu from './components/Menu';
import Features from './components/Features';
import Reviews from './components/Reviews';
import Gallery from './components/Gallery';
import Location from './components/Location';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-cream-sand selection:bg-leaf-green/20 selection:text-peanut-brown font-sans antialiased text-stone-800 overflow-x-hidden">
      
      {/* Dynamic Sticky Header Navigation */}
      <Navbar />

      <main className="relative">
        
        {/* 1. Hero Welcome Section */}
        <Hero />

        {/* 2. Nostalgic Backstory */}
        <Story />

        {/* 3. Interactive Menu Grid & Custom Ulekan Simulator */}
        <Menu />

        {/* 4. Core USPs & Characteristics */}
        <Features />

        {/* 5. Photographic Gallery Grid */}
        <Gallery />

        {/* 6. Dynamic Customer Testimonials & Local Poster Reviewer */}
        <Reviews />

        {/* 7. Interactive Location & Work Schedule maps */}
        <Location />

      </main>

      {/* 8. Bottom Footer with final CTA */}
      <Footer />

    </div>
  );
}
