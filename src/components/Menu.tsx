import React, { useState } from 'react';
import { MENU_ITEMS } from '../data';
import { CustomLotekConfig, MenuItem } from '../types';
import { Check, Flame, MessageCircle, RotateCcw, Sparkles, AlertCircle, RefreshCw, Layers } from 'lucide-react';

export default function Menu() {
  const [selectedMenuItem, setSelectedMenuItem] = useState<MenuItem | null>(MENU_ITEMS[0]);
  
  // Custom Lotek Configuration State for the "Ulekan Simulator"
  const [lotekConfig, setLotekConfig] = useState<CustomLotekConfig>({
    spiciness: 2,
    vegetables: {
      kangkung: true,
      kol: true,
      tauge: true,
      kacangPanjang: true,
      labuSiam: true,
    },
    extras: {
      lontong: false,
      telurRebus: false,
      kerupukMerahExtra: true,
      bakwanIris: false,
      tahuIris: false,
    },
    bumbuStyle: 'Medok (Kental)',
  });

  const [orderCount, setOrderCount] = useState<number>(1);

  // Handle toggles in the simulator
  const toggleVegetable = (veg: keyof typeof lotekConfig.vegetables) => {
    setLotekConfig((prev) => ({
      ...prev,
      vegetables: {
        ...prev.vegetables,
        [veg]: !prev.vegetables[veg],
      },
    }));
  };

  const toggleExtra = (extra: keyof typeof lotekConfig.extras) => {
    setLotekConfig((prev) => ({
      ...prev,
      extras: {
        ...prev.extras,
        [extra]: !prev.extras[extra],
      },
    }));
  };

  // Re-adjust spiciness
  const handleSpicinessChange = (val: number) => {
    setLotekConfig((prev) => ({ ...prev, spiciness: val }));
  };

  const handleBumbuChange = (style: CustomLotekConfig['bumbuStyle']) => {
    setLotekConfig((prev) => ({ ...prev, bumbuStyle: style }));
  };

  // Reset simulator config
  const resetConfig = () => {
    setLotekConfig({
      spiciness: 2,
      vegetables: {
        kangkung: true,
        kol: true,
        tauge: true,
        kacangPanjang: true,
        labuSiam: true,
      },
      extras: {
        lontong: false,
        telurRebus: false,
        kerupukMerahExtra: true,
        bakwanIris: false,
        tahuIris: false,
      },
      bumbuStyle: 'Medok (Kental)',
    });
    setOrderCount(1);
    setSelectedMenuItem(MENU_ITEMS[0]);
  };

  // Live price calculations
  const calculateSinglePrice = () => {
    let price = selectedMenuItem ? selectedMenuItem.basePrice : 12000;
    
    // extra rates
    if (lotekConfig.extras.lontong) price += 3000;
    if (lotekConfig.extras.telurRebus) price += 4000;
    if (lotekConfig.extras.kerupukMerahExtra) price += 1500;
    if (lotekConfig.extras.bakwanIris) price += 2000;
    if (lotekConfig.extras.tahuIris) price += 1500;

    // spiciness extra rate if extremely wild (above level 8)
    if (lotekConfig.spiciness > 7) {
      price += 1500; // rawit premium fee
    }

    return price;
  };

  const totalPrice = calculateSinglePrice() * orderCount;

  // Generate WA text
  const generateWhatsAppURL = () => {
    const dishName = selectedMenuItem?.name || 'Lotek Custom';
    const veggiesChosen = Object.entries(lotekConfig.vegetables)
      .filter(([_, active]) => active)
      .map(([name]) => name === 'kacangPanjang' ? 'Kacang Panjang' : name === 'labuSiam' ? 'Labu Siam' : name.charAt(0).toUpperCase() + name.slice(1))
      .join(', ');

    const extrasChosen = Object.entries(lotekConfig.extras)
      .filter(([_, active]) => active)
      .map(([name]) => {
        if (name === 'lontong') return 'Lontong (+Rp3rb)';
        if (name === 'telurRebus') return 'Telur Rebus (+Rp4rb)';
        if (name === 'kerupukMerahExtra') return 'Ekstra Kerupuk Merah (+Rp1.5rb)';
        if (name === 'bakwanIris') return 'Irisan Bakwan Garing (+Rp2rb)';
        if (name === 'tahuIris') return 'Irisan Tahu Goreng (+Rp1.5rb)';
        return name;
      })
      .join(', ');

    const text = `Halo Lotek Bu Amir! Saya mau pesan menu dengan racikan berikut dari simulator web Lotek Bu Amir:

*Menu Dasar*: ${dishName}
*Jumlah Cabai*: ${lotekConfig.spiciness} Cabai (${getSpicyLabel(lotekConfig.spiciness)})
*Bahan Sayuran*: ${veggiesChosen || 'Tanpa Sayur (Hanya Bumbu)'}
*Pilihan Bumbu*: Saus Kacang ${lotekConfig.bumbuStyle}
*Ekstra Topping*: ${extrasChosen || 'Tidak ada'}
*Porsi*: ${orderCount} Porsi

*Total Biaya Estimasi*: Rp ${totalPrice.toLocaleString('id-ID')}
_(Pembayaran di warung / COD / Transfer)_

Tolong disiapkan ya Bu Amir! Saya akan mampir makan / pesan kirim ke alamat saya.`;

    return `https://wa.me/6285724354993?text=${encodeURIComponent(text)}`;
  };

  const getSpicyLabel = (level: number) => {
    if (level === 0) return 'Tidak Pedas (Tanpa Cabe)';
    if (level <= 2) return 'Pedas Hangat (Khas Sunda)';
    if (level <= 5) return 'Pedas Mantap (Pedas Pas)';
    if (level <= 8) return 'Pedas Seuhah (Keringatan)';
    return 'Pedas Lava Rawit (Wild / Super Hot)';
  };

  const getSpicyColorClass = (level: number) => {
    if (level === 0) return 'text-stone-400 bg-stone-100';
    if (level <= 2) return 'text-amber-600 bg-amber-50';
    if (level <= 5) return 'text-orange-600 bg-orange-50';
    if (level <= 8) return 'text-rose-600 bg-rose-50';
    return 'text-red-700 bg-red-100 animate-pulse';
  };

  return (
    <section id="menu" className="py-20 bg-cream-sand border-b border-border-warm scroll-mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Menu Section Intro */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="font-mono text-xs uppercase tracking-widest text-[#451a03]/60 bg-peanut-brown/5 px-3.5 py-1 rounded-full border border-peanut-brown/10">
            Daftar Hidangan & Racikan Dadakan
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-peanut-brown mt-3">
            Menu Istimewa Warung Bu Amir
          </h2>
          <p className="text-sm sm:text-base text-stone-600 mt-2 font-sans">
            Semua diproses menggunakan bahan sayur lokal segar dan kacang tanah terbaik yang disangrai murni tanpa minyak.
          </p>
          <div className="w-16 h-1 bg-leaf-green mx-auto mt-4 rounded-full" />
        </div>

        {/* 1. Static Card Menu Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {MENU_ITEMS.map((item) => {
            const isChosenInSim = selectedMenuItem?.id === item.id;
            return (
              <div
                id={`card-${item.id}`}
                key={item.id}
                className={`vintage-paper group rounded-2xl overflow-hidden border transition-all duration-300 flex flex-col justify-between ${
                  isChosenInSim
                    ? 'border-leaf-green ring-2 ring-leaf-green/20 scale-[1.01] shadow-md'
                    : 'border-peanut-brown/10 hover:border-peanut-brown/30 shadow-sm'
                }`}
              >
                {/* Image panel */}
                <div className="relative h-44 overflow-hidden bg-stone-100">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Badge Category tags */}
                  <div className="absolute top-3 left-3 flex flex-wrap gap-1">
                    {item.tags.slice(0, 1).map((tag) => (
                      <span key={tag} className="text-[10px] font-mono font-bold bg-cream-sand/95 text-peanut-brown px-2 py-0.5 rounded-full border border-peanut-brown/10">
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Highlight indicator if selected for the ulekan simulator */}
                  {isChosenInSim && (
                    <div className="absolute top-3 right-3 bg-leaf-green text-cream-sand rounded-full p-1.5 shadow border border-cream-sand/20">
                      <Check className="w-4 h-4" />
                    </div>
                  )}
                </div>

                {/* Info details */}
                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-1.5">
                    <h3 className="font-serif font-black text-lg text-peanut-brown group-hover:text-leaf-green transition-colors leading-tight">
                      {item.name}
                    </h3>
                    <p className="text-xs text-stone-600 line-clamp-3 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <div className="pt-2 border-t border-dashed border-stone-250 flex items-center justify-between">
                    <div>
                      <p className="text-[10px] font-mono uppercase tracking-wider text-stone-500 leading-none">Harga Porsi</p>
                      <p className="text-base font-bold text-chili-red mt-1">{item.priceRange}</p>
                    </div>

                    <button
                      onClick={() => setSelectedMenuItem(item)}
                      className={`text-xs px-3.5 py-2 rounded-full font-bold transition-all ${
                        isChosenInSim
                          ? 'bg-leaf-green text-cream-sand shadow'
                          : 'bg-cream-sand text-peanut-brown border border-peanut-brown/20 hover:border-peanut-brown'
                      }`}
                    >
                      {isChosenInSim ? 'Sedang Dipilih' : 'Racik Menu Ini'}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Small note */}
        <div className="text-center mb-16">
          <p className="text-xs text-stone-500 inline-flex items-center space-x-1.5 bg-stone-100 px-4 py-1.5 rounded-full border border-stone-200">
            <AlertCircle className="w-3.5 h-3.5 text-peanut-brown" />
            <span>Harga semua porsi menu utama: <strong>Rp 17.000</strong> per porsi. Cita rasa orisinal melimpah!</span>
          </p>
        </div>


        {/* 2. Interactive Ulekan Simulator Area */}
        <div className="bg-white rounded-3xl border-2 border-peanut-brown shadow-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 max-w-5xl mx-auto">
          
          {/* Left panel: Customizer selectors */}
          <div className="lg:col-span-7 p-6 sm:p-8 space-y-6 lg:border-r border-peanut-brown/10">
            
            <div className="flex items-center justify-between border-b border-stone-100 pb-4">
              <div className="flex items-center space-x-2">
                <div className="w-7 h-7 rounded-lg bg-leaf-green/10 flex items-center justify-center text-leaf-green">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-serif font-bold text-lg text-peanut-brown leading-tight">Simulator Cobek Bu Amir</h3>
                  <p className="text-[11px] text-stone-500 font-mono">Sesuaikan isi sayur, bumbu kental, cabai rawit, & porsi sesukamu</p>
                </div>
              </div>
              <button
                onClick={resetConfig}
                className="inline-flex items-center space-x-1 text-xs text-stone-500 hover:text-chili-red bg-stone-50 hover:bg-stone-100 px-2.5 py-1.5 rounded-lg border border-stone-200 transition-colors"
                title="Reset Setelan Ulekan"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Atur Ulang</span>
              </button>
            </div>

            {/* 1. Spiciness Slider with dynamically updating Chili visual indicators */}
            <div className="space-y-3">
              <div className="flex justify-between items-center text-sm">
                <span className="font-bold text-peanut-brown flex items-center space-x-1">
                  <span>🌶️ Cabai Rawit Merah (Tingkat Kepedasan)</span>
                </span>
                <span className={`text-xs font-mono font-bold px-3 py-1 rounded-full ${getSpicyColorClass(lotekConfig.spiciness)}`}>
                  {lotekConfig.spiciness} Cabai • {getSpicyLabel(lotekConfig.spiciness)}
                </span>
              </div>
              
              <div className="bg-stone-50 p-4 rounded-xl border border-stone-150">
                <input
                  id="slider-level-cabai"
                  type="range"
                  min="0"
                  max="12"
                  step="1"
                  value={lotekConfig.spiciness}
                  onChange={(e) => handleSpicinessChange(parseInt(e.target.value))}
                  className="w-full accent-chili-red h-2 bg-stone-200 rounded-lg appearance-none cursor-pointer"
                />
                <div className="flex justify-between text-[10px] font-mono text-stone-400 mt-2.5 px-1">
                  <span>0 (Bebas Cabe)</span>
                  <span>3 (Sedang)</span>
                  <span>6 (Pedas Seuhah)</span>
                  <span>9 (Lava rawit)</span>
                  <span>12 (Guntur Sukabumi!)</span>
                </div>
              </div>
            </div>

            {/* 2. Choose Vegetables Grid */}
            <div className="space-y-2.5">
              <span className="text-sm font-bold text-peanut-brown block">🥗 Pilihan Sayur Rebus</span>
              <p className="text-xs text-stone-500 leading-snug">Centang sayuran yang ingin Anda masukkan ke dalam cobek:</p>
              
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 pt-1.5">
                {Object.keys(lotekConfig.vegetables).map((vegName) => {
                  const label = vegName === 'kacangPanjang' ? 'Kacang Panjang' : vegName === 'labuSiam' ? 'Labu Siam' : vegName.charAt(0).toUpperCase() + vegName.slice(1);
                  const isChecked = lotekConfig.vegetables[vegName as keyof typeof lotekConfig.vegetables];
                  return (
                    <button
                      key={vegName}
                      onClick={() => toggleVegetable(vegName as keyof typeof lotekConfig.vegetables)}
                      className={`flex items-center justify-between p-2.5 rounded-xl border text-xs font-medium text-left transition-all ${
                        isChecked
                          ? 'border-leaf-green bg-emerald-50/50 text-leaf-green'
                          : 'border-stone-200 bg-white text-stone-500 hover:border-stone-300'
                      }`}
                    >
                      <span>{label}</span>
                      <div className={`w-4.5 h-4.5 rounded-md flex items-center justify-center border ${
                        isChecked ? 'bg-leaf-green border-leaf-green text-cream-sand' : 'border-stone-300 bg-white'
                      }`}>
                        {isChecked && <Check className="w-3 h-3 stroke-[3]" />}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 3. Choose Bumbu Style (Medok kental, sedang, encer) */}
            <div className="space-y-2.5">
              <span className="text-sm font-bold text-peanut-brown block">🥜 Konsistensi Bumbu Kacang</span>
              <div className="grid grid-cols-3 gap-2">
                {(['Medok (Kental)', 'Sedang', 'Encer'] as const).map((style) => (
                  <button
                    key={style}
                    onClick={() => handleBumbuChange(style)}
                    className={`flex items-center justify-center p-2.5 rounded-xl border text-xs font-semibold transition-all ${
                      lotekConfig.bumbuStyle === style
                        ? 'border-peanut-brown bg-amber-50 text-peanut-brown ring-1 ring-peanut-brown'
                        : 'border-stone-200 bg-white text-stone-600 hover:border-stone-350'
                    }`}
                  >
                    <span>{style}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* 4. Choose Extras Grid */}
            <div className="space-y-2.5">
              <span className="text-sm font-bold text-peanut-brown block">🍤 Tambahan Lauk & Kerupuk</span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {[
                  { key: 'lontong', label: 'Beras Lontong', price: '+Rp 3.000' },
                  { key: 'telurRebus', label: 'Telur Rebus Bulat', price: '+Rp 4.000' },
                  { key: 'kerupukMerahExtra', label: 'Ekstra Kerupuk Merah', price: '+Rp 1.500' },
                  { key: 'bakwanIris', label: 'Irisan Bakwan Garing', price: '+Rp 2.000' },
                  { key: 'tahuIris', label: 'Irisan Tahu Goreng', price: '+Rp 1.500' },
                ].map((extraItem) => {
                  const isChecked = lotekConfig.extras[extraItem.key as keyof typeof lotekConfig.extras];
                  return (
                    <button
                      key={extraItem.key}
                      onClick={() => toggleExtra(extraItem.key as keyof typeof lotekConfig.extras)}
                      className={`flex items-center justify-between p-3 rounded-xl border text-xs font-semibold text-left transition-all ${
                        isChecked
                          ? 'border-chili-red bg-rose-50/30 text-peanut-brown'
                          : 'border-stone-200 bg-white text-stone-500 hover:border-stone-300'
                      }`}
                    >
                      <div>
                        <span>{extraItem.label}</span>
                        <span className="block text-[10px] font-mono font-bold text-chili-red mt-0.5">{extraItem.price}</span>
                      </div>
                      <div className={`w-4.5 h-4.5 rounded-md flex items-center justify-center border ${
                        isChecked ? 'bg-chili-red border-chili-red text-cream-sand' : 'border-stone-300 bg-white'
                      }`}>
                        {isChecked && <Check className="w-3 h-3 stroke-[3]" />}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

          </div>

          {/* Right panel: Visualized bill itemized and CTA */}
          <div className="lg:col-span-5 bg-rustic-cream p-6 sm:p-8 flex flex-col justify-between space-y-6">
            
            {/* Visual Header */}
            <div>
              <p className="text-xs font-mono text-stone-400 uppercase tracking-widest leading-none">STRUK SIMULATOR</p>
              <h3 className="font-serif font-black text-2xl text-peanut-brown mt-1.5 border-b border-dashed border-stone-200 pb-3">
                Lotek Idamanmu
              </h3>
            </div>

            {/* Bill Details */}
            <div className="space-y-4 flex-1">
              {/* Selected dish line */}
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-semibold text-stone-700">
                  <span>Porsi Utama ({selectedMenuItem?.name || 'Lotek'})</span>
                  <span>Rp {(selectedMenuItem?.basePrice || 17000).toLocaleString('id-ID')}</span>
                </div>
                
                {/* Spiciness rawit detail if extra */}
                {lotekConfig.spiciness > 7 && (
                  <div className="flex justify-between text-[11px] text-chili-red italic font-semibold">
                    <span>🌶️ Ekstra Rawit Setan ({lotekConfig.spiciness} Cabe)</span>
                    <span>+Rp 1.500</span>
                  </div>
                )}
                
                {/* Bumbu style */}
                <div className="flex justify-between text-[11px] text-stone-600">
                  <span className="flex items-center space-x-1">
                    <span>• Bumbu Kacang:</span>
                    <strong className="text-peanut-brown">{lotekConfig.bumbuStyle}</strong>
                  </span>
                  <span>Free</span>
                </div>
              </div>

              {/* Extras detail */}
              {Object.values(lotekConfig.extras).some(Boolean) && (
                <div className="border-t border-dashed border-stone-200 pt-3 space-y-1.5">
                  <p className="text-[10px] font-mono text-stone-500 uppercase">EKSTRA & TOPPING:</p>
                  
                  {lotekConfig.extras.lontong && (
                    <div className="flex justify-between text-xs text-stone-700">
                      <span>• Beras Lontong Kenyal</span>
                      <span>Rp 3.000</span>
                    </div>
                  )}
                  {lotekConfig.extras.telurRebus && (
                    <div className="flex justify-between text-xs text-stone-700">
                      <span>• Telur Rebus Bulat</span>
                      <span>Rp 4.000</span>
                    </div>
                  )}
                  {lotekConfig.extras.kerupukMerahExtra && (
                    <div className="flex justify-between text-xs text-stone-700">
                      <span>• Ekstra Kerupuk Merah</span>
                      <span>Rp 1.500</span>
                    </div>
                  )}
                  {lotekConfig.extras.bakwanIris && (
                    <div className="flex justify-between text-xs text-stone-700">
                      <span>• Irisan Bakwan Garing</span>
                      <span>Rp 2.000</span>
                    </div>
                  )}
                  {lotekConfig.extras.tahuIris && (
                    <div className="flex justify-between text-xs text-stone-700">
                      <span>• Irisan Tahu Goreng</span>
                      <span>Rp 1.500</span>
                    </div>
                  )}
                </div>
              )}

              {/* Quantity Changer */}
              <div className="border-t border-dashed border-stone-200 pt-4 flex items-center justify-between">
                <span className="text-xs font-bold text-stone-600">Jumlah Porsi</span>
                
                <div className="flex items-center space-x-1">
                  <button
                    onClick={() => setOrderCount(Math.max(1, orderCount - 1))}
                    className="w-8 h-8 rounded-lg bg-white border border-stone-350 flex items-center justify-center font-bold text-stone-700 hover:bg-stone-100 transition-colors"
                  >
                    -
                  </button>
                  <span className="w-10 text-center font-mono font-bold text-sm text-stone-800">{orderCount}</span>
                  <button
                    onClick={() => setOrderCount(orderCount + 1)}
                    className="w-8 h-8 rounded-lg bg-white border border-stone-350 flex items-center justify-center font-bold text-stone-700 hover:bg-stone-100 transition-colors"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>

            {/* Price tag result & Actions */}
            <div className="space-y-4 pt-4 border-t-2 border-stone-200">
              <div className="flex justify-between items-baseline">
                <span className="text-xs font-bold text-stone-500 uppercase font-mono">TOTAL ESTIMASI</span>
                <span className="text-2xl sm:text-3xl font-serif font-black text-leaf-green">
                  Rp {totalPrice.toLocaleString('id-ID')}
                </span>
              </div>

              {/* Order via Whatsapp and interactive triggers */}
              <div className="space-y-2">
                <a
                  href={generateWhatsAppURL()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center space-x-2 bg-leaf-green hover:bg-emerald-800 text-cream-sand py-4 rounded-2xl text-xs sm:text-sm font-bold shadow-md transition-all hover:-translate-y-0.5"
                >
                  <MessageCircle className="w-4.5 h-4.5 fill-current" />
                  <span>Kirim Pesanan ke WhatsApp</span>
                </a>
                
                <p className="text-[10px] text-center text-stone-400 font-mono">
                  *Pemesanan akan langsung dikirim ke WhatsApp Bu Amir (Jl. Pelabuhan II, Sukabumi).
                </p>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
