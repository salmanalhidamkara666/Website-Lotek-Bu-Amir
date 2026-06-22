import { MenuItem, Review } from './types';

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'lotek-biasa',
    name: 'Lotek Orisinal Bu Amir',
    description: 'Campuran pas kol, kangkung, tauge, kacang panjang, dan labu siam kukus. Diulek dadakan dengan bumbu kacang legendaris yang manis gurih wangi kencur, lengkap dengan taburan bawang goreng dan kerupuk garing.',
    basePrice: 17000,
    priceRange: 'Rp 17.000',
    image: '/lotek.jpg',
    tags: ['Menu Utama', 'Favorit Warga', 'Bisa Pilih Kepedasan']
  },
  {
    id: 'karedok-amir',
    name: 'Karedok Kacang Kerenyem',
    description: 'Kesegaran maksimal sayuran mentah premium (timun, tauge, kol, kacang panjang, daun kemangi) diulek dadakan dalam cobek batu besar dengan kacang tanah sangrai, gula merah jawa, cabe rawit, dan kencur segar.',
    basePrice: 17000,
    priceRange: 'Rp 17.000',
    image: '/unnamed_1.jpg',
    tags: ['Sayur Segar Mentah', 'Segar & Renyah', 'Super Harum Kemangi']
  },
  {
    id: 'gado-gado',
    name: 'Gado-Gado Lontong Mantap',
    description: 'Gabungan menu legendaris: irisan lontong buatan sendiri yang kenyal, potongan tahu kuning garing, tempe goreng hangat, kentang rebus empuk, telur rebus, tauge, kol, disiram saus kacang gurih creamy khas lembursitu.',
    basePrice: 17000,
    priceRange: 'Rp 17.000',
    image: '/gado_lotek.jpg',
    tags: ['Lengkap & Kenyang', 'Pakai Telur Kentang']
  },
  {
    id: 'lotek-telur',
    name: 'Lotek Spesial pakai Telur',
    description: 'Pilihan paling juara! Lotek Orisinal Bu Amir yang porsinya melimpah dinobatkan dengan tambahan satu butir telur rebus bulat yang gurih, meresap sempurna saat disatukan dengan racikan bumbu kacang medok.',
    basePrice: 17000,
    priceRange: 'Rp 17.000',
    image: '/lotekk.jpg',
    tags: ['Paling Laris', 'Ekstra Protein', 'Porsi Kenyang Maksimal']
  }
];

export const INITIAL_REVIEWS: Review[] = [
  {
    id: 'rev-1',
    name: 'Kang Asep Budiman',
    role: 'Pelanggan Setia sejak 2012',
    text: 'Satu-satunya lotek di Sukabumi yang bumbunya kental kencurnya berasa banget! Porsinya melimpah, kalau makan di tempat suasananya asyik, bisa nostalgia lihat poster-poster jadul Warkop DKI sama Ateng di dindingnya.',
    rating: 5,
    date: '3 hari yang lalu',
    verified: true,
    spicyPreference: 'Pedas Sedang (2 Cabe)'
  },
  {
    id: 'rev-2',
    name: 'Teh Rina Karlina',
    role: 'Kulineran Sukabumi',
    text: 'Gado-gado dan karedoknya juara pisann! Sayurannya segar, bumbu kacangnya digiling ulek dadakan jadi aromanya wangi sekali. Warungnya sederhana tapi selalu ramai mengantre. Harganya merakyat banget untuk porsi sebesar itu.',
    rating: 5,
    date: '1 minggu yang lalu',
    verified: true,
    spicyPreference: 'Super Pedas (5 Cabe)'
  },
  {
    id: 'rev-3',
    name: 'Bapak Hermawan',
    role: 'Warga Lembursitu',
    text: 'Sejak saya muda sampai sekarang rasanya tidak pernah berubah. Bu Amir ulekan tangannya konsisten mantap. Kerupuk merahnya selalu kriuk garing tidak melempem. Rekomendasi kuliner Sukabumi wajib coba!',
    rating: 5,
    date: '2 minggu yang lalu',
    verified: true,
    spicyPreference: 'Sedang (1 Cabe)'
  }
];

export const GALLERY_IMAGES = [
  {
    id: 'gal-1',
    title: 'Tampilan Depan Kedai',
    description: 'Warung sederhana legendaris Lotek Bu Amir di Jl. Pelabuhan II, Lembursitu',
    url: '/tampilan_depan.jpg',
    tag: 'Kedai Kami'
  },
  {
    id: 'gal-2',
    title: 'Lotek Orisinal Khas Sunda',
    description: 'Racikan sayuran matang segar disiram ulekan bumbu kacang medok beraroma kencur',
    url: '/lotek.jpg',
    tag: 'Menu Utama'
  },
  {
    id: 'gal-3',
    title: 'Gado-Gado Lontong Komplit',
    description: 'Paduan sehat lontong kenyal, sayuran rebus, telur, tahu-tempe hangat, dan saus kacang gurih',
    url: '/gado_lotek.jpg',
    tag: 'Menu Utama'
  },
  {
    id: 'gal-4',
    title: 'Ulekan Cobek Dadakan',
    description: 'Proses mengulek cabe rawit, kencur segar, dan kacang tanah dadakan sesuai selera pedasmu',
    url: '/unnamed_1.jpg',
    tag: 'Proses Pembuatan'
  },
  {
    id: 'gal-5',
    title: 'Lotek Spesial Kenyang',
    description: 'Kelezatan otentik porsi melimpah dengan tambahan protein telur rebus dan kerupuk renyah',
    url: '/lotekk.jpg',
    tag: 'Sajian Juara'
  },
  {
    id: 'gal-6',
    title: 'Cita Rasa Otentik & Melimpah',
    description: 'Lotek legendaris racikan ulekan asli Bu Amir hangat dari masa ke masa',
    url: '/lotek.jpg',
    tag: 'Ulekan Tradisional'
  }
];

export const POSTERS_JADUL = [
  {
    id: 'pst-1',
    title: 'Warkop DKI: Pintar Pintar Bodoh (1980)',
    vibe: 'Dono, Kasino, Indro berkostum legendaris',
    desc: 'Tawa segar menemani sepiring lotek bumbu medok hangat.'
  },
  {
    id: 'pst-2',
    title: 'Ateng Sok Tahu (1976)',
    vibe: 'Ateng & Iskak yang lucu mengocok perut',
    desc: 'Kesederhanaan yang melahirkan legenda rasa sejati.'
  },
  {
    id: 'pst-3',
    title: 'Benyamin Sueb: Tarzan Kota (1974)',
    vibe: 'Hanyut dalam kenangan lagu Betawi-Sunda jadul',
    desc: 'Bikin makan semakin lahap dan berkeringat pedas manis.'
  }
];
