export interface MenuItem {
  id: string;
  name: string;
  description: string;
  basePrice: number;
  priceRange: string;
  image: string;
  tags: string[];
}

export interface Review {
  id: string;
  name: string;
  role: string;
  text: string;
  rating: number;
  date: string;
  verified: boolean;
  spicyPreference?: string;
}

export interface CustomLotekConfig {
  spiciness: number; // level 0 to 12 (0 is no chili, 12 is lava)
  vegetables: {
    kangkung: boolean;
    kol: boolean;
    tauge: boolean;
    kacangPanjang: boolean;
    labuSiam: boolean;
  };
  extras: {
    lontong: boolean;
    telurRebus: boolean;
    kerupukMerahExtra: boolean;
    bakwanIris: boolean;
    tahuIris: boolean;
  };
  bumbuStyle: 'Medok (Kental)' | 'Sedang' | 'Encer';
}
