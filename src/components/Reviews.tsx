import React, { useState, useEffect } from 'react';
import { INITIAL_REVIEWS } from '../data';
import { Review } from '../types';
import { Star, MessageSquarePlus, CheckCircle2, User, Flame } from 'lucide-react';

export default function Reviews() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [formName, setFormName] = useState('');
  const [formText, setFormText] = useState('');
  const [formRating, setFormRating] = useState(5);
  const [formSpicy, setFormSpicy] = useState('Pedas Sedang (2 Cabe)');
  const [showForm, setShowForm] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  // Hydrate reviews from localStorage or fallback to defaults
  useEffect(() => {
    const savedReviews = localStorage.getItem('lotek_bu_amir_reviews');
    if (savedReviews) {
      try {
        setReviews(JSON.parse(savedReviews));
      } catch (e) {
        setReviews(INITIAL_REVIEWS);
      }
    } else {
      setReviews(INITIAL_REVIEWS);
    }
  }, []);

  const saveReviews = (newList: Review[]) => {
    setReviews(newList);
    localStorage.setItem('lotek_bu_amir_reviews', JSON.stringify(newList));
  };

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName.trim() || !formText.trim()) return;

    const newReview: Review = {
      id: `custom-rev-${Date.now()}`,
      name: formName,
      role: 'Pelanggan Baru (Web)',
      text: formText,
      rating: formRating,
      date: 'Baru saja',
      verified: true,
      spicyPreference: formSpicy,
    };

    const updated = [newReview, ...reviews];
    saveReviews(updated);

    // reset fields
    setFormName('');
    setFormText('');
    setFormRating(5);
    setFormSpicy('Pedas Sedang (2 Cabe)');
    setSuccessMessage('Terima kasih! Ulasan Anda telah dipasang secara sukses.');
    
    setTimeout(() => {
      setSuccessMessage('');
      setShowForm(false);
    }, 3000);
  };

  return (
    <section id="ulasan" className="py-20 bg-cream-sand border-b border-border-warm scroll-mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Intro */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="font-mono text-xs uppercase tracking-widest text-leaf-green font-bold">Kebahagiaan Pengunjung</span>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-peanut-brown mt-2">
            Ulasan Hangat Pembeli Kami
          </h2>
          <p className="text-sm sm:text-base text-stone-605 mt-2 font-sans">
            Cerita asli dari warga Sukabumi dan wisatawan luar kota yang mampir ke warung sederhana Lotek Bu Amir.
          </p>
          <div className="w-16 h-1 bg-chili-red mx-auto mt-4 rounded-full" />
        </div>

        {/* Action Header and Add Review Toggle */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 max-w-5xl mx-auto mb-10">
          <div className="flex items-center space-x-2.5">
            <div className="flex items-center text-amber-500 text-sm">
              {[1, 2, 3, 4, 5].map((s) => (
                <Star key={s} className="w-4.5 h-4.5 fill-current" />
              ))}
            </div>
            <span className="text-xs sm:text-sm text-stone-600 font-medium">Overal Google Rating: <strong className="text-peanut-brown">4.8 / 5.0 Stars</strong></span>
          </div>

          <button
            onClick={() => setShowForm(!showForm)}
            className="inline-flex items-center space-x-2 bg-peanut-brown hover:bg-stone-900 text-cream-sand px-5 py-2.5 rounded-full text-xs font-semibold shadow-sm transition-all"
          >
            <MessageSquarePlus className="w-4 h-4" />
            <span>{showForm ? 'Tutup Kolom Ulasan' : 'Berikan Ulasan Anda'}</span>
          </button>
        </div>

        {/* Dynamic Review Submission Box */}
        {showForm && (
          <div className="max-w-xl mx-auto mb-12 bg-white rounded-2xl border-2 border-peanut-brown shadow-xl p-6 relative animate-fadeIn duration-500">
            <h3 className="font-serif font-bold text-lg text-peanut-brown mb-4">Tulis Pengalaman Anda di Kedai Bu Amir</h3>
            
            {successMessage ? (
              <div className="p-4 bg-emerald-50 border border-emerald-250 rounded-xl text-emerald-800 text-sm font-semibold flex items-center space-x-2">
                <CheckCircle2 className="w-5 h-5 text-leaf-green shrink-0" />
                <span>{successMessage}</span>
              </div>
            ) : (
              <form onSubmit={handleSubmitReview} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Name field */}
                  <div className="space-y-1.5">
                    <label className="text-[11px] font-mono uppercase text-stone-500 block">Nama Lengkap</label>
                    <input
                      id="input-name"
                      type="text"
                      required
                      placeholder="Contoh: Kang Hilman"
                      value={formName}
                      onChange={(e) => setFormName(e.target.value)}
                      className="w-full bg-rustic-cream border border-border-warm rounded-xl px-4 py-2 text-xs focus:ring-1 focus:ring-leaf-green focus:border-leaf-green outline-none"
                    />
                  </div>

                  {/* Chili preference */}
                  <div className="space-y-1.5">
                    <label className="text-[11px] font-mono uppercase text-stone-500 block">Pilihan Kepedasan</label>
                    <select
                      id="select-spiciness"
                      value={formSpicy}
                      onChange={(e) => setFormSpicy(e.target.value)}
                      className="w-full bg-rustic-cream border border-border-warm rounded-xl px-3 py-2 text-xs focus:ring-1 focus:ring-leaf-green outline-none"
                    >
                      <option value="Tidak Pedas (0 Cabe)">Tidak Pedas (0 Cabe)</option>
                      <option value="Pedas Warm (1 Cabe)">Pedas Sedikit (1 Cabe)</option>
                      <option value="Pedas Sedang (2 Cabe)">Pedas Sedang (2 Cabe)</option>
                      <option value="Pedas Mantap (4 Cabe)">Pedas Mantap (4 Cabe)</option>
                      <option value="Super Pedas (6+ Cabe)">Super Seuhah (6+ Cabe)</option>
                    </select>
                  </div>
                </div>

                {/* Rating selection */}
                <div className="space-y-1.5">
                  <label className="text-[11px] font-mono uppercase text-stone-500 block">Bintang Rating (1 - 5)</label>
                  <div className="flex items-center space-x-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        type="button"
                        key={star}
                        onClick={() => setFormRating(star)}
                        className="p-1 focus:outline-none"
                      >
                        <Star className={`w-6 h-6 ${star <= formRating ? 'text-amber-500 fill-amber-500' : 'text-stone-300'}`} />
                      </button>
                    ))}
                  </div>
                </div>

                {/* Text comment field */}
                <div className="space-y-1.5">
                  <label className="text-[11px] font-mono uppercase text-stone-500 block">Tulis Ulasan</label>
                  <textarea
                    id="input-text"
                    required
                    rows={3}
                    placeholder="Contoh: Loteknya benar-benar orisinal, makannya disuap kerupuk garing sambil tawa membaca poster Warkop jadul di tembok..."
                    value={formText}
                    onChange={(e) => setFormText(e.target.value)}
                    className="w-full bg-rustic-cream border border-border-warm rounded-xl px-4 py-2.5 text-xs focus:ring-1 focus:ring-leaf-green focus:border-leaf-green outline-none"
                  />
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  className="w-full bg-leaf-green hover:bg-emerald-800 text-cream-sand py-3 rounded-xl font-bold text-xs shadow-sm transition-all"
                >
                  Kirim Ulasan Saya
                </button>
              </form>
            )}
          </div>
        )}

        {/* Testimonials Review Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {reviews.map((rev) => (
            <div
              id={`review-card-${rev.id}`}
              key={rev.id}
              className="bg-white p-6 rounded-2xl border border-border-warm shadow-sm flex flex-col justify-between hover:shadow hover:border-peanut-brown/20 transition-all duration-300 text-left"
            >
              <div className="space-y-3">
                {/* Header author info */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div className="w-8 h-8 rounded-full bg-rustic-cream border border-border-warm flex items-center justify-center text-peanut-brown font-semibold text-xs">
                      <User className="w-4 h-4 text-peanut-brown/60" />
                    </div>
                    <div>
                      <h4 className="font-serif font-bold text-peanut-brown text-sm leading-tight">{rev.name}</h4>
                      <p className="text-[10px] text-stone-500 font-mono leading-none mt-1">{rev.role}</p>
                    </div>
                  </div>
                  {rev.verified && (
                    <span className="inline-flex items-center space-x-1 text-[9px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-100">
                      <CheckCircle2 className="w-2.5 h-2.5 fill-current text-white" />
                      <span>Verified</span>
                    </span>
                  )}
                </div>

                {/* Stars visual */}
                <div className="flex text-amber-500">
                  {Array.from({ length: rev.rating }).map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-current" />
                  ))}
                  {Array.from({ length: 5 - rev.rating }).map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 text-stone-200" />
                  ))}
                </div>

                {/* Text comment */}
                <p className="text-xs text-stone-605 italic leading-relaxed pt-1.5">
                  "{rev.text}"
                </p>
              </div>

              {/* Spicy preference and date */}
              <div className="border-t border-stone-100 pt-3.5 mt-4 flex items-center justify-between text-[10px]">
                {rev.spicyPreference && (
                  <span className="inline-flex items-center space-x-1 font-mono text-chili-red bg-rose-50 px-2 py-1 rounded">
                    <Flame className="w-3 h-3 fill-current" />
                    <span>{rev.spicyPreference}</span>
                  </span>
                )}
                <span className="text-stone-400 font-mono">{rev.date}</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
